document.addEventListener('DOMContentLoaded', function() {
    // Service data
    const servicesData = {
        design: {
            title: "Design Graphique",
            subtitle: "Donnez vie à votre identité visuelle",
            description: "Notre service de design graphique transforme vos idées en visuels percutants qui captivent votre audience et renforcent l'identité de votre marque.",
            features: [
                "Création de logo et identité visuelle",
                "Charte graphique complète",
                "Supports print (cartes, flyers, affiches)",
                "Design d'interface utilisateur",
                "Packaging et étiquetage",
                "Illustrations et icônes personnalisées"
            ],
            image: "assets/service-design.jpg"
        },
        print: {
            title: "Sérigraphie & Impression",
            subtitle: "Des impressions de haute qualité",
            description: "Notre service d'impression offre des solutions complètes pour tous vos besoins d'impression, de la sérigraphie textile aux supports grand format.",
            features: [
                "Sérigraphie textile de qualité supérieure",
                "Impression numérique et offset",
                "Objets publicitaires personnalisés",
                "Supports papiers professionnels",
                "PLV et signalétique",
                "Grand format et bâches"
            ],
            image: "assets/service-print.jpg"
        },
        marketing: {
            title: "Marketing Digital",
            subtitle: "Stratégies digitales sur mesure",
            description: "Développez votre présence en ligne avec nos stratégies de marketing digital personnalisées pour atteindre votre public cible efficacement.",
            features: [
                "Stratégie digitale complète",
                "Publicité en ligne (SEA, réseaux sociaux)",
                "Référencement naturel (SEO)",
                "Email marketing automatisé",
                "Analyse de données et reporting",
                "Stratégie de contenu"
            ],
            image: "assets/service-marketing.jpg"
        },
        communication: {
            title: "Communication Digitale",
            subtitle: "Une présence digitale marquante",
            description: "Gérez efficacement votre présence en ligne avec nos services de communication digitale complets et personnalisés.",
            features: [
                "Gestion des réseaux sociaux",
                "Stratégie éditoriale",
                "Community management",
                "Influence marketing",
                "Rédaction web optimisée",
                "Analyse de performance"
            ],
            image: "assets/service-communication.jpg"
        },
        gestion: {
            title: "Gestion de Projet",
            subtitle: "Menez vos projets à bien",
            description: "Notre expertise en gestion de projet vous assure une exécution fluide et efficace de tous vos projets créatifs et digitaux.",
            features: [
                "Coordination technique complète",
                "Planification stratégique",
                "Suivi et reporting détaillé",
                "Gestion des ressources",
                "Gestion des délais et budgets",
                "Assurance qualité"
            ],
            image: "assets/service-gestion.jpg"
        },
        formation: {
            title: "Conseil & Formation",
            subtitle: "Développez vos compétences",
            description: "Renforcez les compétences de votre équipe avec nos formations personnalisées et bénéficiez de conseils d'experts en communication.",
            features: [
                "Audit stratégique personnalisé",
                "Formations sur mesure",
                "Accompagnement individuel",
                "Veille technologique",
                "Ateliers pratiques",
                "Support continu"
            ],
            image: "assets/service-formation.jpg"
        }
    };

    // DOM Elements
    const tabButtons = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');
    const serviceLinks = document.querySelectorAll('.service-link');
    const modal = document.getElementById('serviceModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const closeModalBtn2 = document.getElementById('closeModalBtn');
    
    // Tab functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter services
            serviceCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                    // Trigger reflow for animation
                    void card.offsetWidth;
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.animation = 'fadeOut 0.3s ease forwards';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Service modal functionality
    function openModal(serviceId) {
        const service = servicesData[serviceId];
        if (!service) return;

        // Update modal content
        document.getElementById('modalServiceTitle').textContent = service.title;
        document.getElementById('modalServiceSubtitle').textContent = service.subtitle;
        document.getElementById('modalServiceDescription').textContent = service.description;
        
        // Update features
        const featuresContainer = document.querySelector('.modal-features');
        featuresContainer.innerHTML = '';
        
        service.features.forEach(feature => {
            const featureItem = document.createElement('div');
            featureItem.className = 'feature-item';
            featureItem.innerHTML = `
                <div class="feature-icon">
                    <i class="fas fa-check"></i>
                </div>
                <div class="feature-text">${feature}</div>
            `;
            featuresContainer.appendChild(featureItem);
        });

        // Update image (placeholder for now)
        // In a real implementation, you would set the actual image source
        // document.getElementById('modalServiceImage').src = service.image;
        
        // Show modal
        document.body.style.overflow = 'hidden';
        modal.classList.add('active');
        
        // Add animation class after a small delay to trigger the transition
        setTimeout(() => {
            document.querySelector('.modal-content').style.transform = 'translateY(0)';
        }, 10);
    }

    // Close modal function
    function closeModal() {
        document.querySelector('.modal-content').style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }, 300);
    }

    // Event listeners for service links
    serviceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const serviceId = link.dataset.service;
            openModal(serviceId);
        });
    });

    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with buttons
    closeModalBtn.addEventListener('click', closeModal);
    if (closeModalBtn2) {
        closeModalBtn2.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal();
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const navToggle = document.getElementById('navToggle');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });

    // Add animation classes on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .section-header');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('animated');
            }
        });
    };

    // Initial check on load
    window.addEventListener('load', animateOnScroll);
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
});
