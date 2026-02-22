import { Link, useLoaderData } from "react-router-dom";


const Details = () => {
    const {name,email} = useLoaderData();
    return (
        <div>
            <h1>User details: {name}</h1>
            <h3>Email:{email}</h3>
            <Link to={"/users"}>User</Link>
        </div>
    );
};

export default Details;