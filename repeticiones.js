console.log("v60");
console.log("kyoto drip");
console.log("siphon");
console.log("prensa francesa");

//lista de metodos se llaman arrays

const metodos = ["v60","kyoto drip","siphon","prensa francesa",]

// instruccion FOR OFF recorrer lista creo const metodo
//
for (const metodo of metodos) {console.log(metodo);}
console.log("fin del programa")

//ejempplo de reservas de bucles de un dia
const reservasdeldia = [2,1,2,1,2];
let totaltazas = 0;
for (const cantidad of reservasdeldia) {totaltazas=totaltazas+cantidad};
console.log(totaltazas)
//Cuando le pidas a una IA un bucle, revísalo con tres preguntas:
//¿Está iterando sobre la lista correcta? A veces la IA inventa una variable que no existe o se equivoca de colección.
//¿Qué pasa si la lista está vacía? Si Okini abre y aún no hay reservas, el bucle no debería romper nada, simplemente no hace nada.
//Lo que está dentro del bucle, ¿hace lo que querías en cada vuelta? La estructura puede estar bien y el cuerpo equivocado.