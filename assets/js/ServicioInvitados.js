/**
 * ==========================================================================
 * SERVICIO DE INVITADOS (ServicioInvitados.js)
 * Maneja la lectura de parámetros URL (?q=...), búsqueda de invitados y pases.
 * ==========================================================================
 */

export const ServicioInvitados = {
    // Base de datos de respaldo / invitados de prueba
    invitadosEjemplo: {
        "OLosgPYv52Exv892xflj": {
            nombre: "Familia Cuellar Arias",
            pases: 4,
            mesa: "Mesa VIP El Rodeo",
            mensajePersonalizado: "¡Será un honor compartir este momento inolvidable con ustedes!"
        },
        "invitado-especial": {
            nombre: "Familia Guasde",
            pases: 3,
            mesa: "Mesa Principal",
            mensajePersonalizado: "¡Los esperamos con sus mejores botas y sombreros!"
        },
        "amigos": {
            nombre: "Amigos de Idolina",
            pases: 2,
            mesa: "Mesa Vaquera",
            mensajePersonalizado: "¡Acompáñanos a brindar por los 50 años!"
        }
    },

    /**
     * Obtiene el identificador del invitado desde la URL
     * @returns {string|null}
     */
    obtenerIdInvitadoDesdeUrl() {
        const parametrosUrl = new URLSearchParams(window.location.search);
        return parametrosUrl.get('q');
    },

    /**
     * Consulta los datos del invitado por su ID
     * @param {string} idInvitado
     * @returns {Promise<Object>}
     */
    async obtenerDatosInvitado(idInvitado) {
        // Invitado por defecto estático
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

        // Si Firebase está configurado en window.db
        if (window.db && typeof window.db.collection === 'function') {
            try {
                const referenciaDoc = window.db.collection("invitados").doc(idInvitado);
                const documento = await referenciaDoc.get();
                if (documento.exists) {
                    const datos = documento.data();
                    return {
                        id: idInvitado,
                        nombre: datos.nombre ? datos.nombre.toUpperCase() : "INVITADO ESPECIAL",
                        pases: datos.pases || 1,
                        mesa: datos.mesa || "Mesa Especial",
                        mensajePersonalizado: datos.mensaje || invitadoPorDefecto.mensajePersonalizado
                    };
                }
            } catch (error) {
                console.warn("No se pudo conectar a Firebase, usando datos locales:", error);
            }
        }

        // Búsqueda en base local de ejemplo
        if (this.invitadosEjemplo[idInvitado]) {
            return {
                id: idInvitado,
                ...this.invitadosEjemplo[idInvitado]
            };
        }

        // Si se pasó un ID cualquiera pero no está en la lista de ejemplo
        return {
            id: idInvitado,
            nombre: "INVITADO ESPECIAL",
            pases: 2,
            mesa: "Mesa Asignada",
            mensajePersonalizado: "¡Ven a celebrar junto a nosotros este gran día campirano!"
        };
    }
};
