function calcularPrecio(precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total;
}

//function puedeReservar(cantidad) {
 //   return cantidad <= 2;
//}
//const botonreservar = document.querySelector("#boton-reservar");
//botonreservar.addEventListener("dbclick", function () { console.log("el usuario hizo clic"); });
function puedeReservar(tazasdisponibles) {return tazasdisponibles>0;}
const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function() {
  const tazasActuales = Number(contadorTazas.textContent);

  if (puedeReservar(tazasActuales)) {
    contadorTazas.textContent = tazasActuales - 1;
  } else {
    botonReservar.textContent = "Sin cupos";
    botonReservar.disabled = true;
  }
});
botonReservar.addEventListener("click", function() {
  const tazasActuales = Number(contadorTazas.textContent);

  if (puedeReservar(tazasActuales)) {
    contadorTazas.textContent = tazasActuales - 1
    console.log("reserva realizada");
  } else {
    botonReservar.textContent = "Sin cupos";
    botonReservar.disabled = true;
    alert("no hay cupos disponibles");
  }
});

