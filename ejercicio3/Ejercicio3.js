let focoEncendido = false;

function cambiarFoco() {

    const foco = document.getElementById("foco");

    if (focoEncendido) {
        foco.src = "https://www.w3schools.com/js/pic_bulboff.gif";
        focoEncendido = false;
    } else {
        foco.src = "https://www.w3schools.com/js/pic_bulbon.gif";
        focoEncendido = true;
    }

}