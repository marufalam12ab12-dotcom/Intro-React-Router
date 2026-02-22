import { useLoaderData } from "react-router-dom";
import Album from "./Album";

const Albums = () => {
    const albums= useLoaderData();
    return (
        <div>
            <h3>Albums:{albums.length}</h3>
            <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)',gap:'20px'}}>
                {
                    albums.map(album=><Album album={album}></Album>)
                }
            </div>
        </div>
    );
};

export default Albums;