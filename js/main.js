// inicializacion de variables provenientes del HTML
let contenedorProductos = document.getElementById("contenedor-frutas")
let inputBusqueda = document.getElementById("input-busqueda")
let elementosCarrito = document.getElementById("elementos-carrito")
let contenedorAlumno = document.getElementById("datos-alumno")
let carritoContador = document.getElementById("cantidad-productos")
let botonVaciar = document.getElementById("boton-vaciar")
let contenedorTotal = document.getElementById("total")
let botonOrdenarPrecio = document.getElementById("ordenar-precio")
let botonOrdenarNombre = document.getElementById("ordenar-nombre")
// inicializacion de variables de las cartas de productos y del carrito
let cartaProductos = ""
let cartaCarrito = ""
// inicializacion del carrito, si existe carrito en el local storage lo traigo, si no inicializo un array vacio.
let carrito = JSON.parse(localStorage.getItem("carrito")) || []


// Array de Frutas. cada uno contiene su propio id, nombre,precio e imagen.
let frutas = [
    {id:1  , nombre : "anana", precio: 3000, ruta_img:"img/anana.jpg" },
    {id:2  , nombre : "arandano", precio: 5000, ruta_img:"img/arandano.jpg" },
    {id:3  , nombre : "banana", precio: 1000, ruta_img:"img/banana.jpg" },
    {id:4  , nombre : "frambuesa", precio: 4000, ruta_img:"img/frambuesa.png" },
    {id:5  , nombre : "frutilla", precio: 3000, ruta_img:"img/frutilla.jpg" },
    {id:6  , nombre : "kiwi", precio: 2000, ruta_img:"img/kiwi.jpg" },
    {id:7  , nombre : "mandarina", precio: 800, ruta_img:"img/mandarina.jpg" },
    {id:8  , nombre : "manzana", precio: 1500, ruta_img:"img/manzana.jpg" },
    {id:9  , nombre : "naranja", precio: 9000, ruta_img:"img/naranja.jpg" },
    {id:10 , nombre : "pera", precio: 2500, ruta_img:"img/pera.jpg" },
    {id:11 , nombre : "pomelo-amarillo", precio: 2000, ruta_img:"img/pomelo-amarillo.jpg" },
    {id:12 , nombre : "pomelo-rojo", precio: 2000, ruta_img:"img/pomelo-rojo.jpg" },
    {id:13 , nombre : "sandia", precio: 3000, ruta_img:"img/sandia.jpg" },
];

