
import { Link, Outlet } from "react-router-dom";

function PublicLayout() {
    return (
        <div className="min-vh-100 d-flex flex-column">

            <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
                <div className="container">

                    <Link
                        className="navbar-brand fw-bold text-primary"
                        to="/"
                    >
                        EduManage
                    </Link>

                    <div className="ms-auto d-flex gap-3 align-items-center">

                        <Link
                            className="text-dark"
                            to="/"
                        >
                            Home
                        </Link>

                        <Link
                            className="btn btn-primary btn-sm px-4"
                            to="/login"
                        >
                            Login
                        </Link>

                    </div>

                </div>
            </nav>

            <main className="flex-grow-1">
                <Outlet />
            </main>

            <footer className="bg-white border-top py-3">
                <div className="container text-center text-muted">
                    <small>
                        © {new Date().getFullYear()} EduManage.
                        All rights reserved.
                    </small>
                </div>
            </footer>

        </div>
    );
}

export default PublicLayout;
