// Premium Smooth Scroll & Interactions
document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '0.8rem 0';
            nav.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            nav.style.padding = '1.2rem 0';
        }
    });

    // Intersection Observer for Fade-in effects
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Form Submission Simulation
    const form = document.getElementById('appointmentForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        btn.innerHTML = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = 'Success! We will call you.';
            btn.style.background = '#27ae60';
            alert('Thank you! Our Pretoria North clinic will contact you shortly to confirm your appointment.');
            form.reset();
        }, 1500);
    });
});