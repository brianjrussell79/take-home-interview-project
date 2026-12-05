const christmasMovies = [...Array(10).keys()].map((i) => ({
  Title: `Christmas Movie ${i + 1}`,
  Year: `20${10 + i}`,
  imdbID: `tt${100000 + i}`,
  Type: "movie",
  Poster: `https://via.placeholder.com/300x450?text=Christmas+Movie+${i + 1}`,
}));  
  
