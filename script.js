document.addEventListener("DOMContentLoaded", () => {
    


    // Add fade-in classes to elements
    const sections = document.querySelectorAll('.hero-content, .hero-visual, .mission-text, .mission-desc, .section-header, .editorial-service, .expert-visual, .expert-content, .parallax-content, .cta-section, .footer-title, .process-header, .step');
    
    sections.forEach(sec => {
        sec.classList.add('fade-in-up');
    });

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Play once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    sections.forEach(sec => {
        observer.observe(sec);
    });

    // Smooth scroll for nav links (offset for fixed header)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === "#") return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth"
                });
            }
        });
    });
});
