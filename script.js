// const API_KEY = "995516c";
// const API_URL = "https://www.omdbapi.com/";

import config from "./config.js";

const apiKey = config.API_KEY;

const API_URL = "https://www.omdbapi.com/";

const moviesDetails = [
  { Title: "The Nightmare Before Christmas", imdbId: "tt0107688", year: "1993" },
  { Title: "How the Grinch Stole Christmas", imdbId: "tt0170016", year: "2000" },
  { Title: "National Lampoon's Christmas Vacation", imdbId: "tt0097958", year: "1989" },
  { Title: "A Christmas Story", imdbId: "tt0085334", year: "1983"},
  { Title: "A Christmas Carol", imdbId: "tt1067106", year: "2009"},
  { Title: "Last Christmas", imdbId: "tt8623904", year: "2019"},
  { Title: "The Christmas Chronicles", imdbId: "tt2990140", year: "2018"},
  { Title: "Office Christmas Party", imdbId: "tt1711525", year: "2016"},
  { Title: "The Muppet Christmas Carol", imdbId: "tt0104940", year: "1992"},
  {Title: "A Very Harold & Kumar Christmas",imdbId: "tt1268799",year: "2011"},
];

const movieContainer = document.querySelector("#movie-container");
const searchInput = document.querySelector("#search-input");
const yearFilter = document.querySelector("#year-filter");
const loading = document.querySelector("#loading");
const message = document.querySelector("#message");
const searchForm = document.querySelector("#searchForm");

// Store movies in a map
let movies = new Map(moviesDetails.map((movie) => [movie.imdbId, movie]));

const movieList = [...movies.values()];
const searchButton = document.querySelector("#search-button");

populateYearFilter([...movies.values(year)]);





// Fetch the first page of Christmas movie search results
async function fetchChristmasMovies(apikey = apiKey) {
  const response = await fetch(
    
    `${API_URL}?s=Christmas&type=movie&page=1&apikey=${apikey}`,
  );

  if (!response.ok) {
    throw new Error("Unable to connect to the movie API.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error);
  }

  return data.Search;
}

// Fetch detailed information for an individual movie
async function fetchMovieDetails(imdbID) {
  const response = await fetch(`${API_URL}?i=${imdbID}&apikey=${API_KEY}`);

  if (!response.ok) {
    throw new Error("Unable to fetch movie details.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error);
  }

  return data;
}



// Load movies dynamically from OMDb
async function loadMovies() {
  loading.hidden = false;
  message.textContent = "";

  try {
    const searchResults = await fetchChristmasMovies();

    movies = await Promise.all(
      searchResults.map((movie) => fetchMovieDetails(movie.imdbID)),
    );

    displayMovies(movies);
    populateYearFilter(movies);
  } catch (error) {
    message.textContent = error.message;
  } finally {
    loading.hidden = true;
  }
}

// Display movie cards
function displayMovies(movieList) {
  movieContainer.innerHTML = "";

  if (movieList.length === 0) {
    message.textContent = "No movies found. Try another search.";
    return;
  }

  message.textContent = "";

  movieList.forEach((movie) => {
    const card = document.createElement("article");
    card.classList.add("movie-card");

    const poster =
      movie.Poster !== "N/A" ?
        movie.Poster
      : "https://placehold.co/300x450?text=No+Poster";

    card.innerHTML = `
      <img
        src="${poster}"
        alt="${movie.Title} poster"
      >

      <div class="movie-info">
        <h2>${movie.Title}</h2>
        <p>${movie.Year}</p>
        <p>${movie.Genre || "Christmas Movie"}</p>
      </div>
    `;

    movieContainer.appendChild(card);
  });
}

// Populate the year dropdown
function populateYearFilter(movieList) {
  yearFilter.innerHTML = `
    <option value="all">All Years</option>
  `;

  const years = [...new Set(movieList.map((movie) => movie.Year))].sort();

  years.forEach((year) => {
    const option = document.createElement("option");

    option.value = year;
    option.textContent = year;

    yearFilter.appendChild(option);
  });
}

// Search and filter movies
const searchResults = await fetchMovies(searchTerm);

const detailedMovies = await Promise.all(
  searchResults.map((movie) =>
    fetchMovieDetails(movie.imdbID)
  )
);

movies = detailedMovies;
displayMovies(movies);

// Event listeners
searchInput.addEventListener("input", filterMovies);
yearFilter.addEventListener("change", filterMovies);
searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (!searchTerm) return;
});
// Start the application
loadMovies();
