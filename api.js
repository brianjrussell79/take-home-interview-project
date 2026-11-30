const apikey = "https://www.omdbapi.com/?apikey=995516c&s=Christmas";

// // Put API KEY into a config.js that is gitignored


// // Create the Christmas Movie List from OMDBapi with API_KEY and Christmas search, page 1
const christmasMovies = [
  {
    Title: "The Nightmare Before Christmas",
    Year: "1993",
    imdbID: "tt0107688",
    Poster: " https://m.media-amazon.com/images/M/MV5BNmYxOTAzZWYtOGI3Yi00ODc3LTk5ZjYtZTY0MzVkZTg3YmRiXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"
  },
  {
    Title: "How the Grinch Stole Christmas",
    Year: "2000",
    imdbID: "tt0170016",
    Poster: "https://m.media-amazon.com/images/M/MV5BZDFhMjEwOWItYmYxNy00NjIxLWFiMmUtNjU5ZDFjNzYwY2I2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    Title: "National Lampoon's Christmas Vacation",
    Year: "1989",
    imdbID: "tt0097958",
    Poster: "https://m.media-amazon.com/images/M/MV5BZDgxYzI2YWItNmUyNS00ZWE4LWEzZDctYTk1M2VkYjhkOWVmXkEyXkFqcGc@._V1_QL75_UX380_CR0,3,380,562_.jpg"
  },
  {
    Title: "A Christmas Story",
    Year: "1983",
    imdbID: "tt0085334",
    Poster: "https://m.media-amazon.com/images/M/MV5BZWZhYzI1YjktYzJjYy00NjIwLWE0MGItNWM4YWM2ZjFkNGM0XkEyXkFqcGc@._V1_QL75_UX380_CR0,8,380,562_.jpg"
  },
  {
    Title: "A Christmas Carol",
    Year: "2009",
    imdbID: "tt1067106",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTM1MTI5ODU4MV5BMl5BanBnXkFtZTcwNTYyNTU4Mg@@._V1_QL75_UY562_CR0,0,380,562_.jpg"
  },
  {
    Title: "Last Christmas",
    Year: "2019",
    imdbID: "tt8623904",
    Poster: "https://m.media-amazon.com/images/M/MV5BY2NlNTMwYzgtZjI2Ny00ZWExLWE2NDUtNzFlYTQyMmY1NjkwXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
   Title:"The Christmas Chronicles",
    Year: "2018",
    imdbID: "tt2990140",
    Poster: "https://m.media-amazon.com/images/M/MV5BNTA3NjU3OTM2MV5BMl5BanBnXkFtZTgwNjQ2MzE1NjM@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    Title:"Office Christmas Party",
    Year: "2016",
    imdbID: "tt1711525",
    Poster: "https://m.media-amazon.com/images/M/MV5BMDhiMjg4ODMtYjgyNi00YjZkLWE0ZGItNjU0NGVlMzViZjdlXkEyXkFqcGc@._V1_QL75_UY562_CR4,0,380,562_.jpg"
  },
  {
    Title: "The Muppet Christmas Carol",
    Year: "1992",
    imdbID: "tt0104940",
    Poster: "https://m.media-amazon.com/images/M/MV5BNTIwOTAyMDgtNTY1Zi00ZWMyLWFjMjAtNjI5YWIyOTE2NDJhXkEyXkFqcGc@._V1_QL75_UY562_CR0,0,380,562_.jpg",
  },
{
    Title: "A Very Harold & Kumar Christmas",
    Year: "2011",
    imdbID: "tt1268799",
    Poster: "https://m.media-amazon.com/images/M/MV5BMzA1NTQzMjAyOV5BMl5BanBnXkFtZTcwNDcyMjY2Ng@@._V1_QL75_UY562_CR0,0,380,562_.jpg",
  },
]
  
    




// // Just follow the pattern for the rest of the movies.

// // "Search": [ Christmas
// {
// Title: The Nightmare Before Christmas,
// Year: 1993,
// imdbID: tt0107688,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BNmYxOTAzZWYtOGI3Yi00ODc3LTk5ZjYtZTY0MzVkZTg3YmRiXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg
// }

// Title How the Grinch Stole Christmas,
// Year: 2000,
// imdbID: tt0170016,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BZDFhMjEwOWItYmYxNy00NjIxLWFiMmUtNjU5ZDFjNzYwY2I2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg
// }

// Title National Lampoon's Christmas Vacation,
// Year: 1989,
// imdbID: tt0097958,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BZDgxYzI2YWItNmUyNS00ZWE4LWEzZDctYTk1M2VkYjhkOWVmXkEyXkFqcGc@._V1_QL75_UX380_CR0,3,380,562_.jpg
// }

// Title A Christmas Story,
// Year: 1983,
// imdbID: tt0085334,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BZWZhYzI1YjktYzJjYy00NjIwLWE0MGItNWM4YWM2ZjFkNGM0XkEyXkFqcGc@._V1_QL75_UX380_CR0,8,380,562_.jpg
// }

// Title A Christmas Carol,
// Year: 2009,
// imdbID: tt1067106,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BMTM1MTI5ODU4MV5BMl5BanBnXkFtZTcwNTYyNTU4Mg@@._V1_QL75_UY562_CR0,0,380,562_.jpg
// }

// Title Last Christmas,
// Year: 2019,
// imdbID: tt8623904,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BY2NlNTMwYzgtZjI2Ny00ZWExLWE2NDUtNzFlYTQyMmY1NjkwXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg
// }

// Title The Christmas Chronicles,
// Year: 2018,
// imdbID: tt2990140,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BNTA3NjU3OTM2MV5BMl5BanBnXkFtZTgwNjQ2MzE1NjM@._V1_QL75_UX380_CR0,0,380,562_.jpg
// }

// Title Office Christmas Party,
// Year: 2016,
// imdbID: tt1711525,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BMDhiMjg4ODMtYjgyNi00YjZkLWE0ZGItNjU0NGVlMzViZjdlXkEyXkFqcGc@._V1_QL75_UY562_CR4,0,380,562_.jpg
// }

// Title The Muppet Christmas Carol,
// Year: 1992,
// imdbID: tt0104940,
// Type ovie
// Pose: htps://m.media-amazon.com/images/M/MV5BNTIwOTAyMDgtNTY1Zi00ZWMyLWFjMjAtNjI5YWIyOTE2NDJhXkEyXkFqcGc@._V1_QL75_UY562_CR0,0,380,562_.jpg


// Title: A Very Harold & Kumar Christmas,
// Year": 2011,
// imdbID": tt1268799,
// Type": movie,
// Poster": "https://m.media-amazon.com/images/M/MV5BMzA1NTQzMjAyOV5BMl5BanBnXkFtZTcwNDcyMjY2Ng@@._V1_QL75_UY562_CR0,0,380,562_.jpg"





// "totalResults": "7008",
// "Response": "True"
// }
