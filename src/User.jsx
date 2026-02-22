import { Link } from "react-router-dom";


const User = ({user}) => {
    const {name,username,email,address,id} = user;
    const userStyle ={
        border : '2px solid green',
        margin : '',
        borderRadius:'10px'
    }
    return (
        <div style={userStyle}>
            <h3>Name : {name}</h3>
            <h4>User-Name:{username}</h4>
            <h5>Email : {email}</h5>
            <h6>City : {address.city}</h6>
            <Link to={`/user/${id}`}><button style={{margin:'5px'}}>Show details</button></Link>
        </div>
    );
};

export default User;