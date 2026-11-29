import { useContext } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext";

function Navbar() {
    const { readingList } = useContext(ReadingListContext);

    return (
        <nav>
            <Link to="/">Home</Link>

            <Link to="/reading-list">
                Reading List ({readingList.length})
            </Link>

            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>

            <Link to="/booking">Book a Space</Link>
        </nav>
    );
}

export default Navbar;