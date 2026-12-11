const filters = document.querySelectorAll('[data-filter]');

filters.forEach(button => {
    button.addEventListener('click', () => {
        filters.forEach(b => {
            b.classList.toggle('active', b === button);
        });

        const filter = button.dataset.filter;

        document.querySelectorAll('.project').forEach(project => {
            project.hidden =
                filter !== 'all' &&
                !project.dataset.cat.split(' ').includes(filter);
        });
    });
});

if ('IntersectionObserver' in window) {
    document.body.classList.add('js');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });
}
