/**
 * ==========================================================================
 * COMPONENTE: CodigoVestimenta (CodigoVestimenta.js)
 * Carga el código de vestimenta e inicializa los iconos.
 * ==========================================================================
 */

export const CodigoVestimenta = {
    /**
     * Inicializa el componente CodigoVestimenta
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/CodigoVestimenta/CodigoVestimenta.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;
            this.configurarIconos();
        } catch (error) {
            console.error('Error al cargar CodigoVestimenta:', error);
        }
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
