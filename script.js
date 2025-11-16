document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.project-card, .service-card, .team-member').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    const metrics = document.querySelectorAll('.metric h3');
    metrics.forEach(metric => {
        const text = metric.textContent;
        const number = parseInt(text);
        let current = 0;
        
        const updateCounter = setInterval(() => {
            current += Math.ceil(number / 50);
            if (current >= number) {
                metric.textContent = text;
                clearInterval(updateCounter);
            } else {
                metric.textContent = current + (text.includes('+') ? '+' : '');
            }
        }, 30);
    });

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            alert(`Opening project: ${title}`);
        });
    });
});
