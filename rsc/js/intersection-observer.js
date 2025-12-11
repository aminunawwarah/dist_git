const observer = new IntersectionObserver(items => {
    items.forEach(item => {
        if (item.isIntersecting) {
            item.target.classList.add('visible-element');
        } else {
            item.target.classList.remove('visible-element');
        }
    });
});

const hiddenItems = document.querySelectorAll('.hidden-element');

hiddenItems.forEach(item => observer.observe(item));