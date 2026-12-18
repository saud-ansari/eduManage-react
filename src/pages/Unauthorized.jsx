import { Link } from "react-router-dom";

function Unauthorized() {

    return (

        <div className="container py-5 text-center">

            <h1 className="display-4 fw-bold text-danger">
                403
            </h1>

            <h3>Access Denied</h3>

            <p className="text-muted">
                You do not have permission to access this page.
            </p>

            <Link
                to="/dashboard"
                className="btn btn-primary"
            >
                Return to Dashboard
            </Link>

        </div>

    );

}

export default Unauthorized;