// funcion que imprime por consola y renderiza por pantalla datos del Alumno, que este mismo es inicializado en la funcion mediante un objeto.
function imprimirDatosAlumno() {
    let alumno = {
        dni: "43092219",
        nombre:"Jonathan",
        apellido:"Bello"
    };

    console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} - DNI: ${alumno.dni}`);
    contenedorAlumno.innerHTML += `<p>${alumno.nombre} ${alumno.apellido}</p>`;
}


// funcion que renderiza los productos por pantalla, recibe un array y lo recorre para luego agregarlo a su contenedor principal.
function mostrarProductos(array) {
    cartaProductos =""
    array.forEach(producto => {
        cartaProductos +=
        `<div class="card-producto">
            <img src="${producto.ruta_img}" alt="">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
            <button onclick="agregarACarrito(${producto.id})" >Agregar al carrito</button>
        </div>
        `
    });

    contenedorProductos.innerHTML = cartaProductos
}


// funcion que se usa para filtrar en la barra de busqueda, obtengo su valor con value y luego utilizando el array de frutas utilizo filter para ver si este mismo array incluye algun objeto con el nombre que coincida en el campo de busqueda, mediante se escriba y existan coindicencias va reenderizando en la pantalla.
function filtrarProductos() {
    let busqueda = inputBusqueda.value
    let productosFiltrados = frutas.filter(producto=>producto.nombre.includes(busqueda))
    mostrarProductos(productosFiltrados)
}

// funcion que renderiza los productos en el carrito por pantalla, recibe un array y lo recorre para luego agregarlo a su contenedor principal.
// si el carrito esta vacio muestra un mensaje.

function mostrarCarrito() {
    if (carrito.length === 0) {
        elementosCarrito.innerHTML = "<p>El carrito está vacío 🛒</p>";
        return;
    }
    cartaCarrito = ""
    carrito.forEach((producto,i)=>{
    cartaCarrito +=
    `<li class="bloque-item">
        <p class="nombre-item">${producto.nombre} - $${producto.precio}</p>
       <button onclick="eliminarProducto(${i})" class="boton-eliminar">Eliminar</button>

    </li>
    `
    })

    elementosCarrito.innerHTML = cartaCarrito;
}

// funcion que  se usa para agregar al carrito, recibe un id y mediante el find es encontrado comparando el id que recibo por parametro y el del producto.
// luego el producto seleccionado lo puhsea al array de carrito inicializado anteriormente.
// a su vez se guarda la informacion en el local estorage.
//luego el contador del carrito para ir actualizando si se agrega un producto y renderiza el carrito por pantalla.
// por ultimo muestro el total del carrito.
function agregarACarrito(id) {
    let productoSeleccionado = frutas.find(producto=>producto.id == id)
    carrito.push(productoSeleccionado)
    localStorage.setItem("carrito", JSON.stringify(carrito))
    mostrarContadorCarrito()
    mostrarCarrito()
    mostrarTotal()

}
// funcion que utiliza el metodo splice para eliminar por indice, que lo recibo por parametro.
//luego seteo esa nueva informacion en el local storage
//despues actualizo el valor del contador de carrito para mostrarlo por pantalla y muestro el carrito con la nueva informacion.
// por ultimo muestro el total del carrito.
function eliminarProducto(indice) {
    carrito.splice(indice,1)
    localStorage.setItem("carrito", JSON.stringify(carrito))
    mostrarContadorCarrito()
    mostrarCarrito()
    mostrarTotal()
}

// funcion que utiliza el length del carrito para ser renderizado por pantalla para poder ver cuantos productos hay en el mismo.
function mostrarContadorCarrito() {
    carritoContador.innerHTML = carrito.length
}
// funcion que vacia el carrito, pone el array en vacio []
// setea esta nueva informacion en el carrito, lo renderiza en pantalla y actualiza el contador.
// por ultimo muestro el total del carrito.
function vaciarCarrito() {
    carrito = []
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
    mostrarContadorCarrito();
    mostrarTotal();

}
// funcion que utiliza el metodo sort para ordenar por precio mayor a menos.
function ordenarPorPrecio() {
    frutas.sort((a,b)=> b.precio - a.precio)
    mostrarProductos(frutas)
}
// funcion que utiliza el metodo sort para ordenar por nombre alfabatico
function ordenarPorNombre() {
    frutas.sort((a, b) => {
        return a.nombre > b.nombre ? 1 : a.nombre < b.nombre ? -1 : 0;
    });
    mostrarProductos(frutas);
}

//funcion que utiliza el metodo reduce para acumular el valor con el precio, asi puedo calcular el total.

function calcularTotalCarrito() {
    let total = carrito.reduce((acumulador, producto) => acumulador + producto.precio, 0);
    return total;
}
// llama a la funcion calular total que lo guardo en la variable total, me da un numero y lo renderizo en el html.
function mostrarTotal() {
    let total = calcularTotalCarrito();
    contenedorTotal.innerHTML = `Total: $${total}`;
}
// funcion para asigrnale los eventos al input de busqueda y al boton vaciar, asi no estan sueltos por el codigo.
function asignarEventos() {
    inputBusqueda.addEventListener("keyup", filtrarProductos);
    botonVaciar.addEventListener("click", vaciarCarrito);
    botonOrdenarPrecio.addEventListener("click",ordenarPorPrecio)
    botonOrdenarNombre.addEventListener("click", ordenarPorNombre)
}
// funcion que renderiza todo lo necesario para que funcione el programa.
function init() {
    asignarEventos()
    mostrarProductos(frutas);
    mostrarCarrito();
    mostrarContadorCarrito();
    mostrarTotal();
    imprimirDatosAlumno();
}

// llamada a la funcion inicializadora para comenzar.
init()