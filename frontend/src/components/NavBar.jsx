import { Link } from "react-router-dom";

export default function NavBar() {
    return (
        <nav className="p-4 z-10 bg-red-500">
            <ul className="flex list-none gap-10">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/membership">Membership</Link></li>
            </ul>
        </nav>
    );
}