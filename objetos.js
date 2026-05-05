// Object.entries() y Object.fromEntries(): convierten un objeto en array de pares [clave, valor] y viceversa. Permiten usar métodos de array y sobre objetos. 

const precios = { manzana: 1.2, pera: 0.8, naranja: 1.5 };

const caros = Object.fromEntries(
    Object.entries(precios)
        .filter(([_, precio]) => precio > 1)
        .map(([nombre, precio]) => [nombre, precio * 1.21])
);

console.log(caros); // { manzana: 1.452, naranja: 1.815 }

/* const params = new URLSearchParams('?ciudad=sevilla&orden=precio');
const obj = Object.fromEntries(params);
console.log(obj); */

// percent enconding

// ?ciudad=S%C3%A3o%20Paulo&orden=precio%20barato

// '?ciudad=São Paulo&orden=precio barato'
const params = new URLSearchParams('?ciudad=S%C3%A3o%20Paulo&orden=precio%20barato');
const obj = Object.fromEntries(params);
console.log(obj);

// Object.hasOwn(): Forma moderna y segura de comprobar si una propiedad existe en un objeto. Reemplaza el antiguo hasOwnProperty.

const usuario = { nombre: 'Sergio', rol: 'admin' };

usuario.hasOwnProperty('nombre'); // true pero con edge case

Object.hasOwn(usuario, "nombre"); // true

// 1. objeto sin prototipo
const obj = Object.create(null);

obj.nombre = "Sergio";

obj.hasOwnProperty("nombre");

// 2. método sobrescrito
const obj = {
    hasOwnProperty: "hola",
    nombre: "Sergio"
};

obj.hasOwnProperty("nombre");

// Object.groupBy(): agrupa elementos de un array por un clave. Muy demandado. Antes había que hacerlo con reduce de forma verbosa.

const productos = [
    { nombre: 'Camiseta', categoria: 'ropa' },
    { nombre: 'Zapatillas', categoria: 'calzado' },
    { nombre: 'Vaqueros', categoria: 'ropa' },
];

// ahora
const agrupado= Object.groupBy(productos, p => p.categoria);
console.log(agrupado);

// antes
productos.reduce((acc, p) => {
    acc[p.categoria] ??= [];
    acc[p.categoria].push(p);
    return acc;
}, {});