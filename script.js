 // --- Carousel Logic ---
            let currentSlide = 0;
            const track = document.getElementById('carousel-track');
            const slides = track.children;
            const totalSlides = slides.length;

            const updateCarousel = () => {
                const offset = -currentSlide * 100;
                track.style.transform = `translateX(${offset}%)`;
            };

            const nextSlide = () => {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateCarousel();
            };

            // Auto-advance every 5 seconds
            setInterval(nextSlide, 5000);

            // --- Countdown Logic ---
            const countdownEl = document.getElementById('countdown');
            // Set the sale duration to 2 hours from now for demonstration
            let duration = 7200; // 2 hours in seconds

            const updateCountdown = () => {
                const hours = Math.floor(duration / 3600);
                const minutes = Math.floor((duration % 3600) / 60);
                const seconds = duration % 60;

                const pad = (num) => num.toString().padStart(2, '0');

                countdownEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

                if (duration <= 0) {
                    clearInterval(timer);
                    countdownEl.textContent = '00:00:00';
                } else {
                    duration--;
                }
            };

            const timer = setInterval(updateCountdown, 1000);
            
            // Ensure carousel starts at the first slide on load
            window.onload = () => {
                updateCarousel();
            };