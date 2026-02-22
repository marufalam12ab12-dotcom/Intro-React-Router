import { Link } from "react-router-dom";

const Post = ({post}) => {
    const {id,title} = post
    return (
        <div style={{border:'2px solid red',margin:'10px'}}>
            <h4>Id: {id}</h4>
            <h5>Title:{title}</h5>
            <Link to={`/post/${id}`}>Show Details</Link>
        </div>
    );
};

export default Post;