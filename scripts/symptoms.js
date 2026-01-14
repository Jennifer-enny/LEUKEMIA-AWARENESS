document.addEventListener('DOMContentLoaded', function () {
    const toggleBtn = document.getElementById('toggle-highlights');
    const items = document.querySelectorAll('.symptom-item');
    const featureImage = document.getElementById('feature-image');

    // Toggle highlight on symptom items
    toggleBtn.addEventListener('click', () => {
        const isPressed = toggleBtn.getAttribute('aria-pressed') === 'true';
        toggleBtn.setAttribute('aria-pressed', String(!isPressed));
        items.forEach(li => li.classList.toggle('highlight'));
        toggleBtn.textContent = isPressed ? 'Highlight Symptoms' : 'Remove Highlights';
    });

    // Click a symptom to toggle its details
    items.forEach(li => {
        li.addEventListener('click', () => {
            li.classList.toggle('expanded');
            const detail = li.querySelector('.detail');
            if (detail) {
                detail.style.display = detail.style.display === 'block' ? 'none' : 'block';
            }
        });
    });

    // Small interactive effect: hover swaps feature image (if available)
    items.forEach((li, idx) => {
        li.addEventListener('mouseenter', () => {
            if (!featureImage) return;
            const src = li.dataset && li.dataset.image ? li.dataset.image : null;
            if (src) {
                featureImage.dataset.orig = featureImage.src;
                featureImage.src = src;
            }
        });
        li.addEventListener('mouseleave', () => {
            if (!featureImage) return;
            if (featureImage.dataset.orig) {
                featureImage.src = featureImage.dataset.orig;
                delete featureImage.dataset.orig;
            }
        });
    });
});
