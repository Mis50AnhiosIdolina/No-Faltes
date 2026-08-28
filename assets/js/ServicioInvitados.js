/**
 * ==========================================================================
 * SERVICIO DE INVITADOS (ServicioInvitados.js)
 * Consulta en tiempo real los datos del invitado en Firestore según el parámetro '?q='.
 * ==========================================================================
 */

import { baseDatosFirestore, doc, getDoc } from './ConfiguracionFirebase.js';

export const ServicioInvitados = {
    /**
     * Obtiene el identificador del invitado desde los parámetros de la URL (?q=...)
     * @returns {string|null}
     */
    obtenerIdInvitadoDesdeUrl() {
        const parametrosUrl = new URLSearchParams(window.location.search);
        return parametrosUrl.get('q');
    },

    /**
     * Consulta los datos del invitado en la colección "invitados" de Firestore
     * @param {string} idInvitado
     * @returns {Promise<Object>}
     */
    async obtenerDatosInvitado(idInvitado) {
        // Invitado por defecto cuando no se pasa ningún ID en la URL
        const invitadoPorDefecto = {
            id: 'general',
            nombre: "FAMILIA & AMIGOS DE IDOLINA",
            pases: 2,
            mesa: "Mesa Reservada",
            mensajePersonalizado: "¡Te esperamos con tu mejor porte vaquero, botas y sombrero para celebrar juntos este medio siglo de vida!"
        };

        if (!idInvitado) {
            return invitadoPorDefecto;
        }

        try {
            // Referencia al documento en la colección 'invitados'
            const referenciaDocumento = doc(baseDatosFirestore, "invitados", idInvitado.trim());
            const instantaneaDocumento = await getDoc(referenciaDocumento);

            if (instantaneaDocumento.exists()) {
                const datos = instantaneaDocumento.data();
                
                // Normalización de datos obtenidos de Firestore
                return {
                    id: idInvitado,
                    nombre: datos.nombre ? datos.nombre.toUpperCase() : "INVITADO DE HONOR",
                    pases: datos.pases !== undefined ? Number(datos.pases) : 2,
                    mesa: datos.mesa || "Mesa Reservada",
                    mensajePersonalizado: datos.mensaje || invitadoPorDefecto.mensajePersonalizado
                };
            } else {
                console.warn(`No se encontró ningún documento con el ID '${idInvitado}' en la colección 'invitados'.`);
            }
        } catch (error) {
            console.error("Error al consultar invitado en Firestore:", error);
        }

        // Si el ID no existe en la base de datos o hay un error de conexión
        return {
            id: idInvitado,
            nombre: "INVITADO DE HONOR",
            pases: 2,
            mesa: "Mesa Reservada",
            mensajePersonalizado: invitadoPorDefecto.mensajePersonalizado
        };
    }
};
