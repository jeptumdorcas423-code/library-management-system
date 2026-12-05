import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext";

function ReadingListPage() {
    const { readingList, dispatch } = useContext(ReadingListContext);
    const [messages, setMessages] = useState({});
    const [loading, setLoading] = useState({});

    const requestBorrow = async (bookId) => {
        const token = localStorage.getItem("token");

        if (!token) {
            setMessages(prev => ({
                ...prev,
                [bookId]: "Please log in first."
            }));
            return;
        }

        setLoading(prev => ({ ...prev, [bookId]: true }));

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/borrow-requests`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ bookId })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Request failed");
            }

            setMessages(prev => ({
                ...prev,
                [bookId]: "Borrow request submitted successfully!"
            }));
        } catch (error) {
            setMessages(prev => ({
                ...prev,
                [bookId]: error.message
            }));
        } finally {
            setLoading(prev => ({ ...prev, [bookId]: false }));
        }
    };

    return (
        <div>
            <h1>My Reading List</h1>

            {readingList.length === 0 ? (
                <p>Your reading list is empty.</p>
            ) : (
                <>
                    {readingList.map(book => (
                        <div key={book.id}>
                            <h3>{book.title}</h3>
                            <p>By {book.author}</p>

                            <Link to={`/books/${book.id}`}>
                                View Details
                            </Link>

                            <br />

                            <button
                                onClick={() => requestBorrow(book.id)}
                                disabled={loading[book.id]}
                            >
                                {loading[book.id]
                                    ? "Submitting..."
                                    : "Request to Borrow"}
                            </button>

                            {messages[book.id] && (
                                <p>{messages[book.id]}</p>
                            )}

                            <button
                                onClick={() =>
                                    dispatch({
                                        type: "REMOVE_BOOK",
                                        payload: book.id
                                    })
                                }
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <button
                        onClick={() => dispatch({ type: "CLEAR_LIST" })}
                    >
                        Clear Reading List
                    </button>
                </>
            )}
        </div>
    );
}

export default ReadingListPage;