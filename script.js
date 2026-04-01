const observer = new IntersectionObserver((entries, self) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.onload = () => img.classList.add('loaded');
            self.unobserve(img);
        }
    });
});

document.querySelectorAll('.lazy-image').forEach(img => observer.observe(img));

document.querySelectorAll('.load-btn').forEach(btn => {
    btn.onclick = () => {
        const img = btn.previousElementSibling;
        img.src = img.dataset.src;
        img.onload = () => img.classList.add('loaded');
        btn.remove();
    };
});