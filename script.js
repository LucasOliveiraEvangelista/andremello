document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Simple implementation)
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        // This is a placeholder for a more complex mobile menu
        // For now, let's just alert or toggle a class if we had the CSS for it
        alert('Menu mobile em desenvolvimento! Em um site real, aqui abriria um menu lateral.');
    });

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // WhatsApp Form Submission
    const whatsappForm = document.getElementById('whatsapp-form');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
            const phoneNumber = '5511983549453';
            
            // Formatação da mensagem
            const text = `Olá, meu nome é *${name}*.\n\n*Mensagem:* ${message}\n\n_Enviado via site Andre Mello Gesso_`;
            const encodedText = encodeURIComponent(text);
            
            // URL do WhatsApp
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
            
            // Abrir em nova aba
            window.open(whatsappUrl, '_blank');
            
            // Opcional: Resetar o formulário
            whatsappForm.reset();
        });
    }

    // Dynamic year in footer
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `&copy; ${currentYear} Andre Mello Gesso. Todos os direitos reservados.`;
    }

    // Add a "reveal" effect to service cards on hover
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'var(--primary-color)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'transparent';
        });
    });
});
