import { useState, useEffect } from "react";
import { listTasks } from "../services/taskService";

export function useTasks() {

    const [todos, setTodos] = useState([]);
    const [searchValue, setSearchValue] = useState("");

    useEffect(() => {
        listTasks()
            .then(data => setTodos(data))
            .catch(error => console.error(error));
    }, []);

    const completed = todos.filter(
        todo => todo.completed
    ).length;

    const total = todos.length;

    const searchTasks = todos.filter(todo => {
        const todoText = todo.text.toLowerCase();
        const searchText = searchValue.toLowerCase();

        return todoText.includes(searchText);
    });

    return {
        completed,
        total,
        searchValue,
        setSearchValue,
        searchTasks
    };
}