/**
 * ==========================================================================
 * COMPONENTE: PaseInvitado (PaseInvitado.js)
 * Carga e inyecta la información personalizada del boleto VIP de invitado.
 * ==========================================================================
 */

import { ServicioInvitados } from '../../assets/js/ServicioInvitados.js';

export const PaseInvitado = {
    datosInvitado: null,

    /**
     * Inicializa el componente PaseInvitado
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/PaseInvitado/PaseInvitado.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;

            // Obtener el ID de la URL
            const idInvitado = ServicioInvitados.obtenerIdInvitadoDesdeUrl();
            this.datosInvitado = await ServicioInvitados.obtenerDatosInvitado(idInvitado);

            this.actualizarVistaBoleto();
            this.configurarIconos();
        } catch (error) {
            console.error('Error al cargar PaseInvitado:', error);
        }
    },

    /**
     * Rellena la tarjeta del boleto con los datos del invitado
     */
    actualizarVistaBoleto() {
        if (!this.datosInvitado) return;

        const elementoNombre = document.getElementById('paseNombreInvitado');
        const elementoPases = document.getElementById('paseNumeroPases');
        const elementoMesa = document.getElementById('paseMesaAsignada');
        const elementoMensaje = document.getElementById('paseMensajePersonalizado');
        const elementoIdVisual = document.getElementById('paseIdVisual');

        if (elementoNombre) elementoNombre.textContent = this.datosInvitado.nombre;
        if (elementoPases) elementoPases.textContent = `${this.datosInvitado.pases}`;
        if (elementoMesa) elementoMesa.textContent = this.datosInvitado.mesa || 'Mesa Reservada';
        if (elementoMensaje && this.datosInvitado.mensajePersonalizado) {
            elementoMensaje.textContent = `"${this.datosInvitado.mensajePersonalizado}"`;
        }
        if (elementoIdVisual && this.datosInvitado.id) {
            const sufijoId = this.datosInvitado.id.length > 8 ? this.datosInvitado.id.substring(0, 8).toUpperCase() : this.datosInvitado.id.toUpperCase();
            elementoIdVisual.textContent = `ID: #${sufijoId}`;
        }
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
