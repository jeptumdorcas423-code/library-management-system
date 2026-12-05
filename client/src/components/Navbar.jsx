
import { useContext } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext";

function Navbar() {
    const { readingList } = useContext(ReadingListContext);

    return (
        <nav>
            <Link to="/librarian-dashboard">Librarian Dashboard</Link>
            <Link to="/">Home</Link>

            <Link to="/reading-list">
                Reading List ({readingList.length})
            </Link>

            <Link to="/borrowing-history">
                Borrowing History
            </Link>

            <Link to="/booking">Book a Space</Link>

            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
        </nav>
    );
}

export default Navbar;
