<?php

require_once "../reactBack/models/Task.php";
require_once "../reactBack/interfaces/ITask.php";
require_once "../reactBack/config/Conexion.php";

class TaskImpl implements ITask
{
    private PDO $connection;
    public function __construct()
    {
        $conexion = new Conexion();
        $this->connection = $conexion->conectar();
    }

    public function listTasks(): array
    {
        $tasks = [];
        $sql = "SELECT id, text, completed FROM tasks";
        $statement = $this->connection->prepare($sql);
        $statement->execute();
        while ($row = $statement->fetch(PDO::FETCH_ASSOC)) {
            $task = new Task((int) $row["id"],$row["text"],(bool) $row["completed"]);
            $tasks[] = $task;
        }
        return $tasks;
    }
}