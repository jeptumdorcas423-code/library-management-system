import { useEffect, useState } from "react";

function LibrarianDashboard() {
    const [requests, setRequests] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const api = import.meta.env.VITE_API_URL;
    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    };

    const fetchDashboard = async () => {
        try {
            const [requestsResponse, bookingsResponse] =
                await Promise.all([
                    fetch(`${api}/admin/borrow-requests`, {
                        headers
                    }),
                    fetch(`${api}/admin/bookings`, {
                        headers
                    })
                ]);

            const requestsData = await requestsResponse.json();
            const bookingsData = await bookingsResponse.json();

            if (!requestsResponse.ok) {
                throw new Error(
                    requestsData.message || "Could not load borrowing requests"
                );
            }

            if (!bookingsResponse.ok) {
                throw new Error(
                    bookingsData.message || "Could not load bookings"
                );
            }

            setRequests(requestsData);
            setBookings(bookingsData);
            setError("");

        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const updateRequest = async (id, status) => {
        setLoading(true);
        setError("");

        try {
            const body = { status };

            if (status === "BORROWED") {
                const dueDate = new Date();
                dueDate.setDate(dueDate.getDate() + 14);
                body.dueDate = dueDate.toISOString();
            }

            const response = await fetch(
                `${api}/admin/borrow-requests/${id}`,
                {
                    method: "PATCH",
                    headers,
                    body: JSON.stringify(body)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Request update failed");
            }

            await fetchDashboard();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const cancelBooking = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this booking?")) {
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${api}/admin/bookings/${id}/cancel`,
                {
                    method: "PATCH",
                    headers
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Booking cancellation failed");
            }

            await fetchDashboard();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        return date
            ? new Date(date).toLocaleDateString()
            : "Not available";
    };

    const formatTime = (time) => {
        return time
            ? new Date(time).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })
            : "Not available";
    };

    return (
        <main style={{ padding: "25px" }}>

            <h1>Librarian Dashboard</h1>

            <p>
                Manage borrowing requests, book returns and study-space bookings.
            </p>

            {error && (
                <p style={{ color: "red" }}>
                    {error}
                </p>
            )}

            <hr />

            <h2>Borrowing Requests</h2>

            {requests.length === 0 ? (
                <p>No borrowing requests found.</p>
            ) : (
                requests.map((request) => (
                    <section
                        key={request.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "15px",
                            marginBottom: "15px",
                            borderRadius: "8px"
                        }}
                    >
                        <h3>{request.bookTitle}</h3>

                        <p>Author: {request.bookAuthor}</p>
                        <p>Patron: {request.user?.name}</p>
                        <p>Email: {request.user?.email}</p>
                        <p>Status: <strong>{request.status}</strong></p>
                        <p>Request Date: {formatDate(request.requestDate)}</p>
                        <p>Due Date: {formatDate(request.dueDate)}</p>
                        <p>Return Date: {formatDate(request.returnDate)}</p>
                        <p>Fine: KSh {request.fineAmount}</p>

                        {request.status === "REQUESTED" && (
                            <>
                                <button
                                    disabled={loading}
                                    onClick={() =>
                                        updateRequest(request.id, "APPROVED")
                                    }
                                >
                                    Approve
                                </button>

                                {" "}

                                <button
                                    disabled={loading}
                                    onClick={() =>
                                        updateRequest(request.id, "CANCELLED")
                                    }
                                >
                                    Reject
                                </button>
                            </>
                        )}

                        {request.status === "APPROVED" && (
                            <button
                                disabled={loading}
                                onClick={() =>
                                    updateRequest(request.id, "BORROWED")
                                }
                            >
                                Issue Book (14 Days)
                            </button>
                        )}

                        {(request.status === "BORROWED" ||
                          request.status === "OVERDUE") && (
                            <button
                                disabled={loading}
                                onClick={() =>
                                    updateRequest(request.id, "RETURNED")
                                }
                            >
                                Mark as Returned
                            </button>
                        )}
                    </section>
                ))
            )}

            <hr />

            <h2>Study-Space Bookings</h2>

            {bookings.length === 0 ? (
                <p>No study-space bookings found.</p>
            ) : (
                bookings.map((booking) => (
                    <section
                        key={booking.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "15px",
                            marginBottom: "15px",
                            borderRadius: "8px"
                        }}
                    >
                        <h3>{booking.space?.name}</h3>

                        <p>Patron: {booking.user?.name}</p>
                        <p>Email: {booking.user?.email}</p>
                        <p>Date: {formatDate(booking.date)}</p>

                        <p>
                            Time: {formatTime(booking.startTime)}
                            {" - "}
                            {formatTime(booking.endTime)}
                        </p>

                        <p>
                            Status: <strong>{booking.status}</strong>
                        </p>

                        {booking.status === "CONFIRMED" && (
                            <button
                                disabled={loading}
                                onClick={() => cancelBooking(booking.id)}
                            >
                                Cancel Booking
                            </button>
                        )}
                    </section>
                ))
            )}

            <button
                disabled={loading}
                onClick={fetchDashboard}
            >
                Refresh Dashboard
            </button>

        </main>
    );
}

export default LibrarianDashboard;