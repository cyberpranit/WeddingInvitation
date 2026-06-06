document.addEventListener('DOMContentLoaded', () => {
    
    // --- Elements ---
    const openBtn = document.getElementById('openBtn');
    const envelope = document.getElementById('envelope');
    const envelopeCard = document.querySelector('.envelope-card');
    const mainContent = document.getElementById('mainContent');
    const bgMusic = document.getElementById('bgMusic');
    const muteBtn = document.getElementById('muteBtn');


    // Interactive details buttons & modal
    const dateCard = document.getElementById('dateCard');
    const venueCard = document.getElementById('venueCard');
    const calendarModal = document.getElementById('calendarModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const icsCalBtn = document.getElementById('icsCalBtn');
    const venueSection = document.getElementById('venue');

    // --- Opening Sequence & Music ---
    let isMusicPlaying = false;

    openBtn.addEventListener('click', () => {
        // 1. Play Music
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }).catch(err => {
            console.log("Audio play failed:", err);
            // Handle autoplay block if necessary
        });

        // 2. Animate Envelope Unfold
        envelopeCard.classList.add('open');

        // 3. Fade out overlay and show main content after unfold animation
        setTimeout(() => {
            envelope.style.opacity = '0';
            setTimeout(() => {
                envelope.classList.add('hidden');
                mainContent.classList.remove('hidden');
                muteBtn.classList.remove('hidden');
                
                // Trigger scroll reveals for immediately visible elements
                initScrollReveal();
                
                // Start petals canvas immediately (subtle background floating)
                initPetals();
                
                // Initialize petals observer to trigger active rain on scroll
                initPetalsObserver();
            }, 1000); // Wait for fade out
        }, 1500); // Wait for card flip (1.5s in CSS)
    });

    // --- Petals Active Scroll Observer ---
    function initPetalsObserver() {
        const coupleSection = document.getElementById('couple');
        const petalsCanvas = document.getElementById('petalsCanvas');
        if (coupleSection && petalsCanvas) {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: "0px 0px -100px 0px"
            };

            const coupleObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        petalsCanvas.classList.add('active');
                    } else {
                        petalsCanvas.classList.remove('active');
                    }
                });
            }, observerOptions);

            coupleObserver.observe(coupleSection);
        }
    }

    // --- Music Toggle ---
    muteBtn.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else {
            bgMusic.play();
            muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
        isMusicPlaying = !isMusicPlaying;
    });

    // --- Scroll Reveal Animation ---
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        const revealOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                } else {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        reveals.forEach(reveal => {
            revealOnScroll.observe(reveal);
        });
    }

    // --- Countdown Timer ---
    const weddingDate = new Date("July 3, 2026 12:26:00").getTime();

    const countdownTimer = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            clearInterval(countdownTimer);
            document.getElementById("days").innerText = "00";
            document.getElementById("hours").innerText = "00";
            document.getElementById("minutes").innerText = "00";
            document.getElementById("seconds").innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    }, 1000);



    // --- Falling Flower Petals Canvas ---
    function initPetals() {
        const canvas = document.getElementById('petalsCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const petals = [];
        const numPetals = 40; // Number of petals
        
        // Use a petal-like shape or color
        const colors = ['#D4AF37', '#e2c275', '#f2d48a', '#ff9999', '#ffb3b3'];

        class Petal {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height - canvas.height;
                this.w = 10 + Math.random() * 15;
                this.h = 10 + Math.random() * 10;
                this.speed = 1 + Math.random() * 2;
                this.angle = Math.random() * 360;
                this.spin = Math.random() < 0.5 ? -1 : 1;
                this.spinSpeed = Math.random() * 0.05;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.drift = (Math.random() - 0.5) * 1.5;
            }
            
            update() {
                this.y += this.speed;
                this.x += this.drift;
                this.angle += this.spinSpeed * this.spin;
                
                if (this.y > canvas.height) {
                    this.y = -20;
                    this.x = Math.random() * canvas.width;
                }
                if (this.x > canvas.width + 20) {
                    this.x = -20;
                } else if (this.x < -20) {
                    this.x = canvas.width + 20;
                }
            }
            
            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.angle);
                ctx.beginPath();
                // Draw a simple petal shape (ellipse)
                ctx.ellipse(0, 0, this.w / 2, this.h / 2, 0, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.globalAlpha = 0.7;
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < numPetals; i++) {
            petals.push(new Petal());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => {
                petal.update();
                petal.draw();
            });
            requestAnimationFrame(animate);
        }

        animate();

        // Handle resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // --- Interactive Cards Handlers ---
    if (venueCard && venueSection) {
        venueCard.addEventListener('click', () => {
            venueSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (dateCard && calendarModal) {
        dateCard.addEventListener('click', () => {
            calendarModal.classList.add('active');
        });
    }

    if (closeModalBtn && calendarModal) {
        closeModalBtn.addEventListener('click', () => {
            calendarModal.classList.remove('active');
        });

        // Close modal when clicking outside content
        calendarModal.addEventListener('click', (e) => {
            if (e.target === calendarModal) {
                calendarModal.classList.remove('active');
            }
        });
    }

    if (icsCalBtn) {
        icsCalBtn.addEventListener('click', () => {
            const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:wedding-prasad-arpita-2026@weddinginvitation
DTSTAMP:20260602T131200Z
DTSTART:20260703T065600Z
DTEND:20260703T105600Z
SUMMARY:Prasad & Arpita's Wedding
DESCRIPTION:You are cordially invited to the wedding ceremony of Prasad and Arpita.\\n\\nMuhurt: 12:26 PM\\nVenue: Satyam Palace, Akola Road, Akot\\n\\nWe look forward to your presence!
LOCATION:Satyam Palace, Akola Road, Akot
STATUS:CONFIRMED
SEQUENCE:0
BEGIN:VALARM
TRIGGER:-PT30M
ACTION:DISPLAY
DESCRIPTION:Reminder: Prasad & Arpita's Wedding
END:VALARM
END:VEVENT
END:VCALENDAR`;

            const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'wedding_reminder.ics';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

    // --- Language Toggle Logic ---
    const langToggleBtn = document.getElementById('langToggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const currentLang = document.documentElement.getAttribute('lang') || 'mr';
            const newLang = currentLang === 'mr' ? 'en' : 'mr';
            document.documentElement.setAttribute('lang', newLang);
            
            // Update button label to indicate target language
            langToggleBtn.innerText = newLang === 'mr' ? 'English' : 'मराठी';
        });
    }
});
