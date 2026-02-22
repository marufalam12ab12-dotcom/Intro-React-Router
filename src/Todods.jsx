import { useLoaderData } from "react-router-dom";
import Todo from "./Todo";

const Todods = () => {
    const todos = useLoaderData();
    return (
        <div>
            <h3>Todos:{todos.length}</h3>
            <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)',gap:'20px'}}>
                {
                    todos.map(todo=><Todo todo={todo}></Todo>)
                }
            </div>
        </div>
    );
};

export default Todods;