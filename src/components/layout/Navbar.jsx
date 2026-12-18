import { useState } from "react";

import { useAuth } from "../../context/AuthContext";

import {
    GraduationCap,
    UserRound,
    LogOut
} from "lucide-react";

import { toast } from "react-toastify";

function Navbar() {

    const { user, logout } = useAuth();

    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {

        if (loggingOut) return;

        try {

            setLoggingOut(true);

            await logout();

            toast.success("Logged out successfully!");

        } catch (error) {

            // AuthContext clears local credentials
            // in its finally block, even if API logout fails.

            toast.warning(
                "Logged out locally, but server token revocation could not be confirmed."
            );

        } finally {

            setLoggingOut(false);

        }
    };

    return (

        <nav className="navbar bg-white border-bottom px-4 py-3">

            <div className="container-fluid">

                {/* Application Branding */}
                <div className="d-flex align-items-center gap-2">

                    <GraduationCap
                        size={30}
                        className="text-primary"
                    />

                    <span className="navbar-brand fw-bold mb-0">
                        EduManage
                    </span>

                </div>

                {/* User Information */}
                <div className="d-flex align-items-center gap-3">

                    <div className="text-end d-none d-sm-block">

                        <div className="fw-semibold">
                            {user?.name}
                        </div>

                        <small className="text-muted text-capitalize">
                            {user?.role}
                        </small>

                    </div>

                    <div className="rounded-circle bg-light p-2">

                        <UserRound size={22} />

                    </div>

                    <button
                        className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >

                        <LogOut size={16} />

                        {loggingOut
                            ? "Logging out..."
                            : "Logout"
                        }

                    </button>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;