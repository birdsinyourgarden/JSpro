// .replaceAll(): reemplaza todas las ocurrencias de un string sun necesidad de regex con flag g. 

const text = 'el gato y el gato negro';

// const result = text.replace(/gato/g, 'perro');
const result = text.replaceAll('gato', 'perro');

console.log(result);

// .trimStart() y trimEnd(): eliminan espacios solo de un lado. Es más preciso que trim().

const text2 = '  hola mundo  ';
const result2 = text2.trim();
const result3 = text2.trimStart();
const result4 = text2.trimEnd();

console.log(result2);
console.log(result3);
console.log(result4);


//padStart() y .padEnd(): rellena un string hasta una longitud con un carácter dado. Muy útil para formatear números y códigos. 

console.log(String(7).padStart(2, '0'));
console.log(String(42).padStart(5, '0'));

const time = (h, m) => 
    `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

console.log(time(9, 5));

// String.raw`...`: template literal que no procesa secuencias de escape. Es útil para regex y rutas. 
console.log('Normal:');
console.log('hola\nmundo');
console.log('Raw:');
console.log(String.raw`hola\nmundo`);
console.log(String.raw`C:\Users\paloma\Desktop`);