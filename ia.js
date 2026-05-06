const preguntaInput = document.getElementById('pregunta');
const botonPreguntar = document.getElementById('btnPreguntar');
const respuestaDiv = document.getElementById('respuesta');

const respuestasFrutas = {
    limón: 'El limón es una fruta cítrica rica en vitamina C. Ayuda a fortalecer el sistema inmunológico, mejora la digestión y tiene propiedades antioxidantes.',
    limon: 'El limón es una fruta cítrica rica en vitamina C. Ayuda a fortalecer el sistema inmunológico, mejora la digestión y tiene propiedades antioxidantes.',
    durazno: 'El durazno es una fruta dulce y jugosa rica en vitaminas A y C. Ayuda a la piel, mejora la digestión y aporta antioxidantes.',
    durazn: 'El durazno es una fruta dulce y jugosa rica en vitaminas A y C. Ayuda a la piel, mejora la digestión y aporta antioxidantes.',
    melón: 'El melón es una fruta refrescante con alto contenido de agua. Contiene vitaminas A y C, ayuda a la hidratación y es bueno para la piel.',
    melon: 'El melón es una fruta refrescante con alto contenido de agua. Contiene vitaminas A y C, ayuda a la hidratación y es bueno para la piel.',
    banano: 'El banano es una fruta energética rica en potasio y vitamina B6. Es ideal para obtener energía, ayuda a los músculos y mejora el rendimiento físico.',
    plátano: 'El banano es una fruta energética rica en potasio y vitamina B6. Es ideal para obtener energía, ayuda a los músculos y mejora el rendimiento físico.',
    platano: 'El banano es una fruta energética rica en potasio y vitamina B6. Es ideal para obtener energía, ayuda a los músculos y mejora el rendimiento físico.',
    fresa: 'La fresa contiene vitamina C y antioxidantes. Es buena para la piel, fortalece el sistema inmunológico y ayuda a la salud del corazón.',
    uvas: 'Las uvas son frutas pequeñas y dulces ricas en vitamina C y K. Ayudan a la salud cardiovascular, aportan antioxidantes y favorecen la piel sana.',
    mango: 'El mango es una fruta tropical dulce y jugosa. Contiene vitaminas A, C y E, y ayuda a fortalecer el sistema inmunológico.',
    kiwi: 'El kiwi es una fruta pequeña y verde rica en vitamina C y potasio. Refuerza el sistema inmune, ayuda a la digestión y mejora la salud de la piel.',
    manzana: 'La manzana es una fruta crujiente y saludable rica en vitamina C y antioxidantes. Ayuda a la digestión y aporta fibra para el bienestar general.',
    pera: 'La pera es una fruta refrescante rica en fibra y vitamina C. Ayuda a la digestión, aporta hidratación y es suave para el estómago.',
    piña: 'La piña es una fruta tropical rica en vitamina C y bromelina. Ayuda a la digestión, reduce la inflamación y fortalece las defensas.',
    pina: 'La piña es una fruta tropical rica en vitamina C y bromelina. Ayuda a la digestión, reduce la inflamación y fortalece las defensas.',
    sandía: 'La sandía es una fruta muy hidratante rica en agua y vitamina C. Ayuda a refrescar el cuerpo y es buena para la hidratación.',
    sandia: 'La sandía es una fruta muy hidratante rica en agua y vitamina C. Ayuda a refrescar el cuerpo y es buena para la hidratación.',
    guayaba: 'La guayaba es rica en vitamina C y fibra. Ayuda a la digestión, fortalece el sistema inmunológico y mejora la salud intestinal.',
    naranja: 'La naranja es una fruta cítrica rica en vitamina C. Ayuda a fortalecer las defensas y mejora la absorción de hierro.',
    papaya: 'La papaya es rica en vitamina C y enzimas digestivas. Ayuda a la digestión, mejora la piel y fortalece el sistema inmunológico.'
};

function mostrarRespuesta(texto) {
    respuestaDiv.textContent = texto;
    respuestaDiv.classList.remove('empty');
}

function responderPregunta() {
    const pregunta = preguntaInput.value.trim().toLowerCase();

    if (!pregunta) {
        mostrarRespuesta('Por favor escribe una pregunta para que la IA pueda ayudarte.');
        return;
    }

    for (const fruta in respuestasFrutas) {
        if (pregunta.includes(fruta)) {
            mostrarRespuesta(respuestasFrutas[fruta]);
            return;
        }
    }

    mostrarRespuesta('No tengo información sobre esa fruta.');
}

botonPreguntar.addEventListener('click', responderPregunta);
preguntaInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        responderPregunta();
    }
});
