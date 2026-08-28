/**
 * ==========================================================================
 * COMPONENTE: ConfirmacionAsistencia (ConfirmacionAsistencia.js)
 * Maneja el formulario de confirmación y generación de mensaje para WhatsApp.
 * ==========================================================================
 */

import { ServicioInvitados } from '../../assets/js/ServicioInvitados.js';

export const ConfirmacionAsistencia = {
    // Número de teléfono de los organizadores / anfitriona (configurable)
    numeroTelefonoWhatsApp: "59170269809", // Puede ser actualizado por el usuario

    /**
     * Inicializa el componente ConfirmacionAsistencia
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/ConfirmacionAsistencia/ConfirmacionAsistencia.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;

            this.inicializarDatosInvitado();
            this.configurarFormulario();
            this.configurarIconos();
        } catch (error) {
            console.error('Error al cargar ConfirmacionAsistencia:', error);
        }
    },

    /**
     * Pre-rellena el formulario con los datos del invitado
     */
    async inicializarDatosInvitado() {
        const idInvitado = ServicioInvitados.obtenerIdInvitadoDesdeUrl();
        const datos = await ServicioInvitados.obtenerDatosInvitado(idInvitado);

        const campoNombre = document.getElementById('campoNombreInvitado');
        const campoPases = document.getElementById('campoPasesConfirmados');

        if (campoNombre && datos && datos.nombre && datos.nombre !== "INVITADO DE HONOR" && datos.nombre !== "FAMILIA & AMIGOS DE IDOLINA") {
            campoNombre.value = datos.nombre;
        }

        if (campoPases && datos && datos.pases) {
            campoPases.value = String(Math.min(datos.pases, 5));
        }
    },

    /**
     * Configura el envío del formulario a WhatsApp
     */
    configurarFormulario() {
        const formulario = document.getElementById('formularioConfirmacion');
        if (!formulario) return;

        formulario.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const nombre = document.getElementById('campoNombreInvitado')?.value || "Invitado";
            const cantidad = document.getElementById('campoPasesConfirmados')?.value || "1";
            const radioAsistencia = document.querySelector('input[name="estadoAsistencia"]:checked')?.value || "SI";
            const mensajeOpcional = document.getElementById('campoMensajeFelicitacion')?.value || "";

            let textoWhatsApp = "";

            if (radioAsistencia === "SI") {
                textoWhatsApp = `🤠 *CONFIRMACIÓN DE ASISTENCIA - MIS 50 AÑOS IDOLINA*\n\n` +
                    `✨ *Invitado:* ${nombre}\n` +
                    `✅ *Estado:* ¡Confirmo mi asistencia con mucho gusto!\n` +
                    `👥 *Personas que asistirán:* ${cantidad}\n`;
            } else {
                textoWhatsApp = `🌾 *MIS 50 AÑOS IDOLINA*\n\n` +
                    `✨ *Invitado:* ${nombre}\n` +
                    `❌ *Estado:* Lamentablemente no podré asistir esta vez, pero les mando un fuerte abrazo.\n`;
            }

            if (mensajeOpcional.trim().length > 0) {
                textoWhatsApp += `💌 *Mensaje para Idolina:* "${mensajeOpcional.trim()}"\n`;
            }

            textoWhatsApp += `\n🎂 ¡Muchas felicidades en tus 50 Años! 🎉`;

            const urlWhatsApp = `https://api.whatsapp.com/send?phone=${this.numeroTelefonoWhatsApp}&text=${encodeURIComponent(textoWhatsApp)}`;
            window.open(urlWhatsApp, '_blank');
        });
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
