import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);




import express from "express";
import "dotenv/config";
import rateLimit from "express-rate-limit";

const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OMDB_API_KEY;

const API_URL = "https://www.omdbapi.com/";

// Make sure API key exists
if (!API_KEY) {
  throw new Error("OMDB_API_KEY is missing from environment variables.");
}

// Serve frontend files
app.use(express.static("public"));

// Limit excessive API requests
const movieLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

// ----------------------------------
// Search movies
// GET /api/movies?search=Christmas&page=1
// ----------------------------------

app.get("/api/movies", movieLimiter, async (req, res) => {
  try {
    const searchTerm = String(req.query.search || "").trim();
    const page = Number(req.query.page || 1);

    if (!searchTerm || searchTerm.length > 100) {
      return res.status(400).json({
        error: "Enter a valid movie search.",
      });
    }

    if (!Number.isInteger(page) || page < 1 || page > 100) {
      return res.status(400).json({
        error: "Invalid page number.",
      });
    }

    const params = new URLSearchParams({
      s: searchTerm,
      type: "movie",
      page: String(page),
      apikey: API_KEY,
    });

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
      return res.status(502).json({
        error: "OMDb service is unavailable.",
      });
    }

    const data = await response.json();

    // OMDb can return API errors with HTTP 200
    if (data.Response === "False") {
      if (data.Error === "Movie not found!") {
        return res.json({
          Search: [],
          totalResults: "0",
          Response: "True",
        });
      }

      return res.status(502).json({
        error: data.Error || "OMDb request failed.",
      });
    }

    res.json(data);
  } catch (error) {
    console.error("Movie search error:", error.message);

    res.status(500).json({
      error: "Unable to retrieve movie results.",
    });
  }
});

// ----------------------------------
// Fetch individual movie details
// GET /api/movies/tt0107688
// ----------------------------------

app.get("/api/movies/:imdbID", movieLimiter, async (req, res) => {
  try {
    const { imdbID } = req.params;

    if (!/^tt\d{5,10}$/.test(imdbID)) {
      return res.status(400).json({
        error: "Invalid IMDb ID.",
      });
    }

    const params = new URLSearchParams({
      i: imdbID,
      plot: "short",
      apikey: API_KEY,
    });

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
      return res.status(502).json({
        error: "OMDb service is unavailable.",
      });
    }

    const data = await response.json();

    if (data.Response === "False") {
      return res.status(502).json({
        error: data.Error || "Movie details unavailable.",
      });
    }

    res.json(data);
  } catch (error) {
    console.error("Movie details error:", error.message);

    res.status(500).json({
      error: "Unable to retrieve movie details.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Simplified Flix running at http://localhost:${PORT}`);
});
