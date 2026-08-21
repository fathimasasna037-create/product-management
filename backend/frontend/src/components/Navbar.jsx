import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const handleLogout = async () => {
        await logout();

        navigate("/login");
    };

    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <div
                    className="flex cursor-pointer items-center gap-3"
                    onClick={() => navigate("/products")}
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
                        🛍️
                    </div>

                    <div>
                        <h1 className="font-bold text-gray-800">
                            Product Manager
                        </h1>

                        <p className="text-xs text-gray-500">
                            Management System
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-semibold text-gray-800">
                            {user?.name}
                        </p>

                        <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}
