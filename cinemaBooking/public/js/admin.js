const movieTableBody = document.querySelector('#movieTable tbody');
let movies = [];

async function loadMovies() {
    const res = await fetch('/api/movies');
    movies = await res.json();
    renderMovies();
}

function renderMovies() {
    movieTableBody.innerHTML = '';
    movies.forEach(movie => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${movie.MOVIEID}</td>
            <td>${movie.TITLE}</td>
            <td>${movie.GENRE}</td>
            <td>${movie.RATING}</td>
            <td>${movie.PRICE}</td>
        `;
        movieTableBody.appendChild(row);
    });
}

function removeMovies(id) {
    // fake rm function
    movies = movie.filter(m => m.MOVIEID !== id)
    renderMovies()
}

// handle add mv
document.getElementById('addMovieForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const genre = document.getElementById('genre').value;
    const rating = document.getElementById('rating').value;
    const price = document.getElementById('price').value;

    const res = await fetch('/api/movies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, genre, rating })
    });

    if (res.status === 201) {
        document.getElementById('addMovieForm').reset();
        loadMovies(); // refresh the table to show the new movie
    } else {
        alert('Failed to add movie');
    }
});

loadMovies(); // run on page load
