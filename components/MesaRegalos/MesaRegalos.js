/**
 * ==========================================================================
 * COMPONENTE: MesaRegalos (MesaRegalos.js)
 * Carga e inicializa la sección de código QR para mesa de regalos.
 * ==========================================================================
 */

export const MesaRegalos = {
    /**
     * Inicializa el componente MesaRegalos
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/MesaRegalos/MesaRegalos.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;

            this.configurarIconos();
        } catch (error) {
            console.error('Error al cargar MesaRegalos:', error);
        }
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
