// .at(indice): accede a elementos por índice, incluyendo índices negativos (desde el final). Es decirle adiós a esto: arr[arr.lenth - 1]

const frutas = ["manzana", "pera", "naranja"];

frutas.at(0); // "manzana"
frutas.at(-1); // "naranja" el último
frutas.at(-2); // "pera" el penúltimo

// también en strings
"hola".at(-1); // a

// .flat() y .flatMap(): aplana arrays anidados. flatMap se usa mucho con respuestas de APIs que devuelven arrays de arrays, o cuando cada elemento genera múltiples resultados.

[1, [2, 3], [4, [5]]].flat(); // [1, 2, 3, 4, [5]]
[1, [2, [3]]].flat(Infinity); // [1, 2, 3] aplana todo

const posts = [
    { titulo: 'JS', tags: ['js', 'web'] },
    { titulo: 'CSS', tags: ['css', 'web'] },
];

posts.flatMap(p => p.tags); // ['js', 'web', 'css', 'web']

posts.map(p => p.tags).flat(); // mismo resultado


// .findLast() y .findLastIndex(): como find y findIndex pero empezando desde el final. Sin necesidad de invertir el array.

const pedidos = [
    { id: 1, estado: 'enviado' },
    { id: 2, estado: 'enviado' },
    { id: 3, estado: 'pendiente' },
];

pedidos.findLast(p => p.estado === 'enviado'); // { id: 2, estado: 'enviado' }
pedidos.findLastIndex(p => p.estado === 'enviado'); // 1

// .toSorted(), toReversed(), toSpliced(), .with(): versiones no mutables de sort, reverse y splice. Devuelven un array nuevo sin modificar el original. Muy importantes en React y otros frameworks. Por qué en React? en React, mutar el estado causa bugs difíciles de detectar. Los métodos inmutables hacen el código más seguro y predecible. 

const nums = [3, 1, 2];

const ordenado = nums.toSorted(); // nums sigue siendo [3, 2, 1]
const invertido = nums.toReversed(); // nuevo array invertido

// .with(índice, valor) - cambia un elemento sin mutar
const corregido = nums.with(1, 99);  // [3, 99, 2]

const nums = [1, 2, 3, 4];

const nuevo = nums.toSpliced(1, 2);

console.log(nums); // [1, 2, 3, 4]
console.log(nuevo); // [1, 4]

const nuevo = [...nums].sort();

const nuevo = nums.toSorted();

setState([...state, nuevoElemento]);

setState(state.toSorted());