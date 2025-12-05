  // Gestion du thème clair/sombre
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        
        // Vérifier le thème sauvegardé ou la préférence système
        const savedTheme = localStorage.getItem('theme') || 'light';
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Appliquer le thème initial
        if (savedTheme === 'dark' || (savedTheme === 'system' && prefersDark)) {
            enableDarkTheme();
        } else {
            enableLightTheme();
        }
        
        // Basculer le thème au clic
        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('dark')) {
                enableLightTheme();
            } else {
                enableDarkTheme();
            }
        });
        
        function enableDarkTheme() {
            body.classList.add('dark');
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
        
        function enableLightTheme() {
            body.classList.remove('dark');
            body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
        
        // Animation des boutons "Ajouter au panier"
        document.querySelectorAll('.product-button').forEach(button => {
            button.addEventListener('click', function() {
                // Animation de clic
                this.style.transform = 'scale(0.95)';
                
                // Changer temporairement le texte du bouton
                const originalText = this.textContent;
                this.textContent = 'Ajouté !';
                this.style.backgroundColor = 'var(--accent-color)';
                
                // Restaurer l'état initial après 1.5 secondes
                setTimeout(() => {
                    this.style.transform = '';
                    this.textContent = originalText;
                    this.style.backgroundColor = '';
                }, 1500);
                
                // Animation de confirmation
                const card = this.closest('.product-card');
                card.style.boxShadow = '0 0 0 3px var(--accent-color)';
                setTimeout(() => {
                    card.style.boxShadow = '';
                }, 500);
            });
        });
        
        // Animation supplémentaire au survol des cartes
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                const badge = this.querySelector('.product-badge');
                if (badge) {
                    badge.style.transform = 'rotate(5deg) scale(1.1)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                const badge = this.querySelector('.product-badge');
                if (badge) {
                    badge.style.transform = '';
                }
            });
        });