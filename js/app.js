// elementos del DOM.
const inputTarea = document.querySelector('#tareaNew');
const btnAgregar = document.querySelector('#agrega');
const listaTareas = document.querySelector('#lista-tareas');
const divContadores = document.querySelector('#contadores');
const divProgreso = document.querySelector('#progreso');
const divAgregar = document.querySelector('#agregar');
const mensajeError = document.querySelector('#error');

// mensaje de error 

inputTarea.setAttribute('aria-describedby', 'error');

// Crear el progreso 
const barraProgreso = document.createElement('progress');
barraProgreso.max = 100;
barraProgreso.value = 0;
barraProgreso.setAttribute('aria-label', 'Tareas completadas');

const textoProgreso = document.createElement('p');
divProgreso.append(barraProgreso, textoProgreso);

// guardar las tareas
const tareas = [];

// contadores y progreso 
function actualizarEstadisticas() {
    const total = tareas.length;
    let completadas = 0;

    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].completada) {
            completadas++;
        }
    }

    const pendientes = total - completadas;
    let porcentaje = 0;

    if (total > 0) {
        porcentaje = Math.round((completadas / total) * 100);
    }

    divContadores.textContent =
        'Total: ' + total +
        ' | Completadas: ' + completadas +
        ' | Pendientes: ' + pendientes;

    barraProgreso.value = porcentaje;
    textoProgreso.textContent = porcentaje + ' % completado';
}

// tareas en la lista
function renderizarTareas() {
    listaTareas.textContent = '';

    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];
        const li = document.createElement('li');

        const spanTexto = document.createElement('span');
        spanTexto.textContent = tarea.texto;
        spanTexto.classList.add('texto-tarea');

        const divBotones = document.createElement('div');
        divBotones.classList.add('botones-tarea');

        const btnCompletar = document.createElement('button');
        btnCompletar.type = 'button';
        btnCompletar.textContent = 'Completar';
        btnCompletar.classList.add('btn-completar');
        btnCompletar.dataset.index = i;

        const btnEliminar = document.createElement('button');
        btnEliminar.type = 'button';
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.classList.add('btn-eliminar');
        btnEliminar.dataset.index = i;

        if (tarea.completada) {
            li.classList.add('completada');
            btnCompletar.disabled = true;
        }

        divBotones.append(btnCompletar, btnEliminar);
        li.append(spanTexto, divBotones);
        listaTareas.append(li);
    }

    actualizarEstadisticas();
}

// Validar y agregar 
function agregarTarea() {
    const texto = inputTarea.value.trim();

    if (texto === '') {
        mensajeError.textContent =
            'Escribe una tarea que no esté vacía ni contenga solo espacios.';
        inputTarea.setAttribute('aria-invalid', 'true');
        inputTarea.focus();
        return;
    }

    tareas.push({
        texto: texto,
        completada: false
    });

    mensajeError.textContent = '';
    inputTarea.removeAttribute('aria-invalid');
    inputTarea.value = '';

    renderizarTareas();
    inputTarea.focus();
}

btnAgregar.addEventListener('click', agregarTarea);

// presionar Enter
inputTarea.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter' && !evento.isComposing) {
        evento.preventDefault();
        agregarTarea();
    }
});

// Completar y Eliminar
listaTareas.addEventListener('click', function (evento) {
    const boton = evento.target.closest('button');

    if (!boton || !listaTareas.contains(boton)) {
        return;
    }

    const index = Number(boton.dataset.index);

    if (boton.classList.contains('btn-completar')) {
        tareas[index].completada = true;
    } else if (boton.classList.contains('btn-eliminar')) {
        tareas.splice(index, 1);
    } else {
        return;
    }

    renderizarTareas();
});

renderizarTareas();