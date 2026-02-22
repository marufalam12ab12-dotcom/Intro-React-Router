import { Link, Navigate, useNavigate } from "react-router-dom";


const Todo = ({todo}) => {
    const {id,title} = todo;

    
    const navigate = useNavigate();
    const handelTodo =()=>{
        navigate(`/todo/${id}`)
    }
    return (
        <div style={{border:'2px solid red',margin:'10px'}}>
            <h4>Id: {id}</h4>
            <h5>Title:{title}</h5>
            <Link to={`/todo/${id}`}>Todos Details</Link>
            <button onClick={handelTodo}>Click me</button>
        </div>
    );
};

export default Todo;