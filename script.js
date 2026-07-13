// ChatGPT Conversation Links:
// 1.https://chatgpt.com/share/67e8c954-93f8-8003-bc7e-d46b84ae20a5
// Add as many links as needed

const yearFilter = document.getElementById("movie-year");
const directorFilter = document.getElementById("movie-director");
const orderFilter = document.getElementById("movie-order");
const searchInput = document.getElementById("movie-search");
const movieContainer = document.getElementById("movie-posters");

let movies = [];

function displayMovies(movies) {
    movieContainer.innerHTML = '';  
  
    movies.forEach(movie => {
      const movieCard = document.createElement('div');
      movieCard.classList.add('movie');
  
      const img = document.createElement('img');
      img.src = `images/${movie.posterUrl}`; 
      img.alt = movie.title;  
      movieCard.appendChild(img);
  
      const movieInfo = document.createElement('div');
      movieInfo.classList.add('movie-info');
      
      const releaseYear = new Date(movie.releaseDate).getFullYear();
      
      movieInfo.innerHTML = `
        <div class="movie-title">${movie.title}</div>
        <div class="movie-director">${movie.director}</div>
        <div class="movie-year-rating">${releaseYear} | IMDb: ${movie.imdbRating}</div>
      `;
      movieCard.appendChild(movieInfo);
  
      movieContainer.appendChild(movieCard);
    });
  }
  
async function loadMovies() {
  try {
    const response = await fetch("pixar.json");
    const data = await response.json();

    movies = data.movies;

    displayMovies(movies);
    loadFilters(movies);
  } catch (error) {
    console.error("Failed to load movies:", error);
  }
}

loadMovies();

function loadFilters(movies) {
    const yearSelect = document.getElementById("movie-year");
    const directorSelect = document.getElementById("movie-director");
  
    const years = [...new Set(movies.map(movie => new Date(movie.releaseDate).getFullYear()))];
    years.sort((a, b) => b - a); 
  
    const directors = [...new Set(movies.map(movie => movie.director))];
    directors.sort();  
  
    if (!Array.from(yearSelect.options).some(option => option.value === "All Years")) {
      const allYearsOption = document.createElement('option');
      allYearsOption.textContent = "All Years";
      allYearsOption.value = "All Years";
      yearSelect.appendChild(allYearsOption);
    }
  
    if (!Array.from(directorSelect.options).some(option => option.value === "All Directors")) {
      const allDirectorsOption = document.createElement('option');
      allDirectorsOption.textContent = "All Directors";
      allDirectorsOption.value = "All Directors";
      directorSelect.appendChild(allDirectorsOption);
    }
  
    years.forEach(year => {
      const option = document.createElement('option');
      option.textContent = year;
      option.value = year;
      yearSelect.appendChild(option);
    });
  
    directors.forEach(director => {
      const option = document.createElement('option');
      option.textContent = director;
      option.value = director;  
      directorSelect.appendChild(option);
    });
  }
  
  

function filterMovies() {
    const yearFilterValue = yearFilter.value;
    const directorFilterValue = directorFilter.value;
    const searchQuery = searchInput.value.toLowerCase();
  
    const filteredMovies = movies.filter(movie => {
      const matchesYear = yearFilterValue === "All Years" || new Date(movie.releaseDate).getFullYear() === parseInt(yearFilterValue);
  
      const matchesDirector = directorFilterValue === "All Directors" || movie.director.toLowerCase().includes(directorFilterValue.toLowerCase());
  
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery);
  
      return matchesYear && matchesDirector && matchesSearch;
    });
  
    displayMovies(filteredMovies);
  }
  
function sortMovies() {
  const order = orderFilter.value;

  const sortedMovies = [...movies].sort((a, b) => {
    const dateA = new Date(a.releaseDate);
    const dateB = new Date(b.releaseDate);

    return order === "Ascending" ? dateA - dateB : dateB - dateA;
  });

  displayMovies(sortedMovies);
}

yearFilter.addEventListener("change", function () {
  filterMovies();
});
directorFilter.addEventListener("change", function () {
  filterMovies();
});
orderFilter.addEventListener("change", function () {
  sortMovies();
});
searchInput.addEventListener("input", function () {
  filterMovies();
});
