
const API_KEY = "995516c&s";
const API_URL = "https://www.omdbapi.com/";

const christmasMovies = [
  { title: "The Nightmare Before Christmas", id: "tt0107688" },
  { title: "How the Grinch Stole Christmas", id: "tt0170016" },
  { title: "National Lampoon's Christmas Vacation", id: "tt0097958" },
  { title: "A Christmas Story", id: "tt0085334" },
  { title: "A Christmas Carol", id: "tt1067106" },
  { title: "Last Christmas", id: "tt8623904" },
  { title: "The Christmas Chronicles", id: "tt2990140" },
  { title: "Office Christmas Party", id: "tt1711525" },
  { title: "The Muppet Christmas Carol", id: "tt0104940" },
  { title: "A Very Harold & Kumar Christmas", id: "tt1268799" }
];

const movieContainer = document.querySelector("#movie-container");
const searchInput = document.querySelector("#search-input");
const yearFilter = document.querySelector("#year-filter");
const loading = document.querySelector("#loading");
const message = document.querySelector("#message");

let movies = [];


async function fetchMovieDetails(imdbID) {
  const response = await fetch(
    `${API_URL}?i=${imdbID}&apikey=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Unable to connect to the movie API.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error);
  }

  return data;
}

async function loadMovies() {
  loading.hidden = false;
  message.textContent = "";

  try {
    movies = await Promise.all(
      christmasMovies.map(movie =>
        fetchMovieDetails(movie.id)
      )
    );

    displayMovies(movies);
    populateYearFilter(movies);
  } catch (error) {
    message.textContent = error.message;
  } finally {
    loading.hidden = true;
  }
}

function displayMovies(movieList) {
  movieContainer.innerHTML = "";

  if (movieList.length === 0) {
    message.textContent = "No movies found. Try another search.";
    return;
  }

  message.textContent = "";

  movieList.forEach(movie => {
    const card = document.createElement("article");
    card.classList.add("movie-card");

    const poster =
      movie.Poster !== "N/A"
        ? movie.Poster
        : "https://placehold.co/300x450?text=No+Poster";

    card.innerHTML = `
      <img src="${poster}" alt="${movie.Title} poster">
      <div class="movie-info">
        <h2>${movie.Title}</h2>
        <p>${movie.Year}</p>
        <p>${movie.Genre || "Christmas Movie"}</p>
      </div>
    `;

    movieContainer.appendChild(card);
  });
}

function populateYearFilter(movieList) {
  const years = [
    ...new Set(movieList.map(movie => movie.Year))
  ].sort();

  years.forEach(year => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    yearFilter.appendChild(option);
  });
}

function filterMovies() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedYear = yearFilter.value;

  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.Title
      .toLowerCase()
      .includes(searchTerm);

    const matchesYear =
      selectedYear === "all" ||
      movie.Year === selectedYear;

    return matchesTitle && matchesYear;
  });

  displayMovies(filteredMovies);
}

searchInput.addEventListener("input", filterMovies);
yearFilter.addEventListener("change", filterMovies);

loadMovies();
