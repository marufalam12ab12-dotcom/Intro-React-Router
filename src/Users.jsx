import { useLoaderData } from "react-router-dom";
import User from "./User";

const Users = () => {
    const users = useLoaderData();
    console.log(users);
    
    return (
        <div>
            <h2>Our Users {users.length}</h2>
            <p>Very good</p>
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)',gap:'20px'}}>
                {
                    users.map(user=> <User user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users;