import { useLoaderData } from "react-router-dom";


const PostDetails = () => {
    const {title} = useLoaderData();
    return (
        <div>
            <h3>Post details About : <span style={{color:'green'}}>{title} </span> </h3>
        </div>
    );
};

export default PostDetails;