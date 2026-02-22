import { useLoaderData, useNavigate } from "react-router-dom";


const AlbumDetails = () => {
    const {title} = useLoaderData();
    const navigate = useNavigate();
    const handelAlbumDetails=()=>{
        navigate(-1)
    }
    return (
        <div>
            <h3>Album details about:{title}</h3>
            <button onClick={handelAlbumDetails}>Go Back</button>
        </div>
    );
};

export default AlbumDetails;