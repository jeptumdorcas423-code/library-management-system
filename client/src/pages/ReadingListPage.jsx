import { useContext } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext";

function ReadingListPage() {
    const { readingList, dispatch } = useContext(ReadingListContext);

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