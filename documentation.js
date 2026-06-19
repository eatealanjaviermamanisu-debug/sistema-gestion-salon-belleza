/**
 * BeautySystem - Documentation Tabs
 * Manejo de pestañas de documentación
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ==============================
    // 1. DOCUMENTATION TABS
    // ==============================
    const tabsContainer = document.getElementById('docsTabs');
    
    if (tabsContainer) {
        const tabButtons = tabsContainer.querySelectorAll('.docs-tabs__btn');
        const tabPanels = tabsContainer.querySelectorAll('.docs-tabs__panel');

        // Función para activar un tab
        function activateTab(tabId) {
            // Desactivar todos los botones
            tabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });

            // Desactivar todos los paneles
            tabPanels.forEach(function(panel) {
                panel.classList.remove('active');
            });

            // Activar el botón correspondiente
            const activeButton = tabsContainer.querySelector(`.docs-tabs__btn[data-tab="${tabId}"]`);
            if (activeButton) {
                activeButton.classList.add('active');
            }

            // Activar el panel correspondiente
            const activePanel = document.getElementById(tabId);
            if (activePanel) {
                activePanel.classList.add('active');
            }

            // Guardar en localStorage
            try {
                localStorage.setItem('beautySystemActiveTab', tabId);
            } catch (e) {
                // Ignorar si localStorage no está disponible
            }
        }

        // Event listeners para cada botón
        tabButtons.forEach(function(button) {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                if (tabId) {
                    activateTab(tabId);
                }
            });
        });

        // Restaurar tab activo desde localStorage
        try {
            const savedTab = localStorage.getItem('beautySystemActiveTab');
            if (savedTab && document.getElementById(savedTab)) {
                activateTab(savedTab);
            }
        } catch (e) {
            // Ignorar
        }

        // ==============================
        // 2. NAVEGACIÓN DESDE FOOTER
        // ==============================
        document.querySelectorAll('.footer__links a[data-tab]').forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const tabId = this.getAttribute('data-tab');
                if (tabId) {
                    // Navegar a la sección de documentación
                    const docsSection = document.getElementById('docs');
                    if (docsSection) {
                        const headerOffset = 80;
                        const elementPosition = docsSection.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                    
                    // Activar el tab después de un breve retraso
                    setTimeout(function() {
                        activateTab(tabId);
                    }, 500);
                }
            });
        });
    }

    // ==============================
    // 3. KEYBOARD NAVIGATION (Tabs)
    // ==============================
    document.addEventListener('keydown', function(e) {
        const tabsContainer = document.getElementById('docsTabs');
        if (!tabsContainer || !tabsContainer.contains(document.activeElement)) return;

        const buttons = tabsContainer.querySelectorAll('.docs-tabs__btn');
        const activeButton = tabsContainer.querySelector('.docs-tabs__btn.active');
        if (!activeButton) return;

        let index = Array.from(buttons).indexOf(activeButton);
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            index = (index + 1) % buttons.length;
            buttons[index].click();
            buttons[index].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            index = (index - 1 + buttons.length) % buttons.length;
            buttons[index].click();
            buttons[index].focus();
        }
    });

    console.log('📚 Documentación - Tabs inicializadas');
});
/**
 * BeautySystem - Documentation Tabs with External HTML Loading
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    const tabsContainer = document.getElementById('docsTabs');
    
    if (tabsContainer) {
        const tabButtons = tabsContainer.querySelectorAll('.docs-tabs__btn');
        const tabPanels = tabsContainer.querySelectorAll('.docs-tabs__panel');

        // Función para cargar contenido desde un archivo externo
        function loadContent(panelId, url) {
            const container = document.getElementById(panelId + '-content');
            if (!container) return;
            
            // Si ya tiene contenido cargado, no recargar
            if (container.dataset.loaded === 'true') return;
            
            // Mostrar loading
            container.innerHTML = `
                <div class="loading-docs">
                    <i class="fas fa-spinner fa-spin"></i>
                    <span>Cargando documentación...</span>
                </div>
            `;
            
            // Cargar contenido usando fetch
            fetch(url)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Error al cargar la documentación');
                    }
                    return response.text();
                })
                .then(html => {
                    // Extraer solo el contenido principal (sin header, footer, etc.)
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(html, 'text/html');
                    const content = doc.querySelector('.docs-page__content');
                    
                    if (content) {
                        container.innerHTML = content.innerHTML;
                        container.dataset.loaded = 'true';
                    } else {
                        container.innerHTML = `
                            <div class="docs-error">
                                <i class="fas fa-exclamation-triangle"></i>
                                <p>No se pudo cargar el contenido. Verifica que el archivo exista.</p>
                            </div>
                        `;
                    }
                    
                    // Actualizar enlaces internos para que funcionen con hash
                    container.querySelectorAll('a[href^="#"]').forEach(link => {
                        link.addEventListener('click', function(e) {
                            const targetId = this.getAttribute('href');
                            if (targetId && targetId !== '#') {
                                e.preventDefault();
                                const target = container.querySelector(targetId);
                                if (target) {
                                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                            }
                        });
                    });
                })
                .catch(error => {
                    console.error('Error:', error);
                    container.innerHTML = `
                        <div class="docs-error">
                            <i class="fas fa-exclamation-triangle"></i>
                            <p>Error al cargar la documentación: ${error.message}</p>
                        </div>
                    `;
                });
        }

        // Función para activar un tab
        function activateTab(tabId) {
            // Desactivar todos los botones
            tabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });

            // Desactivar todos los paneles
            tabPanels.forEach(function(panel) {
                panel.classList.remove('active');
            });

            // Activar el botón correspondiente
            const activeButton = tabsContainer.querySelector(`.docs-tabs__btn[data-tab="${tabId}"]`);
            if (activeButton) {
                activeButton.classList.add('active');
                const url = activeButton.getAttribute('data-url');
                if (url) {
                    loadContent(tabId, url);
                }
            }

            // Activar el panel correspondiente
            const activePanel = document.getElementById(tabId);
            if (activePanel) {
                activePanel.classList.add('active');
            }

            // Guardar en localStorage
            try {
                localStorage.setItem('beautySystemActiveTab', tabId);
            } catch (e) {
                // Ignorar si localStorage no está disponible
            }
        }

        // Event listeners para cada botón
        tabButtons.forEach(function(button) {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                if (tabId) {
                    activateTab(tabId);
                }
            });
        });

        // Cargar el tab activo por defecto
        try {
            const savedTab = localStorage.getItem('beautySystemActiveTab');
            if (savedTab && document.getElementById(savedTab)) {
                activateTab(savedTab);
            } else {
                // Cargar el primer tab por defecto
                const firstTab = tabButtons[0];
                if (firstTab) {
                    const tabId = firstTab.getAttribute('data-tab');
                    if (tabId) {
                        // Marcar como activo y cargar
                        firstTab.classList.add('active');
                        const url = firstTab.getAttribute('data-url');
                        if (url) {
                            loadContent(tabId, url);
                        }
                        const firstPanel = document.getElementById(tabId);
                        if (firstPanel) {
                            firstPanel.classList.add('active');
                        }
                    }
                }
            }
        } catch (e) {
            // Ignorar
        }
    }

    console.log('📚 Documentación - Tabs con carga externa inicializadas');
});