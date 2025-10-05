let precio = 400000;

let precioSpan   = document.querySelector('.precio-inicial');
let cantidadSpan = document.querySelector('.cantidad');
let totalSpan    = document.querySelector('.valor-total');

precioSpan.innerHTML = precio;
cantidadSpan.innerHTML ||= '1';
totalSpan.innerHTML = precio * Number(cantidadSpan.innerHTML);