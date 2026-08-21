import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Products from "./pages/Products";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* First page */}
                <Route path="/" element={<Navigate to="/register" replace />} />

                {/* Public pages */}

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                {/* Protected page */}

                <Route
                    path="/products"
                    element={
                        <ProtectedRoute>
                            <Products />
                        </ProtectedRoute>
                    }
                />

                {/* Unknown URL */}

                <Route path="*" element={<Navigate to="/register" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
