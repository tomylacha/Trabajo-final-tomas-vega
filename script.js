// buscar el formulario en el HTML

const formulario = document.querySelector("#formulario");


// buscar el lugar donde mostraremos el mensaje. funciona?

const confirmacion = document.querySelector("#confirmacion");



formulario.addEventListener("submit", function(event) {

    // provando para que enviar el formu no se recargue la pagina.

    event.preventDefault();


    // valores escritos por el usuario, se guardan?

    const nombre = document.querySelector("#nombre").value;

    const email = document.querySelector("#email").value;

    const mensaje = document.querySelector("#mensaje").value;



    // funciona el contenido, tratamos con if/else.

    if (nombre !== "" && email !== "" && mensaje !== "") {

        confirmacion.textContent =
            "Gracias " + nombre + ". Tu mensaje fue enviado correctamente.";

        formulario.reset();

    } else {

        confirmacion.textContent =
            "Por favor completá todos los campos.";

    }

});