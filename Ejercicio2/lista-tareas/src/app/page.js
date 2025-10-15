// Indicamos que este componente se ejecuta en el cliente 
"use client";
// Importamos React y el hook useState para manejar el estado de las tareas
import React, { useState } from "react";
import styles from "./page.module.css";
export default function ListaTareas() {


  // Definición de estados con useState
  // "tareas" es un arreglo que almacenará todas las tareas creadas por el usuario
  // "setTareas" es la función que permite actualizar ese arreglo
  const [tareas, setTareas] = useState([]);

  // "nuevaTarea" guarda temporalmente el texto que el usuario escribe en el input
  // "setNuevaTarea" actualiza el valor del campo de texto
  const [nuevaTarea, setNuevaTarea] = useState("");



  // Función para agregar una nueva tarea
  const agregarTarea = () => {
    // Verifica que el texto no esté vacío o lleno de espacios
    if (nuevaTarea.trim() === "") return;

    // Crea un nuevo arreglo con todas las tareas anteriores + la nueva
    setTareas([...tareas, nuevaTarea]);

    // Limpia el campo de texto después de agregar la tarea
    setNuevaTarea("");
  };


  //Función para eliminar una tarea
  // Esta función recibe el índice (posición) de la tarea en el arreglo
  // y crea una nueva lista sin esa tarea
  const eliminarTarea = (index) => {
    const nuevasTareas = tareas.filter((_, i) => i !== index);
    setTareas(nuevasTareas);
  };

  return (
    <div className={styles.contenedor}>
      {/* Título principal de la aplicación */}
      <h1 className={styles.titulo}>Lista de Tareas</h1>

      {/* Sección del formulario con el campo de texto y el botón */}
      <div className={styles.formulario}>
        <input
          type="text"
          value={nuevaTarea} // El valor del input se vincula al estado nuevaTarea
          placeholder="Escribe una tarea..."
          onChange={(e) => setNuevaTarea(e.target.value)} // Actualiza el estado al escribir
          className={styles.input}
        />

        {/* Botón que ejecuta la función agregarTarea al hacer clic */}
        <button onClick={agregarTarea} className={styles.boton}>
          Agregar
        </button>
      </div>

      {/* Contenedor que muestra la lista de tareas o un mensaje si está vacía */}
      <div className={styles.lista}>
        {tareas.length === 0 ? (
          // Si no hay tareas, muestra este mensaje
          <p className={styles.vacio}>No hay tareas pendientes</p>
        ) : (
          // Si hay tareas, las recorre y muestra en una lista
          <ul>
            {tareas.map((tarea, index) => (
              <li
                key={index} // Clave única requerida por React
                onClick={() => eliminarTarea(index)} // Elimina la tarea al hacer clic
                className={styles.tarea}
              >
                {tarea}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
