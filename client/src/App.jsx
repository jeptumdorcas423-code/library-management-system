import ReadingListPage from "./pages/ReadingListPage";
import { Routes, Route } from "react-router-dom";
import LibrarianDashboard from "./pages/LibrarianDashboard";
import { ReadingListProvider } from "./context/ReadingListContext";

import BorrowingHistoryPage from "./pages/BorrowingHistoryPage";
import HomePage from "./pages/HomePage";
import BookDetail from "./pages/BookDetail";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SpaceBookingPage from "./pages/SpaceBookingPage";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <ReadingListProvider>
            <Navbar />

            <Routes>
                <Route
    path="/borrowing-history"
    element={
        <ProtectedRoute>
            <BorrowingHistoryPage />
        </ProtectedRoute>
    }
/>
                
              <Route path="/" element={<HomePage />} />

                <Route path="/reading-list" element={<ReadingListPage />} />
                <Route path="/books/:id" element={<BookDetail />} />

                <Route path="/login" element={<LoginPage />} />
                <Route
    path="/librarian-dashboard"
    element={
        <ProtectedRoute>
            <LibrarianDashboard />
        </ProtectedRoute>
    }
/>
                
                <Route path="/register" element={<RegisterPage />} />

                <Route
                    path="/booking"
                    element={
                        <ProtectedRoute>
                            <SpaceBookingPage />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </ReadingListProvider>
    );
}

export default App;