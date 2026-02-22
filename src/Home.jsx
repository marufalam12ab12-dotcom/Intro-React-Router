import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";


const Home = () => {
    return (
        <div>
            <Header></Header>
            {/* <h1>This is the home components</h1> */}
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Home;