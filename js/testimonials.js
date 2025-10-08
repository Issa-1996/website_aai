document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.testimonial-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevButton = document.querySelector('.testimonial-prev');
    const nextButton = document.querySelector('.testimonial-next');
    const dots = document.querySelectorAll('.testimonial-dot');
    let currentIndex = 0;
    const cardWidth = cards[0].offsetWidth + 30; // Largeur de la carte + gap

    // Mettre à jour la position des cartes
    function updateCards() {
        // Mettre à jour les dots actifs
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });

        // Déplacer la piste
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        
        // Désactiver/activer les boutons de navigation
        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex >= cards.length - 1;
        
        // Mettre à jour les attributs ARIA pour l'accessibilité
        cards.forEach((card, index) => {
            card.setAttribute('aria-hidden', index !== currentIndex);
        });
    }

    // Aller au témoignage spécifique
    function goToTestimonial(index) {
        currentIndex = index;
        updateCards();
    }

    // Événements pour les boutons de navigation
    prevButton.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCards();
        }
    });

    nextButton.addEventListener('click', () => {
        if (currentIndex < cards.length - 1) {
            currentIndex++;
            updateCards();
        }
    });

    // Événements pour les dots de navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToTestimonial(index);
        });
    });

    // Navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            currentIndex--;
            updateCards();
        } else if (e.key === 'ArrowRight' && currentIndex < cards.length - 1) {
            currentIndex++;
            updateCards();
        }
    });

    // Détection du glisser-déposer pour mobile
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let animationID = 0;

    cards.forEach(card => {
        // Événements tactiles
        card.addEventListener('touchstart', touchStart);
        card.addEventListener('touchend', touchEnd);
        card.addEventListener('touchmove', touchMove);
        
        // Événements souris
        card.addEventListener('mousedown', touchStart);
        card.addEventListener('mouseup', touchEnd);
        card.addEventListener('mouseleave', touchEnd);
        card.addEventListener('mousemove', touchMove);
    });

    // Empêcher le menu contextuel sur le glisser
    window.oncontextmenu = function(event) {
        event.preventDefault();
        event.stopPropagation();
        return false;
    };

    function touchStart(e) {
        isDragging = true;
        startPos = getPositionX(e);
        animationID = requestAnimationFrame(animation);
    }

    function touchEnd() {
        if (!isDragging) return;
        
        isDragging = false;
        cancelAnimationFrame(animationID);
        
        const movedBy = currentTranslate - prevTranslate;
        
        if (movedBy < -100 && currentIndex < cards.length - 1) {
            currentIndex++;
        }
        
        if (movedBy > 100 && currentIndex > 0) {
            currentIndex--;
        }
        
        updateCards();
    }

    function touchMove(e) {
        if (!isDragging) return;
        const currentPosition = getPositionX(e);
        currentTranslate = prevTranslate + currentPosition - startPos;
    }

    function getPositionX(event) {
        return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    }

    function animation() {
        setSliderPosition();
        if (isDragging) requestAnimationFrame(animation);
    }

    function setSliderPosition() {
        track.style.transform = `translateX(calc(-${currentIndex * 100}% - ${currentIndex * 30}px))`;
    }

    // Initialisation
    updateCards();
    
    // Redimensionnement de la fenêtre
    window.addEventListener('resize', () => {
        cardWidth = cards[0].offsetWidth + 30;
        updateCards();
    });
});
