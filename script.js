function mostrar(seccion) {
    console.log('Mostrando sección:', seccion);
    let secciones = document.querySelectorAll("section");
    secciones.forEach(sec => {
        sec.style.display = 'none';
    });
    document.getElementById(seccion).style.display = 'block';
}

let secciones = document.querySelectorAll("section");
secciones.forEach(sec => {
    if (sec.id !== 'inicio') {
        sec.style.display = 'none';
    }
});