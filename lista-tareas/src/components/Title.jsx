import '../css/Title.css';

function Title(pros){
    return(
        <h1 className="TodoCounter">Completaste {pros.completed} de {pros.total} tareas</h1>
    );
}

export {Title}