
const moviesGrid = document.getElementById("moviesGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");


function displayMovies(list) {
  moviesGrid.innerHTML = ""; 
  list.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("card");

  
    card.innerHTML = `
      <h2>${movie.title}</h2>
      <p><strong>Director:</strong> ${movie.director}</p>
      <p><strong>Año:</strong> ${movie.year}</p>
      <p><strong>Género:</strong> ${movie.genre}</p>
      <p><strong>Actores:</strong> ${movie.actors}</p>
      <p><strong>Oscars:</strong> ${movie.oscars}</p>
    `;

    moviesGrid.appendChild(card);
  });
}


function searchMovies() {
  const query = searchInput.value.toLowerCase(); 

  if (!query) {
    
    displayMovies(pelicules);
    return;

  }

 
  const filtered = pelicules.filter(movie => 
    Object.values(movie).some(value =>
      String(value).toLowerCase().includes(query)
    )
  );

  displayMovies(filtered);
}


displayMovies(pelicules);


searchBtn.addEventListener("click", searchMovies); 
searchInput.addEventListener("input", searchMovies); 