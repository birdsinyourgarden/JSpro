// structuredClone() copia profunda (deep clone) nativa de un objeto. Adión el hack de JSON.parse(JSON.stringify(...))

// JSON.parse(JSON.stringify(obj));
// no soporta Date, Map, Set, undefined, funciones...

// structuredClone(obj);
// soporta Date, Map, Ser, ArrayBuffer, etc.

const original = {
    nombre: 'Sara',
    fecha: new Date(), 
    tags: ['js', 'web'],
};

const copia = structuredClone(original);
copia.nombre = 'Luis';
copia.tags.push('react');

console.log(original.nombre);
console.log(original.tags);
console.log(copia);

// Promise.allSettled(): espera a que todas las Promises terminen, hayan fallado o no. A diferencia de Promise.all, no cancela todo si una falla.  

const resultados = await Promise.allSettled([
    fetch('/api/usuaria'),
    fetch('/api/pedidos'),
    fetch('/api/notificaciones'),
]);

resultados.forEach(r => {
    if (r.status === 'fulfilled') {
        console.log('OK:', r.value);
    } else {
        console.warn('Error:', r.reason);
    }
});