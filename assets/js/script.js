const layout = document.querySelector('.layout-grid');

// Función única para cambiar la vista
const cambiarVista = (clase) => {
    // Eliminamos cualquier clase de visualización previa
    layout.classList.remove('mostrar-1', 'mostrar-2', 'mostrar-3');
    
    // Si la clase existe (no es Home), la agregamos
    if (clase) {
        layout.classList.add(clase);
    }
};

// Eventos simplificados
document.querySelector('.Home').addEventListener('click', () => cambiarVista());
document.querySelector('.Desafio_1').addEventListener('click', () => cambiarVista('mostrar-1'));
document.querySelector('.Desafio_2').addEventListener('click', () => cambiarVista('mostrar-2'));
document.querySelector('.Desafio_3').addEventListener('click', () => cambiarVista('mostrar-3'));


// Seleccionamos la imagen por su ID
const imagen = document.querySelector('#imagen-click');

// Escuchamos el evento click
imagen.addEventListener('click', () => {
    // Verificamos si el borde actual es diferente de "none" o está vacío
    if (imagen.style.border === "" || imagen.style.border === "0px solid red") {
        // A. Agregar borde con el click (1 punto)
        imagen.style.border = "2px solid red";
    } else {
        // B. Si tiene borde, quitarle el borde con el click (1 punto)
        imagen.style.border = "0px solid red";
    }
});


// Referencias a los elementos del punto 2
const btnVerificar = document.querySelector('#btn-verificar');
const mensaje = document.querySelector('#mensaje-stickers');

btnVerificar.addEventListener('click', () => {
    // Obtenemos los valores y los convertimos a números (usando + o Number)
    const cant1 = +document.querySelector('#input-sticker1').value || 0;
    const cant2 = +document.querySelector('#input-sticker2').value || 0;
    const cant3 = +document.querySelector('#input-sticker3').value || 0;

    const total = cant1 + cant2 + cant3;

    // Lógica de validación
    if (total <= 10) {
        // A. El párrafo muestra la cantidad si es <= 10
        mensaje.innerHTML = "Llevas " + total + " stickers";
        mensaje.style.color = "black";
    } else {
        // B. El párrafo muestra advertencia si es > 10
        mensaje.innerHTML = "Llevas demasiados stickers";
        mensaje.style.color = "red";
    }
});

// Referencias a los elementos del punto 3
const btnVerificarPunto3 = document.querySelector('#btn-password');
const mensajePunto3 = document.querySelector('#mensaje-password');

btnVerificarPunto3.addEventListener('click', () => {
    let feedback = "Password incorrecta. <br>";
    let color = "red";

    // Obtenemos los valores y los convertimos a números (usando + o Number)
    const p1 = document.querySelector('#input-password1').value;
    const p2 = document.querySelector('#input-password2').value;
    const p3 = document.querySelector('#input-password3').value;

    const passwordIngresado = p1 + p2 + p3;

    if (passwordIngresado == 911) {
        feedback ="";
        feedback += "Password correcta";
        color= "green";
    }
    else {
        
        if (p1 == 9) {
            feedback += "Posición 1 correcta. <br>";
            color= "orange";
        }
        
        if (p2 == 1) {
            feedback += "Posición 2 correcta. <br>";
            color= "orange";
        }
        
        if (p3 == 1) {
            feedback += "Posición 3 correcta. <br>";
            color= "orange";
        }
    }

    mensajePunto3.innerHTML = feedback;
    mensajePunto3.style.color = color;
});