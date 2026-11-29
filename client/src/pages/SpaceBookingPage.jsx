import { useState } from "react";

function SpaceBookingPage() {
    const [form, setForm] = useState({
        spaceId: "",
        date: "",
        startTime: "",
        endTime: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.endTime <= form.startTime) {
            alert("End time must be later than start time.");
            return;
        }

        alert("Booking request submitted!");
    };

    return (
        <div>
            <h2>Book a Study Space</h2>

            <form onSubmit={handleSubmit}>
                <select
                    name="spaceId"
                    value={form.spaceId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select a study space</option>
                    <option value="1">Room A (4 seats)</option>
                    <option value="2">Room B (6 seats)</option>
                    <option value="3">Room C (10 seats)</option>
                </select>

                <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                />

                <input
                    type="time"
                    name="startTime"
                    value={form.startTime}
                    onChange={handleChange}
                    required
                />

                <input
                    type="time"
                    name="endTime"
                    value={form.endTime}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Request Booking</button>
            </form>
        </div>
    );
}

export default SpaceBookingPage;