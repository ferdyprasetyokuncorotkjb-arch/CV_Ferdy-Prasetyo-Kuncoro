
       //smooth scrolling
       document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navbar scroll effect
    Window.addEventListener('scroll',() => {
        const Navbar = Document.querySelector('.navbar');
        window.scrollY >50 ?
            Navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.98)' :
            Navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
    });