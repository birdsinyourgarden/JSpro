// optional chaining (?.)
// accede solo si existe, si no devuelve undefined
const usuario = {};
console.log(usuario.direccion.ciudad);

if (usuario && usuario.direccion) {
    console.log(usuario.direccion.ciudad);
}

usuario && usuario.direccion && usuario.direccion.ciudad

usuario?.direccion?.ciudad

const pedido = {
    cliente: {
        nombre: "Luis"
    }
};

console.log(pedido?.cliente?.telefono?.numero);

// nullish coalescing (??)

const cantidad = 0;
const resultado = cantidad || 10;
console.log(resultado);


const cantidad = 0;
const resultado = cantidad ?? 10;
console.log(resultado);

const usuaria = {
    nombre: "",
};

const nombreFinal = usuaria.nombre ?? "Invitada";
console.log(nombreFinal); //""

// logical assigment (||=, &&=, ??=)
// ||= asigna si el valor es falsy

x = x || valor;
x ||= valor;

let nombre = "";
nombre ||= "invitado";

if (!nombre) {
    nombre = "invitado";
}

let puntos = 0;
puntos ||= 100;

console.log(puntos); //100

// ??=
// asigna solo si es null o undefined

let edad = null;
edad ??= 18;

if (edad === null || edad === undefined) {
    edad = 18;
}

let puntos = 0;
puntos ??= 100;
console.log(puntos); // 0

let config = {
    tema: null
};

config.tema ??= "oscuro";

console.log(config.tema); // oscuro

// &&= 
// asignar solo si el valor es truthy

// falsy: false, 0, -0, "", null, undefined, NaN

let activo = true;
activo &&= false;

console.log(activo); // false

let usuaria = null;
usuaria &&= {nombre: "Pepa"};

console.log(usuaria); // null

/* ||= si está vacío reemplaza
??= si no existe reemplaza
&&= si ya es valido modifica */

let cantidad = 0;

cantidad ||= 10; // 
cantidad ??= 10;


// ejemplo:

let user = {
    name: "",
    age: 0,
    active: true
};

user.name ||= "guess";
user.age ??= 18;
user.active &&= false;
console.log(user);


