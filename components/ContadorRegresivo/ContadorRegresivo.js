/**
 * ==========================================================================
 * COMPONENTE: ContadorRegresivo (ContadorRegresivo.js)
 * Maneja la cuenta regresiva y animación de partículas doradas en vivo.
 * ==========================================================================
 */

export const ContadorRegresivo = {
    // Fecha del evento: Sábado, 3 de Octubre de 2026 a las 18:00 horas
    fechaEvento: new Date("Oct 3, 2026 18:00:00").getTime(),
    intervaloId: null,
    ultimoSegundo: -1,

    /**
     * Inicializa el componente ContadorRegresivo
     * @param {HTMLElement} contenedor
     */
    async iniciar(contenedor) {
        try {
            const respuesta = await fetch('./components/ContadorRegresivo/ContadorRegresivo.html');
            const plantillaHtml = await respuesta.text();
            contenedor.innerHTML = plantillaHtml;

            this.iniciarCuentaRegresiva();
            this.configurarIconos();
        } catch (error) {
            console.error('Error al cargar ContadorRegresivo:', error);
        }
    },

    /**
     * Inicia el bucle de actualización del contador
     */
    iniciarCuentaRegresiva() {
        const elementoDias = document.getElementById("contadorDias");
        const elementoHoras = document.getElementById("contadorHoras");
        const elementoMinutos = document.getElementById("contadorMinutos");
        const elementoSegundos = document.getElementById("contadorSegundos");

        const actualizarReloj = () => {
            const ahora = new Date().getTime();
            const distancia = this.fechaEvento - ahora;

            if (distancia < 0) {
                if (elementoDias) elementoDias.textContent = "00";
                if (elementoHoras) elementoHoras.textContent = "00";
                if (elementoMinutos) elementoMinutos.textContent = "00";
                if (elementoSegundos) elementoSegundos.textContent = "00";
                clearInterval(this.intervaloId);
                return;
            }

            const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

            if (elementoDias) elementoDias.textContent = String(dias).padStart(2, '0');
            if (elementoHoras) elementoHoras.textContent = String(horas).padStart(2, '0');
            if (elementoMinutos) elementoMinutos.textContent = String(minutos).padStart(2, '0');
            if (elementoSegundos) elementoSegundos.textContent = String(segundos).padStart(2, '0');

            // Generar partícula dorada con cada cambio de segundo
            if (segundos !== this.ultimoSegundo && elementoSegundos) {
                this.ultimoSegundo = segundos;
                this.generarParticulaEstrella(elementoSegundos);
            }
        };

        actualizarReloj();
        this.intervaloId = setInterval(actualizarReloj, 1000);
    },

    /**
     * Genera una partícula de destello/estrella dorada flotante
     * @param {HTMLElement} elementoReferencia
     */
    generarParticulaEstrella(elementoReferencia) {
        if (!elementoReferencia) return;
        const rectangulo = elementoReferencia.getBoundingClientRect();
        const particula = document.createElement('div');
        particula.className = 'particula-estrella';
        particula.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#F6C85F" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
        `;
        
        const desplazamientoAleatorio = (Math.random() - 0.5) * 30;
        particula.style.left = `${window.scrollX + rectangulo.left + rectangulo.width / 2 + desplazamientoAleatorio}px`;
        particula.style.top = `${window.scrollY + rectangulo.top}px`;
        
        document.body.appendChild(particula);
        setTimeout(() => particula.remove(), 1800);
    },

    configurarIconos() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
};
