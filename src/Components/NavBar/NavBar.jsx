import "./NavBar.scss";
import { Link } from "react-router-dom";

export default function NavBar() {
    return (
        <nav id="nav-container">
            <ul id="links-container">
                <Link className="brand" to="/">
                    Douze
                </Link>

                <Link className="link" to="/Simflouz">
                    Simflouz
                </Link>

                <Link className="link" to="/Personnage">
                    Personnage
                </Link>

                <Link className="link" to="/Construction">
                    Construction
                </Link>

                <Link className="link" to="/Like">
                    💗
                </Link>
            </ul>
        </nav>
    );
}
