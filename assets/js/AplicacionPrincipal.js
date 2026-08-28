/**
 * ==========================================================================
 * APLICACIÓN PRINCIPAL (AplicacionPrincipal.js)
 * Orquestador modular del sitio web "Mis 50 Años Idolina".
 * Valida el GUID de Firestore y gestiona el spinner de carga vaquero.
 * ==========================================================================
 */

import { ServicioInvitados } from './ServicioInvitados.js';
import { HeroPrincipal } from '../../components/HeroPrincipal/HeroPrincipal.js';
import { ReproductorMusica } from '../../components/ReproductorMusica/ReproductorMusica.js';
import { PaseInvitado } from '../../components/PaseInvitado/PaseInvitado.js';
import { ContadorRegresivo } from '../../components/ContadorRegresivo/ContadorRegresivo.js';
import { SobreHomenajeada } from '../../components/SobreHomenajeada/SobreHomenajeada.js';
import { CodigoVestimenta } from '../../components/CodigoVestimenta/CodigoVestimenta.js';
import { UbicacionMapa } from '../../components/UbicacionMapa/UbicacionMapa.js';
import { MesaRegalos } from '../../components/MesaRegalos/MesaRegalos.js';
import { ConfirmacionAsistencia } from '../../components/ConfirmacionAsistencia/ConfirmacionAsistencia.js';

class Aplicacion {
    constructor() {
        this.listaComponentes = [
            { nombre: 'HeroPrincipal', modulo: HeroPrincipal, selector: '#contenedorHero' },
            { nombre: 'ReproductorMusica', modulo: ReproductorMusica, selector: '#contenedorReproductor' },
            { nombre: 'PaseInvitado', modulo: PaseInvitado, selector: '#contenedorPase' },
            { nombre: 'ContadorRegresivo', modulo: ContadorRegresivo, selector: '#contenedorContador' },
            { nombre: 'SobreHomenajeada', modulo: SobreHomenajeada, selector: '#contenedorSobreHomenajeada' },
            { nombre: 'CodigoVestimenta', modulo: CodigoVestimenta, selector: '#contenedorCodigoVestimenta' },
            { nombre: 'UbicacionMapa', modulo: UbicacionMapa, selector: '#contenedorUbicacion' },
            { nombre: 'MesaRegalos', modulo: MesaRegalos, selector: '#contenedorMesaRegalos' },
            { nombre: 'ConfirmacionAsistencia', modulo: ConfirmacionAsistencia, selector: '#contenedorConfirmacion' }
        ];
    }

    /**
     * Inicializa la aplicación completa con validación de GUID y spinner
     */
    async iniciar() {
        console.log('🤠 Verificando enlace de invitación en Firestore...');

        // Renderizar iconos iniciales (para el spinner)
        if (window.lucide) {
            window.lucide.createIcons();
        }

        const idInvitado = ServicioInvitados.obtenerIdInvitadoDesdeUrl();
        const datosInvitado = await ServicioInvitados.obtenerDatosInvitado(idInvitado);

        // Si NO viene el GUID en la URL o NO existe en Firestore:
        if (!datosInvitado) {
            this.ocultarPantallaCarga();
            this.mostrarPantallaErrorVaquera();
            return;
        }

        console.log(`✅ Invitado verificado: ${datosInvitado.nombre} (${datosInvitado.pases} pases)`);

        // Si el GUID es válido, montar todos los componentes normalmente
        for (const item of this.listaComponentes) {
            const contenedor = document.querySelector(item.selector);
            if (contenedor && item.modulo && typeof item.modulo.iniciar === 'function') {
                try {
                    await item.modulo.iniciar(contenedor);
                } catch (error) {
                    console.error(`Error al inicializar componente ${item.nombre}:`, error);
                }
            }
        }

        // Renderizar iconos globales Lucide
        if (window.lucide) {
            window.lucide.createIcons();
        }

        // Ocultar pantalla de carga suavemente
        this.ocultarPantallaCarga();
        console.log('✅ Todos los componentes cargados exitosamente.');
    }

    /**
     * Oculta el spinner de carga con transición suave
     */
    ocultarPantallaCarga() {
        const elementoCarga = document.getElementById('pantallaCarga');
        if (elementoCarga) {
            elementoCarga.classList.add('oculto');
            setTimeout(() => {
                elementoCarga.remove();
            }, 600);
        }
    }

    /**
     * Muestra la pantalla de error vaquero cuando no hay GUID válido
     */
    mostrarPantallaErrorVaquera() {
        document.body.innerHTML = `
            <div class="pantalla-error-vaquera">
                <div class="tarjeta-error-vaquera">
                    <div class="icono-alerta-vaquero">
                        <i data-lucide="shield-alert"></i>
                    </div>
                    <h1 class="titulo-error-vaquero">¡ALTO AHÍ, VAQUERO!</h1>
                    <p class="subtitulo-error-vaquero">Tenemos un lazo desatado en tu invitación...</p>
                    
                    <p class="mensaje-error-vaquero">
                        Lo sentimos, para ver tu pase exclusivo necesitas ingresar mediante el enlace personalizado oficial que te enviaron los anfitriones.
                    </p>

                    <div class="divisor-vaquero" style="max-width: 200px; margin: 1.5rem auto;">
                        <div class="linea"></div>
                        <div class="icono">★</div>
                        <div class="linea"></div>
                    </div>

                    <div class="error-acciones">
                        <a href="https://api.whatsapp.com/send?phone=59170269809&text=${encodeURIComponent('Hola, intenté ingresar a la invitación de los 50 Años de Idolina pero no tengo mi enlace personalizado. ¿Podrían facilitármelo por favor? 🤠')}" target="_blank" class="boton-vaquero-dorado">
                            <i data-lucide="message-circle"></i>
                            <span>Solicitar Mi Enlace por WhatsApp</span>
                        </a>
                    </div>
                </div>
            </div>
        `;

        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const aplicacion = new Aplicacion();
    aplicacion.iniciar();
});
