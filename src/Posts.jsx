import { useLoaderData } from "react-router-dom";
import Post from "./Post";

const Posts = () => {
    const posts = useLoaderData();
    return (
        <div>
            <h1>Post : {posts.length}</h1>
            <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)',gap:'20px'}}>
                {
                    posts.map(post=> <Post post={post}></Post>)
                }
            </div>
        </div>
    );
};

export default Posts;