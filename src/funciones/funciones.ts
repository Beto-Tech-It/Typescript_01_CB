function sumar(a:number, b:number):number{
    return a + b;
}
let respuestaSuma : number = sumar(4,5);
console.log(respuestaSuma)

function saludar(nombre:string):void{ //Cuando esta vacio
console.log(`mi nombre es ${nombre}`)
}

saludar("ana")

function saludarConApellido(nombre:string, apellido?:string): string { //cuando te genera lo mismo que ofreces
    if(apellido){
       return (`hola ${nombre} ${apellido}`)
    }
    else{
        return (`hola ${nombre}`)
    }
}
console.log(saludarConApellido( "beto"));
console.log(saludarConApellido("juan","perez"));


function saludarConCiudad(nombre:string, ciudad:string = "desconocido"): string{ //valor por defecto
    return (`hola ${nombre}, tu eres de ${ciudad}`)
}

console.log(saludarConCiudad("ricardo","ayacucho"))
console.log(saludarConCiudad("gladys"))
