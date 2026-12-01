import {FaBars} from "react-icons/fa";
import {useContext} from "react";
import {AppContext} from "../context.jsx";

const Home = () => {

    const {openSidebar, openModal} = useContext(AppContext);

    return (
        <main>
            <button className="sidebar-toggle" onClick={openSidebar}>
                <FaBars />
            </button>
            <button className="btn" onClick={openModal}>
                Show modal
            </button>
        </main>
    );
};

export default Home;
