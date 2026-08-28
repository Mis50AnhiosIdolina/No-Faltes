/**
 * ==========================================================================
 * COMPONENTE: UbicacionMapa (UbicacionMapa.js)
 * Carga la sección de mapa y botones de geolocalización.
 * ==========================================================================
 */

export const UbicacionMapa = {
    /**
     * Inicializa el componente UbicacionMapa
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/UbicacionMapa/UbicacionMapa.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;
            this.configurarIconos();
        } catch (error) {
            console.error('Error al cargar UbicacionMapa:', error);
        }
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
