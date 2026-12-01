import {FaTimes} from "react-icons/fa";
import logo from "../assets/logo.svg";
import {links, social} from "../data/data.jsx";
import {useContext} from "react";
import {AppContext} from "../context.jsx";

const Sidebar = () => {

    const {isSidebarOpen, closeSidebar} = useContext(AppContext);

    return (
        <aside className={`sidebar ${isSidebarOpen ? "show-sidebar" : ""}`}>
            <div className="sidebar-header">
                <img src={logo} alt="logo" className="logo" />
                <button className="close-btn" onClick={closeSidebar}>
                    <FaTimes />
                </button>
            </div>
            <ul className="links">
                {links.map((link) => {
                    return(
                        <li key={link.id}>
                            <a href={link.url}>
                                {link.icon} {link.text}
                            </a>
                        </li>
                    );
                })}
            </ul>
            <ul className="social-icons">
                {social.map((link) => {
                    return (
                        <li key={link.id}>
                            <a href={link.url}>
                                {link.icon}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
};

export default Sidebar;
