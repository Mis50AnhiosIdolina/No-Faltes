/**
 * ==========================================================================
 * SERVICIO DE INVITADOS (ServicioInvitados.js)
 * Valida el GUID en Firestore y extrae únicamente 'Nombre' y 'Pases'.
 * Soporta colecciones con o sin espacio final ("invitados" / "invitados ").
 * ==========================================================================
 */

import { baseDatosFirestore, doc, getDoc, getDocs, collection } from './ConfiguracionFirebase.js';

export const ServicioInvitados = {
    // Mensaje fijo para todos los pases
    mensajeEstatico: "¡Te esperamos con tu mejor porte vaquero, botas y sombrero para celebrar juntos este medio siglo de vida!",

    // Nombres posibles de la colección (incluyendo si se guardó con espacio al final)
    nombresColeccion: ["invitados", "invitados ", "Invitados"],

    // Promesa de la consulta para evitar llamadas múltiples redundantes
    promesaDatos: null,

    /**
     * Obtiene el identificador del invitado desde los parámetros de la URL (?q=...)
     * @returns {string|null}
     */
    obtenerIdInvitadoDesdeUrl() {
        const parametrosUrl = new URLSearchParams(window.location.search);
        const parametroQ = parametrosUrl.get('q');
        return parametroQ ? decodeURIComponent(parametroQ).trim() : null;
    },

    /**
     * Consulta y valida el documento del invitado en Firestore
     * @param {string|null} idInvitado
     * @returns {Promise<Object|null>} Retorna los datos si existe, o null si es inválido
     */
    async obtenerDatosInvitado(idInvitado) {
        if (!idInvitado) {
            return null;
        }

        const idLimpio = idInvitado.trim();

        if (this.promesaDatos) {
            return this.promesaDatos;
        }

        this.promesaDatos = (async () => {
            try {
                console.log(`🔍 Consultando Firestore para ID: "${idLimpio}"...`);

                // Probar en las posibles variantes del nombre de la colección
                for (const nombreColeccion of this.nombresColeccion) {
                    // 1. Intento directo por ID
                    const referenciaDocumento = doc(baseDatosFirestore, nombreColeccion, idLimpio);
                    const instantaneaDocumento = await getDoc(referenciaDocumento);

                    if (instantaneaDocumento.exists()) {
                        const datos = instantaneaDocumento.data();
                        console.log(`✅ ¡Encontrado con éxito en colección '${nombreColeccion}'!`, datos);

                        const nombreInvitado = datos.Nombre || datos.nombre || "INVITADO ESPECIAL";
                        const numeroPases = datos.Pases !== undefined 
                            ? Number(datos.Pases) 
                            : (datos.pases !== undefined ? Number(datos.pases) : 1);

                        return {
                            id: idLimpio,
                            nombre: String(nombreInvitado).toUpperCase(),
                            pases: numeroPases,
                            mensajePersonalizado: this.mensajeEstatico,
                            valido: true
                        };
                    }

                    // 2. Intento escaneando la colección
                    const coleccionRef = collection(baseDatosFirestore, nombreColeccion);
                    const instantaneaColeccion = await getDocs(coleccionRef);

                    if (instantaneaColeccion.size > 0) {
                        console.log(`📋 Colección '${nombreColeccion}' tiene ${instantaneaColeccion.size} documentos.`);

                        for (const documentoSnapshot of instantaneaColeccion.docs) {
                            const docId = documentoSnapshot.id.trim();
                            const datos = documentoSnapshot.data();

                            if (docId.toLowerCase() === idLimpio.toLowerCase() || docId === idLimpio) {
                                console.log(`✅ Coincidencia encontrada con ID="${docId}":`, datos);

                                const nombreInvitado = datos.Nombre || datos.nombre || "INVITADO ESPECIAL";
                                const numeroPases = datos.Pases !== undefined 
                                    ? Number(datos.Pases) 
                                    : (datos.pases !== undefined ? Number(datos.pases) : 1);

                                return {
                                    id: docId,
                                    nombre: String(nombreInvitado).toUpperCase(),
                                    pases: numeroPases,
                                    mensajePersonalizado: this.mensajeEstatico,
                                    valido: true
                                };
                            }
                        }
                    }
                }

                console.warn(`❌ El ID '${idLimpio}' no coincide con ningún documento en Firestore.`);
                return null;
            } catch (error) {
                console.error("🚨 Error al consultar Firestore:", error);
                return null;
            }
        })();

        return this.promesaDatos;
    }
};
