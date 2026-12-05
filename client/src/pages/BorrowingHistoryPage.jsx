import { useEffect, useState } from "react";

function BorrowingHistoryPage() {
    const [history, setHistory] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/borrow-requests/my-history`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load history");
                }

                setHistory(data);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div>
            <h1>My Borrowing History</h1>

            {error && <p>{error}</p>}

            {history.length === 0 && !error ? (
                <p>You have no borrowing history yet.</p>
            ) : (
                history.map(request => (
                    <div key={request.id}>
                        <h3>{request.bookTitle}</h3>
                        <p>Author: {request.bookAuthor}</p>
                        <p>Status: {request.status}</p>
                        <p>Request Date: {new Date(request.requestDate).toLocaleDateString()}</p>
                        <p>Due Date: {request.dueDate
                            ? new Date(request.dueDate).toLocaleDateString()
                            : "Not issued yet"}
                        </p>
                        <p>Return Date: {request.returnDate
                            ? new Date(request.returnDate).toLocaleDateString()
                            : "Not returned"}
                        </p>
                        <p>Fine: KSh {request.fineAmount}</p>
                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default BorrowingHistoryPage;