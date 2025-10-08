document.addEventListener('DOMContentLoaded', function() {
    // Sélection des éléments
    const track = document.querySelector('.partners-track');
    const slides = document.querySelectorAll('.partner-slide');
    const prevBtn = document.querySelector('.prev-partner');
    const nextBtn = document.querySelector('.next-partner');
    const dots = document.querySelectorAll('.partner-dot');
    const container = document.querySelector('.partners-container');
    
    // Variables d'état
    let currentIndex = 0;
    let autoSlideInterval;
    let slideWidth = 0;
    const totalSlides = document.querySelectorAll('.partner-slide').length;
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let animationID = 0;
    let resizeTimer;
    
    // Fonction pour calculer la largeur des slides
    function calculateSlideWidth() {
        if (container) {
            // Largeur du conteneur moins les paddings
            const containerStyle = window.getComputedStyle(container);
            const containerPadding = parseFloat(containerStyle.paddingLeft) + parseFloat(containerStyle.paddingRight);
            slideWidth = container.offsetWidth - containerPadding;
            
            // Ajuster la largeur de la piste pour contenir tous les slides
            track.style.width = `${slideWidth * totalSlides}px`;
            
            // Ajuster la largeur de chaque slide
            slides.forEach(slide => {
                slide.style.width = `${slideWidth}px`;
            });
            
            // Forcer le recalcul du style et mettre à jour la position
            void track.offsetHeight;
            setPositionByIndex();
        }
    }

    // Fonction pour définir la position du carrousel en fonction de l'index
    function setPositionByIndex() {
        currentTranslate = -currentIndex * slideWidth;
        prevTranslate = currentTranslate;
        track.style.transform = `translateX(${currentTranslate}px)`;
        updateDots();
        updateButtons();
    }
    
    // Fonction pour mettre à jour les points de navigation
    function updateDots() {
        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }
    }
    
    // Fonction pour mettre à jour l'état des boutons
    function updateButtons() {
        if (prevBtn && nextBtn) {
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex >= totalSlides - 1;
        }
    }
    
    // Fonction pour animer le déplacement
    function animation() {
        track.style.transform = `translateX(${currentTranslate}px)`;
        if (isDragging) requestAnimationFrame(animation);
    }
    
    // Fonction pour mettre à jour la position avec animation
    function updateCarousel() {
        track.style.transition = 'transform 0.5s ease-in-out';
        setPositionByIndex();
    }
    
    // Événements pour les boutons de navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
                resetAutoSlide();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentIndex < totalSlides - 1) {
                currentIndex++;
                updateCarousel();
                resetAutoSlide();
            }
        });
    }
    
    // Gestion des événements tactiles
    if (track) {
        // Démarrer le glissement
        track.addEventListener('mousedown', handleTouchStart);
        track.addEventListener('touchstart', handleTouchStart, { passive: true });
        
        // Pendant le glissement
        track.addEventListener('mousemove', handleTouchMove);
        track.addEventListener('touchmove', handleTouchMove, { passive: false });
        
        // Fin du glissement
        track.addEventListener('mouseup', handleTouchEnd);
        track.addEventListener('touchend', handleTouchEnd);
        track.addEventListener('mouseleave', handleTouchEnd);
        
        // Empêcher le menu contextuel sur le glisser
        track.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            return false;
        });
    }
    
    // Navigation par les dots
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
                resetAutoSlide();
            });
        });
    }
    
    // Navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            currentIndex--;
            updateCarousel();
            resetAutoSlide();
        } else if (e.key === 'ArrowRight' && currentIndex < totalSlides - 1) {
            currentIndex++;
            updateCarousel();
            resetAutoSlide();
        }
    });
    
    // Gestion du glisser-déposer
    function handleTouchStart(e) {
        // Ne rien faire si on clique sur un lien ou un bouton
        if (e.target.closest('a, button')) return;
        
        isDragging = true;
        startPos = getPositionX(e);
        track.style.transition = 'none';
        cancelAnimationFrame(animationID);
    }
    
    function handleTouchMove(e) {
        if (!isDragging) return;
        
        const currentPosition = getPositionX(e);
        const diff = currentPosition - startPos;
        
        // Empêcher le défilement de la page sur mobile
        if (Math.abs(diff) > 10) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        currentTranslate = prevTranslate + diff;
        track.style.transform = `translateX(${currentTranslate}px)`;
    }
    
    function handleTouchEnd() {
        if (!isDragging) return;
        
        isDragging = false;
        const movedBy = currentTranslate - prevTranslate;
        
        // Si le déplacement est significatif, changer de slide
        if (Math.abs(movedBy) > 50) {
            if (movedBy > 0 && currentIndex > 0) {
                currentIndex--;
            } else if (movedBy < 0 && currentIndex < totalSlides - 1) {
                currentIndex++;
            }
        }
        
        updateCarousel();
        resetAutoSlide();
    }
    
    function getPositionX(event) {
        return event.type.includes('mouse') ? 
            event.pageX : 
            event.touches ? event.touches[0].clientX : 0;
    }
    
    // Événements tactiles et souris
    track.addEventListener('mousedown', handleTouchStart);
    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('mousemove', handleTouchMove);
    track.addEventListener('touchmove', handleTouchMove, { passive: false });
    track.addEventListener('mouseup', handleTouchEnd);
    track.addEventListener('touchend', handleTouchEnd);
    track.addEventListener('mouseleave', handleTouchEnd);
    
    // Empêcher le menu contextuel sur le glisser
    track.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    });
    
    // Fonction pour le défilement automatique
    function startAutoSlide() {
        if (totalSlides <= 1) return; // Ne rien faire s'il n'y a qu'une seule slide
        
        autoSlideInterval = setInterval(() => {
            if (currentIndex < totalSlides - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateCarousel();
        }, 5000); // Change de slide toutes les 5 secondes
    }
    
    
    // Réinitialiser le défilement automatique après une interaction utilisateur
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        if (totalSlides > 1) {
            startAutoSlide();
        }
    }
    
    // Initialisation
    if (slides.length > 0 && container) {
        // Masquer les boutons de navigation s'il n'y a qu'une seule slide
        if (slides.length <= 1) {
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'none';
            if (dots.length > 0) {
                const dotsContainer = document.querySelector('.partner-dots');
                if (dotsContainer) dotsContainer.style.display = 'none';
            }
        }
        
        // Calculer les dimensions initiales
        calculateSlideWidth();
        
        // Redimensionner au changement de taille de la fenêtre avec debounce
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                calculateSlideWidth();
            }, 250);
        });
        
        // Démarrer le défilement automatique s'il y a plus d'une slide
        if (slides.length > 1) {
            startAutoSlide();
        }
    }
});
