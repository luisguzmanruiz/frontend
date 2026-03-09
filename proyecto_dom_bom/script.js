const ciudades = [
    "Tijuana",
    "Ciudad de México",
    "Guadalajara",
    "Monterrey",
    "Cancún"
];

ciudades.forEach(function(ciudad){
    console.log(ciudad);
});

document.addEventListener("DOMContentLoaded", function(){

    const boton = document.getElementById("btnMostrar");
    const lista = document.getElementById("listaCiudades");

    boton.addEventListener("click", function(){

        lista.innerHTML = "";

        ciudades.forEach(function(ciudad){

            const li = document.createElement("li");
            li.textContent = ciudad;

            lista.appendChild(li);

        });

    });

});