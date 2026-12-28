
//FUNCTION RECETA, CALCULARPRECIO NOMBRE RECETA, ENTRE PARENTECIS ESPACIOS PARAMETROS Y ARGUMENTOS DATOS QUE LLENAN LOS PESACIOS, LLAVES DONDE VIVE LA RECETA
function calcularprecio(preciounitario,cantidad)
{const total=preciounitario*cantidad;
    return total;
}
console.log(calcularprecio(5,2));
console.log(calcularprecio(3,4));
console.log(calcularprecio(7,1));

//FUNCION QUE DECIDE

function PUEDERESERVAR(cantidad) {
    if (cantidad<=2)
        {return true;} else {return false;}
    }

    if (PUEDERESERVAR(4))
    {console.log("reserva confirmada");}
    else {console.log("lo siento maximo 2 tazas por persona");}

//funcio parecida gernerada con ia
function puesereservar(cantidad)
{return cantidad<=2;}




//VARIABLE COMO LA MAQUINA RECUERDA
//Variable: cómo la máquina recuerda.
//Tipo: qué clase de cosa recuerda.
//Condición: cómo decide.
//Repetición: cómo hace lo mismo muchas veces.
//Función: cómo le pones nombre a una idea para reutilizarla.