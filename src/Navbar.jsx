import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div>
            <h1>Navbar</h1>
            <nav>
                <ul>
                    <li>
                        <Link to='/homecito'>Home</Link>
                    </li>
                    <li>
                        <Link to='/dash/08'>Dashboard</Link>
                    </li>
                    <li>
                        <Link to='/msj/Johan'>Messages</Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar;