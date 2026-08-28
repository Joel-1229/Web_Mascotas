document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const petCards = document.querySelectorAll('.pet-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Cambiar botón activo
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filtrar tarjetas
            petCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hide');
                    card.style.display = ''; // Muestra la tarjeta
                } else {
                    card.classList.add('hide');
                    card.style.display = 'none'; // Oculta la tarjeta
                }
            });
        });
    });
});