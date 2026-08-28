/**
 * ==========================================================================
 * COMPONENTE: ReproductorMusica (ReproductorMusica.js)
 * Controla la reproducción de música temática y animación del disco.
 * ==========================================================================
 */

export const ReproductorMusica = {
    audioElemento: null,
    botonToggle: null,
    discoElemento: null,
    iconoEstatico: null,
    iconoSonando: null,
    ondasElemento: null,
    estaReproduciendo: false,

    /**
     * Inicializa el reproductor en el contenedor especificado
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/ReproductorMusica/ReproductorMusica.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;

            this.audioElemento = document.getElementById('audioFiesta');
            this.botonToggle = document.getElementById('reproductorBotonToggle');
            this.discoElemento = this.botonToggle;
            this.iconoEstatico = document.getElementById('iconoMusicaEstatico');
            this.iconoSonando = document.getElementById('iconoMusicaSonando');
            this.ondasElemento = document.getElementById('ondasSonido');

            this.configurarEventos();
        } catch (error) {
            console.error('Error al cargar ReproductorMusica:', error);
        }
    },

    /**
     * Configura los eventos del reproductor
     */
    configurarEventos() {
        if (!this.botonToggle || !this.audioElemento) return;

        this.botonToggle.addEventListener('click', () => {
            this.alternarReproduccion();
        });

        // Intentar reproducción automática al primer clic del usuario en la pantalla si el navegador lo bloquea inicialmente
        const reproducirEnPrimerGesto = () => {
            if (!this.estaReproduciendo) {
                this.reproducir();
            }
            document.removeEventListener('click', reproducirEnPrimerGesto);
        };
        
        // Listener pasivo para el primer gesto
        document.addEventListener('click', reproducirEnPrimerGesto, { once: true });

        if (window.lucide) {
            window.lucide.createIcons();
        }
    },

    alternarReproduccion() {
        if (this.estaReproduciendo) {
            this.pausar();
        } else {
            this.reproducir();
        }
    },

    reproducir() {
        if (!this.audioElemento) return;
        this.audioElemento.play().then(() => {
            this.estaReproduciendo = true;
            this.discoElemento.classList.add('girando');
            this.iconoEstatico.classList.add('oculto');
            this.iconoSonando.classList.remove('oculto');
            this.ondasElemento.classList.add('activas');
        }).catch(err => {
            console.log('Reproducción en espera de interacción:', err);
        });
    },

    pausar() {
        if (!this.audioElemento) return;
        this.audioElemento.pause();
        this.estaReproduciendo = false;
        this.discoElemento.classList.remove('girando');
        this.iconoEstatico.classList.remove('oculto');
        this.iconoSonando.classList.add('oculto');
        this.ondasElemento.classList.remove('activas');
    }
};
