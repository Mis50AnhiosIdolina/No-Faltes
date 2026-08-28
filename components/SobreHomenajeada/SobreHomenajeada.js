/**
 * ==========================================================================
 * COMPONENTE: SobreHomenajeada (SobreHomenajeada.js)
 * Carga el mensaje conmemorativo de los 50 años de Idolina.
 * ==========================================================================
 */

export const SobreHomenajeada = {
    /**
     * Inicializa el componente SobreHomenajeada
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/SobreHomenajeada/SobreHomenajeada.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;
            this.configurarIconos();
        } catch (error) {
            console.error('Error al cargar SobreHomenajeada:', error);
        }
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
