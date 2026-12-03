const API_URL = "/api/movies";

// DOM Elements
const movieContainer = document.querySelector("#movie-container");
const searchInput = document.querySelector("#search-input");
const yearFilter = document.querySelector("#year-filter");
const loading = document.querySelector("#loading");
const message = document.querySelector("#message");
const searchForm = document.querySelector("#searchForm");
const prevButton = document.querySelector("#prev-button");
const nextButton = document.querySelector("#next-button");
const pageInfo = document.querySelector("#page-info");

// Application state
let movies = new Map();
let currentPageIds = [];
let currentPage = 1;
let totalResults = 0;
let currentSearch = "Christmas";
let requestId = 0;

const RESULTS_PER_PAGE = 10;
const DEBOUNCE_DELAY = 400;

// ----------------------------------
// 1. Fetch search results from OMDb
// ----------------------------------

async function fetchMovies(searchTerm, page = 1) {
  const response = await fetch(
    `${API_URL}?search=${encodeURIComponent(searchTerm)}&page=${page}`,
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to fetch movies.");
  }

  return data;
}
// ----------------------------------
// 2. Fetch individual movie details
// ----------------------------------

async function fetchMovieDetails(imdbID) {
  const response = await fetch(`${API_URL}/${encodeURIComponent(imdbID)}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to fetch movie details.");
  }

  return data;
}

// ----------------------------------
// 3. Load movies into the Map
// ----------------------------------

async function loadMovies(searchTerm, page = 1) {
  const thisRequest = ++requestId;

  loading.hidden = false;
  message.textContent = "";

  try {
    const data = await fetchMovies(searchTerm, page);

    // Ignore outdated search responses
    if (thisRequest !== requestId) return;

    totalResults = Number(data.totalResults || 0);

    // Save IMDb IDs for the current page
    currentPageIds = data.Search.map((movie) => movie.imdbID);

    if (!data.Search || data.Search.length === 0) {
      currentPageIds = [];
      totalResults = 0;
      displayMovies = [];
      updatePagination();
      return;
    }

    // Fetch all movie details simultaneously
    const detailedMovies = await Promise.all(
      currentPageIds.map((id) => fetchMovieDetails(id)),
    );

    // Ignore outdated detail responses
    if (thisRequest !== requestId) return;

    // Store movies in the existing Map
    detailedMovies.forEach((movie) => {
      movies.set(movie.imdbID, movie);
    });

    currentSearch = searchTerm;
    currentPage = page;

    populateYearFilter([...movies.values()]);
    filterMovies();
    updatePagination();
  } catch (error) {
    if (thisRequest === requestId) {
      movieContainer.innerHTML = "";
      message.textContent = error.message;
    }
  } finally {
    if (thisRequest === requestId) {
      loading.hidden = true;
    }
  }
}

// ----------------------------------
// 4. Debounce function
// ----------------------------------

function debounce(callback, delay) {
  let timer;

  const debouncedFunction = (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };

  debouncedFunction.cancel = () => {
    clearTimeout(timer);
  };

  return debouncedFunction;
}

// ----------------------------------
// 5. Live search
// ----------------------------------

const handleLiveSearch = debounce((searchTerm) => {
  const term = searchTerm.trim();

  if (!term) {
    requestId++;
    loading.hidden = true;
    movieContainer.innerHTML = "";
    message.textContent = "Enter a movie title to search.";
    currentPageIds = [];
    totalResults = 0;
    updatePagination();
    return;
  }

  // Start a new search on page 1
  movies.clear();
  currentPageIds = [];
  currentPage = 1;

  loadMovies(term, 1);
}, DEBOUNCE_DELAY);

// ----------------------------------
// 6. Display movie cards
// ----------------------------------

function displayMovies(movieList) {
  movieContainer.innerHTML = "";

  if (movieList.length === 0) {
    message.textContent = "No movies found.";
    return;
  }

  message.textContent = "";

  movieList.forEach((movie) => {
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
        <p>${movie.Genre || "Movie"}</p>
      </div>
    `;

    movieContainer.appendChild(card);
  });
}

// ----------------------------------
// 7. Filter movies by title and year
// ----------------------------------

function filterMovies() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedYear = yearFilter.value;

  const filteredMovies = currentPageIds
    .map((id) => movies.get(id))
    .filter((movie) => {
      if (!movie) return false;

      const matchesTitle = movie.Title.toLowerCase().includes(searchTerm);

      const matchesYear = selectedYear === "all" || movie.Year === selectedYear;

      return matchesTitle && matchesYear;
    });

  displayMovies(filteredMovies);
}

// ----------------------------------
// 8. Populate year dropdown
// ----------------------------------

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

// ----------------------------------
// 9. Pagination
// ----------------------------------

function updatePagination() {
  const totalPages = Math.ceil(totalResults / RESULTS_PER_PAGE);

  pageInfo.textContent =
    totalPages > 0 ? `Page ${currentPage} of ${totalPages}` : "Page 0 of 0";

  prevButton.disabled = currentPage <= 1;
  nextButton.disabled = currentPage >= totalPages || totalPages === 0;
}

prevButton.addEventListener("click", () => {
  if (currentPage > 1) {
    loadMovies(currentSearch, currentPage - 1);
  }
});

nextButton.addEventListener("click", () => {
  const totalPages = Math.ceil(totalResults / RESULTS_PER_PAGE);

  if (currentPage < totalPages) {
    loadMovies(currentSearch, currentPage + 1);
  }
});

// ----------------------------------
// 10. Event listeners
// ----------------------------------

// Live search as user types
searchInput.addEventListener("input", (event) => {
  handleLiveSearch(event.target.value);
});

// Submit search immediately with Enter

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Cancel pending debounce
  handleLiveSearch.cancel();

  const searchTerm = searchInput.value.trim();

  if (!searchTerm) return;

  movies.clear();
  currentPageIds = [];
  currentPage = 1;

  loadMovies(searchTerm, 1);
});
