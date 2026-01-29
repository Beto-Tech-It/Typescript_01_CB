enum EstadoPedido{
    inicial,
    Proceso,
    enviando,
    recibido
}

let estado : EstadoPedido;

estado = EstadoPedido.inicial

console.log("estado de la compra = ", estado)
console.log("nombre del estado = ", EstadoPedido[estado])


enum Estadocompra{
    Inicial = "I",
    Facturado = "F",
    Devuelto = "D"
}

let estadoC = Estadocompra.Inicial;

console.log("El estado de la compra es = " , estadoC);
//console.log("El nombre del estado es = ", Estadocompra[estadoC]); Esta mal porque enum solo mapea de nombre a valor no de valor a nombre en enums de string

enum CodigoError{

    ok = 100,
    ErrorRed = 200,
    ErrorBDD = 300

}

let estadoCodError = CodigoError.ErrorBDD;

console.log("El error que se genera es = ", estadoCodError)
console.log("El nombre del error es = ", CodigoError[estadoCodError])