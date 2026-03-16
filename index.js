/*EJERCICIO 1 
console.log(formatearNombre("lULI"))

function formatearNombre(nombre) {
    return nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
} */ 


/*EJERCICIO 2
function contarLetras(texto) {
    return texto.replace(/ /g, "").length;
}

console.log(contarLetras("hola mundo")); */


/*EJERCICIO 3 
function maximo(a, b, c) {
    if (a >= b && a >= c)
    return a;
    else if (b >= c && b>= a)
    return b;
    else return c;
}
console.log(maximo(10, 8, 4)) */

/* EJERCICIO 4
console.log(validarPassword("rami"))
function validarPassword(password) {
    if (password.length >= 8 && /\d/.test(password))
    return true;
    else return false;
} */

 /*   EJERCICIO 5
 let array = [1,2,10]
    let suma = 0;
function sumarArray(numeros) {
for(let i = 0; i < array.length; i++) {
suma += array[i];
}


return suma;
}
console.log(sumarArray(array))

*/

/* EJERCICIO 6
let numeros = [4,3,200,9,50]

function mayorNumero(numeros) {
const maximo = Math.max(...numeros)
return maximo
}
console.log(mayorNumero(numeros))
*/

/* EJERCICIO 7
let numeros = [2,5,7,8,10,13]
function obtenerPares(numeros) {
    return numeros.filter(num => num % 2 === 0)

}
console.log(obtenerPares(numeros))
*/

/* EJERCICIO 8
const usuario = {

 nombre: "Ana",

 edad: 20,

 activo: false

}
function descripcionUsuario(usuario) {
    return console.log(usuario.nombre + " tiene " + usuario.edad + " años")
}

console.log(descripcionUsuario(usuario))
*/

/* EJERCICIO 9
const usuario = {

 nombre: "Ana",

 edad: 20,

 activo: false

}
function activarUsuario(usuario) {
 if (usuario.activo==false)
    usuario.activo = true
 return console.log("Estado de activo:" + usuario.activo)
}
activarUsuario(usuario)
*/

/* EJERCICIO 10
const productos = [

{nombre:"Mouse", precio:10},

{nombre:"Teclado", precio:25},

{nombre:"Monitor", precio:200}

]
let total = 0;
for(let producto of productos){
total += producto.precio;
}


console.log(total);
*/

/* EJERCICIO 11
const usuarios = [

{nombre:"Ana", edad:17},

{nombre:"Juan", edad:25},

{nombre:"Pedro", edad:30}

]

const nombres = usuarios.map(usuario => usuario.nombre);

console.log(nombres);
*/

/* EJERCICIO 12
const usuarios = [

{nombre:"Ana", edad:17},

{nombre:"Juan", edad:25},

{nombre:"Pedro", edad:30}

]
const mayores = usuarios.filter (usuario => usuario.edad >= 18)
console.log(mayores)
*/

/* EJERCICIO 13
const usuarios = [

{nombre:"Ana", edad:17},

{nombre:"Juan", edad:25},

{nombre:"Pedro", edad:30}

]

const total = usuarios.reduce((suma, usuario) => suma + usuario.edad, 0)
console.log(total)
*/

/* EJERCICIO 14
const producto = {

nombre:"Notebook",

precio:1000

}

const { nombre, precio } = producto;

console.log(nombre);
console.log(precio);

*/

/* EJERCICIO 15
const producto = {

nombre:"Notebook",

precio:1000

}
const nuevoProducto = {...producto, stock:15}
console.log(nuevoProducto)
*/

/* EJERCICIO 16
const productos = [
 {nombre:"Mouse", precio:10},
 {nombre:"Teclado", precio:25},
 {nombre:"Monitor", precio:200}
]


function buscarProducto(productos, nombre) {
  return productos.find(producto => producto.nombre === nombre)
}

console.log(buscarProducto(productos, "Teclado"))

*/

/* EJERCICIO 17
const productos = [
 {nombre:"Mouse", precio:10},
 {nombre:"Teclado", precio:25},
 {nombre:"Monitor", precio:200}
]

function precioMayor(productos) {
  return productos.filter(producto => producto.precio > 50)
}

console.log(precioMayor(productos))

*/
/* EJERICICIO 18
const productos = [
 {nombre:"Mouse", precio:10},
 {nombre:"Teclado", precio:25},
 {nombre:"Monitor", precio:200}
]
let promedioTotal = 0;

function promedio(productos) {
const total =  productos.reduce((suma, producto) => suma + producto.precio, 0)
return promedioTotal = total / productos.length;
}

console.log(promedio(productos))
*/

/* DESAFIO FINAL EJ 1
const usuarios = [

{id:1, nombre:"Ana", edad:20},

{id:2, nombre:"Juan", edad:15},

{id:3, nombre:"Pedro", edad:30}

]

function obtenerUsuarios() {
    return usuarios
}

console.log(usuarios) */


/* EJ 2
]
function obtenerUsuarioPorId(id) {
        return usuarios.find(usuario => usuario.id === id)
}



console.log(obtenerUsuarioPorId(2))

*/



/*EJ 3
function obtenerMayores() {
    return usuarios.filter (usuario => usuario.edad >= 18)
}

console.log(obtenerMayores())
*/

const usuarios = [
  {id:1, nombre:"Ana", edad:20},
  {id:2, nombre:"Juan", edad:15},
  {id:3, nombre:"Pedro", edad:30}
];

function crearUsuario(nombreNuevo, edadNueva) {
  const nuevoUsuario = {id: usuarios.length + 1, nombre: nombreNuevo, edad:edadNueva}
  usuarios.push(nuevoUsuario)
  return usuarios
}

console.log(crearUsuario("Ramiro", 16));