document.addEventListener('DOMContentLoaded', () => {
    // Current Year for Footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };

    // Trigger once on load
    revealOnScroll();

    // Add scroll event listener
    window.addEventListener('scroll', revealOnScroll);

    // Number Counter Animation
    const counters = document.querySelectorAll('.stat-item h3');
    const speed = 200;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const targetText = counter.getAttribute('data-target');
                if (!targetText) return;
                const target = +targetText.replace(/\D/g, ''); 
                const count = +counter.innerText.replace(/\D/g, ''); 
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc) + (targetText.includes('+') ? '+' : '');
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = targetText;
                }
            };
            updateCount();
        });
    };

    const statsSection = document.querySelector('.stats-grid');
    if (statsSection && counters.length > 0) {
        counters.forEach(counter => {
            const currentText = counter.innerText;
            counter.setAttribute('data-target', currentText);
            counter.innerText = '0' + (currentText.includes('+') ? '+' : '');
        });

        const observer = new IntersectionObserver((entries, ob) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounters();
                    ob.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // Newsletter Form Feedback
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input[type="email"]');
            const btn = newsletterForm.querySelector('button');
            const originalHtml = btn.innerHTML;
            
            if (input.value) {
                btn.innerHTML = '<i class="fas fa-check"></i>';
                btn.style.backgroundColor = '#28a745';
                btn.style.color = '#fff';
                input.value = '';
                input.placeholder = 'Terima kasih telah berlangganan!';
                
                setTimeout(() => {
                    btn.innerHTML = originalHtml;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    input.placeholder = 'Alamat Email Anda';
                }, 3000);
            }
        });
    }

    // Parallax Effect on Hero Content
    const heroContent = document.querySelector('.hero-content');
    const hero = document.querySelector('.hero');
    
    if (hero && heroContent) {
        hero.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 25;
            const y = (window.innerHeight / 2 - e.pageY) / 25;
            heroContent.style.transform = `translate(${x}px, ${y}px)`;
        });

        hero.addEventListener('mouseleave', () => {
            heroContent.style.transform = 'translate(0px, 0px)';
            heroContent.style.transition = 'transform 0.5s ease';
        });

        hero.addEventListener('mouseenter', () => {
            heroContent.style.transition = 'none';
        });
    }

    // Button Ripple Effect
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (!this.querySelector('.ripple')) {
                const span = document.createElement('span');
                span.classList.add('ripple');
                this.appendChild(span);
            }
            const ripple = this.querySelector('.ripple');
            ripple.classList.remove('animate');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size/2;
            const y = e.clientY - rect.top - size/2;
            
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.classList.add('animate');
        });
    });

    // Hero Background Slider
    const heroHeader = document.querySelector('.hero');
    if (heroHeader) {
        const slides = [
            'image/slide-1.jpg',
            'image/slide-2.jpg',
            'image/slide-3.jpg'
        ];
        
        const sliderContainer = document.createElement('div');
        sliderContainer.className = 'hero-slider';
        
        slides.forEach((src, index) => {
            const slide = document.createElement('div');
            slide.className = 'hero-slide' + (index === 0 ? ' active' : '');
            slide.style.backgroundImage = `linear-gradient(to bottom, rgba(17,17,17,0.4) 0%, rgba(17,17,17,0.8) 100%), url("${src}")`;
            sliderContainer.appendChild(slide);
        });
        
        heroHeader.insertBefore(sliderContainer, heroHeader.firstChild);

        // Remove the static background from header directly so the sliders can show
        heroHeader.style.backgroundImage = 'none';
        heroHeader.style.backgroundColor = 'transparent';

        let currentSlideIndex = 0;
        const slideElements = sliderContainer.querySelectorAll('.hero-slide');
        
        const changeHeroBackground = () => {
            slideElements[currentSlideIndex].classList.remove('active');
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            slideElements[currentSlideIndex].classList.add('active');
        };
        
        setInterval(changeHeroBackground, 5000);
    }
});
