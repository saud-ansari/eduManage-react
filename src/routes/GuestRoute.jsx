import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Loader from "../components/common/Loader";

function GuestRoute() {

    const {
        status,
        retrySession
    } = useAuth();

    if (status === "checking") {

        return (
            <Loader message="Checking authentication..." />
        );

    }

    if (status === "error") {

        return (

            <div className="container py-5 text-center">

                <h4>Unable to verify your session</h4>

                <button
                    className="btn btn-primary"
                    onClick={retrySession}
                >
                    Retry
                </button>

            </div>

        );

    }

    if (status === "authenticated") {

        return (
            <Navigate
                to="/dashboard"
                replace
            />
        );

    }

    return <Outlet />;
}

export default GuestRoute;