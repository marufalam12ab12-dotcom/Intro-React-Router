import { useLoaderData, useParams } from "react-router-dom";

const TodoDetails = () => {
    const {title} = useLoaderData();
    const {todoId} = useParams();
    console.log(todoId);
    return (
        <div>
            <h2>Todo details about :{title}</h2>
        </div>
    );
};

export default TodoDetails;