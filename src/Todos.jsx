import { use } from "react"
import Todo from "./Todo";

export default function Todos({todoPromise}) {
    const todos = use(todoPromise);
    return(
        <div className="card">
            <h4>ToDo List of: {todos.length} Items</h4>
            {
                todos.map(todo=><Todo key={todo.id} todo={todo}></Todo>)
            }
        </div>
    )
}