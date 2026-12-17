const URL = "http://localhost/reactService/Service.php";

export function listTasks() {
    return fetch(URL, {
        method: "GET"
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Error al obtener las tareas");
        }

        return response.json();
    });
}

/*// Consultar
export function listTasks() {
    return fetch(URL)
        .then(response => response.json());
}*/

/*// Agregar
export function createTask(task) {
    return fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    }).then(response => response.json());
}

// Actualizar
export function updateTask(task) {
    return fetch(URL, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    }).then(response => response.json());
}

// Eliminar
export function deleteTask(id) {
    return fetch(`${URL}?id=${id}`, {
        method: "DELETE"
    }).then(response => response.json());
}*/