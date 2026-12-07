import { useContext } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext";

function Navbar() {
    const { readingList } = useContext(ReadingListContext);

    return (
        <nav style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "10px",
            padding: "16px 20px",
            background: "#243b53",
            boxShadow: "0 3px 10px rgba(0,0,0,0.15)"
        }}>
            {[
                ["/librarian-dashboard", "Librarian Dashboard"],
                ["/", "Home"],
                ["/reading-list", `Reading List (${readingList.length})`],
                ["/borrowing-history", "Borrowing History"],
                ["/booking", "Book a Space"],
                ["/login", "Login"],
                ["/register", "Register"]
            ].map(([path, label]) => (
                <Link key={path} to={path} style={{
                    color: "white",
                    textDecoration: "none",
                    padding: "10px 13px",
                    borderRadius: "6px",
                    fontWeight: "600",
                    fontSize: "14px",
                    background: "rgba(255,255,255,0.09)"
                }}>
                    {label}
                </Link>
            ))}
        </nav>
    );
}

export default Navbar;
