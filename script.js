document.addEventListener('DOMContentLoaded', function() {
    // Функция для отслеживания появления элементов при прокрутке
    function checkScroll() {
        const sections = document.querySelectorAll('.section');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // Если секция видна на экране (50% высоты окна)
            if (sectionTop < windowHeight * 0.7) {
                section.classList.add('is-visible');
            }
        });
    }

    // Вызываем функцию при загрузке страницы
    checkScroll();

    // Вызываем функцию при прокрутке страницы
    window.addEventListener('scroll', checkScroll);

    // Плавная прокрутка при клике по якорным ссылкам (если будут добавлены)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
