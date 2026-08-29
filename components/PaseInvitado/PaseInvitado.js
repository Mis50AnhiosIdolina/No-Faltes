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

            this.configurarIconos();

            // Obtener el ID de la URL y consultar en segundo plano sin bloquear
            const idInvitado = ServicioInvitados.obtenerIdInvitadoDesdeUrl();
            ServicioInvitados.obtenerDatosInvitado(idInvitado).then(datos => {
                this.datosInvitado = datos;
                this.actualizarVistaBoleto();
            });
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
        const elementoMensaje = document.getElementById('paseMensajePersonalizado');

        if (elementoNombre) elementoNombre.textContent = this.datosInvitado.nombre;
        if (elementoPases) elementoPases.textContent = `${this.datosInvitado.pases}`;
        if (elementoMensaje && this.datosInvitado.mensajePersonalizado) {
            elementoMensaje.textContent = `“${this.datosInvitado.mensajePersonalizado}”`;
        }

        // Ocultar spinner local y mostrar datos reales del boleto
        const spinnerLocal = document.getElementById('paseLocalSpinner');
        const datosReales = document.getElementById('paseDatosReales');
        if (spinnerLocal) spinnerLocal.classList.add('oculto');
        if (datosReales) datosReales.classList.remove('oculto');
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
