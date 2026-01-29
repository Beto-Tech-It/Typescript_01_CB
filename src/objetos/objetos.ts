type Persona = {//estoy definiendo como los parametros de una clase persona
    id: number,
    readonly nombre: string, //para que sea solo de lectura
    readonly apellido: string,
    email?: string, //para que sea opcional
    esAdmin: boolean
}


const persona1:Persona = {
    id:4,
    nombre: "beto",
    apellido : "Palomino",
    email : "hp.sistemas68",
    esAdmin : true
}

const persona2:Persona = {
    id: 5,
    nombre : "claudia",
    apellido : "Pomahuallca",
    esAdmin : false
}

//persona1.nombre = "Pedro" //no se puede modificar por el readonly
//persona2.apellido = "Lopez" //no se puede modificar por el readonly

console.table(persona1)
console.table(persona2)

let idPersona: number | string;

idPersona = "a001"
idPersona = 100

console.log("id persona = ", idPersona);

