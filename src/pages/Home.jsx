
import Button from "../components/common/Button";

function Home() {
    return (
        <div className="container py-5">

            <div className="text-center">

                <h1 className="display-5 fw-bold text-primary">
                    EduManage
                </h1>

                <p className="lead text-muted">
                    Education Management System
                </p>

                <p>
                    Manage your educational institution
                    through one unified application.
                </p>

                <Button variant="primary">
                    Explore Application
                </Button>

            </div>

        </div>
    );
}

export default Home;
