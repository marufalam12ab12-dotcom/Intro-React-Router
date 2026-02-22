import { Link, useNavigate } from "react-router-dom";


const Album = ({album}) => {
    const navigate = useNavigate();
    const handelAlbum=()=>{
        navigate(`/album/${id}`)
    }
    const {id,title} = album;
    return (
        <div style={{border:'2px solid red',margin:'10px'}}>
            <h3>Id: {id}</h3>
            <h5>Title:{title}</h5>
            <Link to={`/album/${id}`}>Album Details</Link>
            <button onClick={handelAlbum}>Click me</button>
        </div>
    );
};

export default Album;