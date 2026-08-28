/**
 * ==========================================================================
 * APLICACIÓN PRINCIPAL (AplicacionPrincipal.js)
 * Orquestador modular del sitio web "Mis 50 Años Idolina".
 * Carga e inicializa cada componente de forma limpia y desacoplada.
 * ==========================================================================
 */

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
     * Inicializa la aplicación completa
     */
    async iniciar() {
        console.log('🤠 Iniciando Invitación Web: Mis 50 Años Idolina...');
        
        for (const item of this.listaComponentes) {
            const contenedor = document.querySelector(item.selector);
            if (contenedor && item.modulo && typeof item.modulo.iniciar === 'function') {
                try {
                    await item.modulo.iniciar(contenedor);
                } catch (error) {
                    console.error(`Error al inicializar componente ${item.nombre}:`, error);
                }
            } else {
                console.warn(`Contenedor o módulo no encontrado para: ${item.nombre}`);
            }
        }

        // Renderizar iconos globales Lucide una vez montados todos los componentes
        if (window.lucide) {
            window.lucide.createIcons();
        }

        console.log('✅ Todos los componentes cargados exitosamente.');
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const aplicacion = new Aplicacion();
    aplicacion.iniciar();
});
