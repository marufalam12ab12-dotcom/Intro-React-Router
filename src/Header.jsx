import { Link } from "react-router-dom";


const Header = () => {
    return (
        <div>
            <h1>My Website</h1>
            <nav>
                <Link style={{margin:'10px'}} to="/">Home</Link>
                <Link style={{margin:'10px'}} to="/about">About</Link>
                <Link style={{margin:'10px'}} to="/contact">Contact</Link>
                <Link style={{margin:'10px'}} to="/users">Users</Link>
                <Link style={{margin:'10px'}}  to= "/posts">Posts</Link>
                <Link style={{margin:'10px'}} to={'/albums'}>Albums</Link>
                <Link to={'/todos'}>Todos</Link>
            </nav>
        </div>
    );
};

export default Header;