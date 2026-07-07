const movieTableBody = document.querySelector('#movieTable tbody');
let movies = [];

async function loadMovies() {
    const res = await fetch('/api/movies');
    movies = await res.json();
    renderMovies(movies);
}

function renderMovies(list) {
    movieTableBody.innerHTML = '';
    list.forEach(movie => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${movie.TITLE}</td>
            <td>${movie.GENRE}</td>
            <td>${movie.RATING}</td>
            <td>${movie.PRICE}</td>
            <td><button onclick="alert('Booking coming soon!')">Book</button></td>
        `;
        movieTableBody.appendChild(row);
    });
}

document.getElementById('searchBox').addEventListener('input', function (e) {
    const query = e.target.value.toLowerCase();
    const filtered = movies.filter(movie =>
        movie.TITLE.toLowerCase().includes(query)
    );
    renderMovies(filtered)
});

loadMovies();