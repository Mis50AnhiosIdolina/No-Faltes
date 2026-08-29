/**
 * ==========================================================================
 * COMPONENTE: ConfirmacionAsistencia (ConfirmacionAsistencia.js)
 * Maneja el formulario de confirmación con envío doble a WhatsApp.
 * Número Principal: 70269809 | Notificación Organizador: 71147221
 * ==========================================================================
 */

import { ServicioInvitados } from '../../assets/js/ServicioInvitados.js';

export const ConfirmacionAsistencia = {
    // Números de teléfono de destino (con código de país Bolivia 591)
    numeroPrincipal: "59170269809",
    numeroOrganizador: "59171147221",

    nombreInvitado: "INVITADO DE HONOR",
    pasesAsignados: 1,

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
     * Pre-rellena el formulario con los datos estáticos del invitado y pases
     */
    async inicializarDatosInvitado() {
        const idInvitado = ServicioInvitados.obtenerIdInvitadoDesdeUrl();
        const datos = await ServicioInvitados.obtenerDatosInvitado(idInvitado);

        const elementoNombreTexto = document.getElementById('campoNombreInvitadoTexto');
        const elementoPasesCifra = document.getElementById('campoPasesValorTexto');
        const elementoPasesPlural = document.getElementById('campoPasesPluralTexto');

        if (datos) {
            this.nombreInvitado = datos.nombre || "INVITADO DE HONOR";
            this.pasesAsignados = datos.pases || 1;

            if (elementoNombreTexto) {
                elementoNombreTexto.textContent = this.nombreInvitado;
            }

            if (elementoPasesCifra) {
                elementoPasesCifra.textContent = `${this.pasesAsignados}`;
            }

            if (elementoPasesPlural) {
                elementoPasesPlural.textContent = this.pasesAsignados === 1 ? 'Pase Asignado' : 'Pases Asignados';
            }
        }

        // Ocultar el spinner local y mostrar el formulario de confirmación real
        const spinnerLocal = document.getElementById('rsvpLocalSpinner');
        const formulario = document.getElementById('formularioConfirmacion');
        if (spinnerLocal) spinnerLocal.classList.add('oculto');
        if (formulario) formulario.classList.remove('oculto');
    },

    /**
     * Configura el envío del formulario a ambos números de WhatsApp
     */
    configurarFormulario() {
        const formulario = document.getElementById('formularioConfirmacion');
        if (!formulario) return;

        formulario.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const radioAsistencia = document.querySelector('input[name="estadoAsistencia"]:checked')?.value || "SI";
            const mensajeOpcional = document.getElementById('campoMensajeFelicitacion')?.value || "";

            // 1. Mensaje para la festejada (70269809)
            let textoFestejada = "";
            if (radioAsistencia === "SI") {
                textoFestejada = `🤠 *CONFIRMACIÓN DE ASISTENCIA - MIS 50 AÑOS IDOLINA*\n\n` +
                    `✨ *Invitado:* ${this.nombreInvitado}\n` +
                    `✅ *Estado:* ¡Confirmo mi asistencia con mucho gusto!\n` +
                    `🎟️ *Pases Confirmados:* ${this.pasesAsignados} ${this.pasesAsignados === 1 ? 'persona' : 'personas'}\n`;
            } else {
                textoFestejada = `🌾 *MIS 50 AÑOS IDOLINA*\n\n` +
                    `✨ *Invitado:* ${this.nombreInvitado}\n` +
                    `❌ *Estado:* Lamentablemente no podré asistir esta vez, pero les mando un fuerte abrazo.\n`;
            }

            if (mensajeOpcional.trim().length > 0) {
                textoFestejada += `💌 *Mensaje para Idolina:* "${mensajeOpcional.trim()}"\n`;
            }
            textoFestejada += `\n🎂 ¡Muchas felicidades en tus 50 Años! 🎉`;

            // 2. Mensaje de notificación para el organizador (71147221)
            let textoOrganizador = `🔔 *NUEVA CONFIRMACIÓN REGISTRADA - 50 AÑOS IDOLINA*\n\n` +
                `👤 *Participante:* ${this.nombreInvitado}\n` +
                `🎟️ *Pases Asignados:* ${this.pasesAsignados}\n` +
                `📌 *Respuesta:* ${radioAsistencia === "SI" ? "✅ ASISTIRÁ" : "❌ NO ASISTIRÁ"}\n`;

            if (mensajeOpcional.trim().length > 0) {
                textoOrganizador += `💬 *Mensaje:* "${mensajeOpcional.trim()}"\n`;
            }
            textoOrganizador += `\n🤠 Notificación automática del sistema web.`;

            // Enlace de WhatsApp principal
            const urlWhatsAppPrincipal = `https://api.whatsapp.com/send?phone=${this.numeroPrincipal}&text=${encodeURIComponent(textoFestejada)}`;
            
            // Enlace de WhatsApp secundario para el organizador
            const urlWhatsAppOrganizador = `https://api.whatsapp.com/send?phone=${this.numeroOrganizador}&text=${encodeURIComponent(textoOrganizador)}`;

            // Abre el chat principal para la homenajeada
            window.open(urlWhatsAppPrincipal, '_blank');

            // Abre la notificación para el organizador (71147221)
            setTimeout(() => {
                window.open(urlWhatsAppOrganizador, '_blank');
            }, 600);
        });
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
