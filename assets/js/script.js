const tareas = [];

const inputTarea = document.getElementById('tareaInput');
const btnAgregar = document.getElementById('btnAgregar');
const listaTareas = document.getElementById('listaTareas');
const totalTareas = document.getElementById('totalTareas');
const tareasRealizadas = document.getElementById('tareasRealizadas');

function actualizarLista() {
    listaTareas.innerHTML = '';

    tareas.forEach((tarea, index) => {
    const li = document.createElement('li');

    const id = document.createElement('span');
    id.textContent = index + 1;

    const texto = document.createElement('span');
    texto.textContent = tarea.descripcion;
    
    if (tarea.realizada) {
      texto.style.textDecoration = 'line-through';
      texto.style.color = 'gray';
    }
  
    const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = tarea.realizada;
    
    check.addEventListener('change', () => {
      tarea.realizada = check.checked;
      actualizarLista();
    });

    const btnEliminar = document.createElement('button');
      btnEliminar.textContent = 'Eliminar';

      btnEliminar.addEventListener('click', () => {
      tareas.splice(index, 1);
      actualizarLista();
    });

    li.appendChild(id);    
    li.appendChild(texto);
    li.appendChild(check);
    li.appendChild(btnEliminar);

    listaTareas.appendChild(li);
  });

  totalTareas.textContent = tareas.length;
  tareasRealizadas.textContent = tareas.filter(t => t.realizada).length;
}

    function agregarTarea() {
      const texto = inputTarea.value;
      
    const nuevaTarea = {
      descripcion: texto,
      realizada: false
      };

      tareas.push(nuevaTarea);
      actualizarLista();
      inputTarea.value = '';
    }

     btnAgregar.addEventListener('click', agregarTarea);
     

      



