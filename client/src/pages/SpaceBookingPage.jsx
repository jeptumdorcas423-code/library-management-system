import { useState, useEffect, useCallback } from "react";

const API = import.meta.env.VITE_API_URL;

function getMonday(date) {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);
    const day = result.getDay();
    result.setDate(result.getDate() + (day === 0 ? -6 : 1 - day));
    return result;
}

function formatDate(date) {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

function formatTime(dateString) {
    return new Date(dateString).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function SpaceBookingPage() {
    const [spaces, setSpaces] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [weekStart, setWeekStart] = useState(getMonday(new Date()));
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        spaceId: "",
        date: "",
        startTime: "",
        endTime: ""
    });

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    };

    const fetchCalendar = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const start = formatDate(weekStart);
            const lastDay = new Date(weekStart);
            lastDay.setDate(lastDay.getDate() + 6);
            const end = formatDate(lastDay);

            const [spacesResponse, bookingsResponse] = await Promise.all([
                fetch(`${API}/spaces`, { headers }),
                fetch(
                    `${API}/bookings/calendar?startDate=${start}&endDate=${end}`,
                    { headers }
                )
            ]);

            if (!spacesResponse.ok || !bookingsResponse.ok) {
                throw new Error("Unable to load calendar data.");
            }

            setSpaces(await spacesResponse.json());
            setBookings(await bookingsResponse.json());
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [weekStart, token]);

    useEffect(() => {
        fetchCalendar();
    }, [fetchCalendar]);

    const days = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(weekStart);
        date.setDate(date.getDate() + index);
        return date;
    });

    const visibleSpaces = form.spaceId
        ? spaces.filter(space => space.id === Number(form.spaceId))
        : spaces;

    const handleChange = (event) => {
        setForm(previous => ({
            ...previous,
            [event.target.name]: event.target.value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        setError("");

        if (!form.spaceId || !form.date || !form.startTime || !form.endTime) {
            setError("Please complete all booking fields.");
            return;
        }

        if (form.endTime <= form.startTime) {
            setError("End time must be later than start time.");
            return;
        }

        const date = new Date(`${form.date}T00:00:00.000Z`);
        const startTime = new Date(`${form.date}T${form.startTime}:00`);
        const endTime = new Date(`${form.date}T${form.endTime}:00`);

        try {
            const response = await fetch(`${API}/bookings`, {
                method: "POST",
                headers,
                body: JSON.stringify({
                    spaceId: Number(form.spaceId),
                    date: date.toISOString(),
                    startTime: startTime.toISOString(),
                    endTime: endTime.toISOString()
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Booking could not be submitted.");
            }

            setMessage("Your study space has been booked successfully!");
            setForm(previous => ({
                ...previous,
                date: "",
                startTime: "",
                endTime: ""
            }));

            await fetchCalendar();
        } catch (err) {
            setError(err.message);
        }
    };

    const getBookingsForDay = (date, spaceId) => {
        const dateKey = formatDate(date);

        return bookings.filter(booking =>
            formatDate(new Date(booking.date)) === dateKey &&
            booking.spaceId === spaceId
        );
    };

    const changeWeek = (amount) => {
        const nextWeek = new Date(weekStart);
        nextWeek.setDate(nextWeek.getDate() + amount * 7);
        setWeekStart(nextWeek);
    };

    return (
        <main style={styles.container}>
            <h1 style={styles.title}>Study Space Booking</h1>
            <p style={styles.subtitle}>
                Find an available study space and reserve your preferred time.
            </p>

            {message && <div style={styles.success}>{message}</div>}
            {error && <div style={styles.error}>{error}</div>}

            <section style={styles.formCard}>
                <h2>Reserve a Study Space</h2>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <select
                        name="spaceId"
                        value={form.spaceId}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    >
                        <option value="">Select a study space</option>
                        {spaces.map(space => (
                            <option key={space.id} value={space.id}>
                                {space.name} ({space.capacity} people)
                            </option>
                        ))}
                    </select>

                    <input type="date" name="date" value={form.date}
                        onChange={handleChange} required style={styles.input} />

                    <input type="time" name="startTime" value={form.startTime}
                        onChange={handleChange} required style={styles.input} />

                    <input type="time" name="endTime" value={form.endTime}
                        onChange={handleChange} required style={styles.input} />

                    <button type="submit" style={styles.button}>
                        Book Study Space
                    </button>
                </form>
            </section>

            <section style={styles.calendar}>
                <div style={styles.calendarHeader}>
                    <button onClick={() => changeWeek(-1)} style={styles.navButton}>
                        Previous Week
                    </button>

                    <h2 style={{ margin: 0 }}>
                        Week of {weekStart.toLocaleDateString()}
                    </h2>

                    <button onClick={() => changeWeek(1)} style={styles.navButton}>
                        Next Week
                    </button>
                </div>

                <p style={styles.filterInfo}>
                    {form.spaceId
                        ? `Showing calendar for ${spaces.find(s => s.id === Number(form.spaceId))?.name || "selected space"}`
                        : "Showing all study spaces"}
                </p>

                {loading ? (
                    <p>Loading calendar...</p>
                ) : (
                    <div style={styles.tableWrapper}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.th}>Study Space</th>
                                    {days.map(day => (
                                        <th key={day.toISOString()} style={styles.th}>
                                            {day.toLocaleDateString("en", { weekday: "short" })}
                                            <br />
                                            {day.toLocaleDateString("en", {
                                                day: "numeric",
                                                month: "short"
                                            })}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {visibleSpaces.map(space => (
                                    <tr key={space.id}>
                                        <td style={styles.td}>
                                            <strong>{space.name}</strong>
                                            <br />
                                            <small>Capacity: {space.capacity}</small>
                                        </td>

                                        {days.map(day => {
                                            const dayBookings = getBookingsForDay(day, space.id);

                                            return (
                                                <td key={day.toISOString()} style={styles.td}>
                                                    {dayBookings.length ? (
                                                        dayBookings.map(booking => (
                                                            <div key={booking.id} style={styles.booked}>
                                                                <strong>Booked</strong>
                                                                <br />
                                                                {formatTime(booking.startTime)}
                                                                {" - "}
                                                                {formatTime(booking.endTime)}
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <span style={styles.available}>Available</span>
                                                    )}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            <p style={styles.legend}>
                <span style={styles.available}>● Available</span>
                {"  "}
                <span style={styles.bookedLegend}>● Booked</span>
            </p>
        </main>
    );
}

const styles = {
    container: {
        maxWidth: "1250px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif"
    },
    title: { color: "#243b53", fontSize: "30px" },
    subtitle: { color: "#627d98", marginBottom: "25px" },
    formCard: {
        background: "#f5f7fa",
        padding: "25px",
        borderRadius: "10px",
        marginBottom: "35px"
    },
    form: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "12px"
    },
    input: {
        padding: "12px",
        border: "1px solid #bcccdc",
        borderRadius: "6px",
        background: "white"
    },
    button: {
        padding: "12px",
        background: "#243b53",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
    },
    calendar: { marginTop: "30px" },
    calendarHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "10px",
        marginBottom: "15px",
        flexWrap: "wrap"
    },
    navButton: {
        padding: "10px 16px",
        background: "#486581",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    },
    filterInfo: { color: "#627d98", fontWeight: "bold" },
    tableWrapper: { overflowX: "auto" },
    table: { width: "100%", borderCollapse: "collapse", minWidth: "750px" },
    th: {
        background: "#243b53",
        color: "white",
        padding: "12px",
        border: "1px solid #d9e2ec"
    },
    td: {
        padding: "12px",
        textAlign: "center",
        border: "1px solid #d9e2ec",
        minWidth: "100px"
    },
    available: { color: "#16803c", fontWeight: "bold" },
    booked: {
        background: "#ffe3e3",
        color: "#b42318",
        padding: "8px",
        borderRadius: "5px",
        fontSize: "12px",
        marginBottom: "5px"
    },
    bookedLegend: { color: "#b42318", fontWeight: "bold" },
    legend: { marginTop: "15px" },
    success: {
        padding: "12px",
        background: "#d1fae5",
        color: "#065f46",
        borderRadius: "6px",
        marginBottom: "15px"
    },
    error: {
        padding: "12px",
        background: "#fee2e2",
        color: "#991b1b",
        borderRadius: "6px",
        marginBottom: "15px"
    }
};

export default SpaceBookingPage;
