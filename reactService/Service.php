<?php

require_once "../reactBack/implementations/TaskImplement.php";



header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $taskImpl = new TaskImpl();
    $tasks = $taskImpl->listTasks();
    $data = [];
    foreach ($tasks as $task) {
        $data[] = [
            "id" => $task->getId(),
            "text" => $task->getText(),
            "completed" => $task->getCompleted()
        ];
    }
    echo json_encode($data, JSON_UNESCAPED_UNICODE);

    exit;
}

header("Allow: GET");

http_response_code(405);

echo json_encode([
    "error" => true,
    "message" => "Método no permitido"
]);