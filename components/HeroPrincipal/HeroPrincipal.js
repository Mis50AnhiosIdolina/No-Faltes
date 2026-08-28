/**
 * ==========================================================================
 * COMPONENTE: HeroPrincipal (HeroPrincipal.js)
 * Renderiza el héroe principal y enlaza la navegación suave.
 * ==========================================================================
 */

export const HeroPrincipal = {
    /**
     * Inicializa el componente HeroPrincipal en el contenedor especificado
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/HeroPrincipal/HeroPrincipal.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;
            this.configurarEventos();
        } catch (error) {
            console.error('Error al cargar HeroPrincipal:', error);
        }
    },

    /**
     * Configura listeners e interacciones
     */
    configurarEventos() {
        // Inicializar iconos de Lucide en este bloque si están disponibles
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
