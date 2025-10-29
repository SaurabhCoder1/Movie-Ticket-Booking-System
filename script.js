localStorage.removeItem('disabledSeats');
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Toggle nav links on hamburger click
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Movie data
    const movies = [
        { id: 1, title: "Fighter", price: 10, image: "https://tse1.mm.bing.net/th/id/OIP.uDgxcoQV4QAShSp3Vs6VqQHaKs?pid=Api&P=0&h=180" },
        { id: 2, title: "Interstellar", price: 12, image: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
        { id: 3, title: "The Dark Knight", price: 11, image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
        { id: 4, title: "Avengers: Endgame", price: 15, image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
        { id: 5, title: "The Matrix", price: 9, image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
        { id: 6, title: "Pulp Fiction", price: 8, image: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
        { id: 7, title: "Fight Club", price: 10, image: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg" },
        { id: 8, title: "Forrest Gump", price: 7, image: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg" },
        { id: 9, title: "The Shawshank Redemption", price: 9, image: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
        { id: 10, title: "Gladiator", price: 11, image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" },
        { id: 11, title: "The Lion King", price: 8, image: "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg" },
        { id: 12, title: "The Legend", price: 10, image: "https://m.media-amazon.com/images/M/MV5BMjE0MjkyODQ3NF5BMl5BanBnXkFtZTgwNDM1OTk1NjE@._V1_.jpg" },
        { id: 13, title: "Titanic", price: 9, image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" },
        { id: 14, title: "Star Wars: A New Hope", price: 12, image: "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg" },
        { id: 15, title: "The Avengers", price: 14, image: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg" },
        { id: 16, title: "Spider-Man: No Way Home", price: 15, image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
        { id: 17, title: "Black Panther", price: 13, image: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg" },
        { id: 18, title: "Frozen II", price: 10, image: "https://image.tmdb.org/t/p/w500/pjeMs3yqRmFL3giJy4PMXWZTTPa.jpg" },
        { id: 19, title: "Joker", price: 12, image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
        { id: 20, title: "Toy Story 4", price: 9, image: "https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg" }
    ];

    const moviesContainer = document.getElementById('movies-container');
    const searchBar = document.getElementById('search-bar');
    const noResults = document.getElementById('no-results');

    // Function to render movies
    function renderMovies(moviesList) {
        moviesContainer.innerHTML = '';
        if (moviesList.length === 0) {
            noResults.style.display = 'block';
            return;
        } else {
            noResults.style.display = 'none';
        }
        moviesList.forEach(movie => {
            const card = document.createElement('div');
            card.classList.add('movie-card');
            card.innerHTML = `
                <img src="${movie.image}" alt="${movie.title}" />
                <div class="movie-content">
                    <div>
                        <h3 class="movie-title">${movie.title}</h3>
                        <p class="movie-price">$${movie.price}</p>
                    </div>
                    <button class="book-btn" data-id="${movie.id}">Book Now</button>
                </div>
            `;
            moviesContainer.appendChild(card);
        });
    }

    // Initial render
    renderMovies(movies);

    // Search functionality
    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredMovies = movies.filter(movie => movie.title.toLowerCase().includes(searchTerm));
        renderMovies(filteredMovies);
    });

    // Book Now button click handler
    moviesContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('book-btn')) {
            const movieId = e.target.getAttribute('data-id');
            const movie = movies.find(m => m.id == movieId);
            if (movie) {
                openBookingForm(movie);
            }
        }
    });

    // Open booking form using SweetAlert2
    function openBookingForm(movie) {
        const totalSeats = 100;
        // Retrieve disabled seats from localStorage or initialize empty array
        let disabledSeats = JSON.parse(localStorage.getItem('disabledSeats')) || [];

        // Generate seat buttons HTML with scrollable container
        let seatsHtml = '<div id="seats-container" style="display:flex; flex-wrap:wrap; gap:5px; justify-content:flex-start; max-height: 200px; overflow-y: auto; margin-bottom:10px;">';
        for (let i = 1; i <= totalSeats; i++) {
            const disabled = disabledSeats.includes(i) ? 'disabled' : '';
            const seatClass = disabled ? 'seat disabled' : 'seat available';
            seatsHtml += `<button type="button" class="${seatClass}" data-seat="${i}" ${disabled}>${i}</button>`;
        }
        seatsHtml += '</div>';

        Swal.fire({
            title: `Book Tickets for ${movie.title}`,
            html: `
<form id="booking-form" action="https://formsubmit.co/saurabhkumarpatelad9250@gmail.com" method="POST" novalidate>
                    <input type="hidden" name="movie" value="${movie.title}" />
                    <input type="hidden" name="price" value="${movie.price}" />
                    <input type="hidden" id="selected-seats" name="seats" value="" />
                    <input type="text" id="name" name="name" placeholder="Your Name" required class="swal2-input" />
                    <input type="email" id="email" name="email" placeholder="Your Email" required class="swal2-input" />
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_next" value="index.html" />
                    ${seatsHtml}
                    <button type="submit" class="swal2-confirm swal2-styled" style="display:none;">Submit</button>
                </form>`,
            showCancelButton: true,
            confirmButtonText: 'Submit',
            didOpen: () => {
                const seatsContainer = Swal.getPopup().querySelector('#seats-container');
                const selectedSeatsInput = Swal.getPopup().querySelector('#selected-seats');
                const seatButtons = seatsContainer.querySelectorAll('button.available');
                let selectedSeats = [];

                seatButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        const seatNumber = parseInt(button.getAttribute('data-seat'));
                        if (selectedSeats.includes(seatNumber)) {
                            selectedSeats = selectedSeats.filter(s => s !== seatNumber);
                            button.classList.remove('selected');
                        } else {
                            selectedSeats.push(seatNumber);
                            button.classList.add('selected');
                        }
                        selectedSeatsInput.value = selectedSeats.join(', ');
                    });
                });
            },
            preConfirm: () => {
                const form = Swal.getPopup().querySelector('#booking-form');
                const name = form.name.value.trim();
                const email = form.email.value.trim();
                const seats = form.seats.value.trim();

                if (!name || !email || !seats) {
                    Swal.showValidationMessage('Please fill out all fields and select seats');
                    return false;
                }
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    Swal.showValidationMessage('Please enter a valid email');
                    return false;
                }
                return { name, email, tickets: seats.split(',').length, seats };
            }
                }).then((result) => {
                    if (result.isConfirmed) {
                        // Add selected seats to disabledSeats in localStorage
                        let disabledSeats = JSON.parse(localStorage.getItem('disabledSeats')) || [];
                        const selectedSeats = result.value.seats.split(',').map(s => parseInt(s));
                        disabledSeats = [...new Set([...disabledSeats, ...selectedSeats])];
                        localStorage.setItem('disabledSeats', JSON.stringify(disabledSeats));

                        // Submit form data to formsubmit.co using fetch
                        const form = Swal.getPopup().querySelector('#booking-form');
                        const formData = new FormData(form);
                        fetch(form.action, {
                            method: 'POST',
                            body: formData,
                            headers: {
                                'Accept': 'application/json'
                            }
                        }).then(response => {
                            if (response.ok) {
                                Swal.fire('Success', 'Your booking request has been sent!', 'success').then(() => {
                                    window.location.reload();
                                });
                            } else {
                                Swal.fire('Error', 'There was a problem submitting your booking.', 'error');
                            }
                        }).catch(() => {
                            Swal.fire('Error', 'There was a problem submitting your booking.', 'error');
                        });
                    }
                });
    }
});