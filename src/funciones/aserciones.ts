

let mensaje: unknown // Uso de 'unknown' para indicar que el tipo es desconocido inicialmente
mensaje = "hola mundo"

let resultado = (mensaje as string).toUpperCase();// Uso de 'as' para aserción de tipo, asegurarme que 'mensaje' es una cadena de texto
//let resultado = (<string> mensaje).toUpperCase();

console.log("resultado = ", resultado)



