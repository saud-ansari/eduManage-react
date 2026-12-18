import {
    Users,
    BookOpen,
    GraduationCap,
    ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Dashboard() {

    const { user } = useAuth();

    const modules = [

        {
            title: "Student Management",

            description:
                "Manage student records, profiles and academic information.",

            path: "/students",

            icon: Users
        },

        {
            title: "Course Management",

            description:
                "View available courses and their details.",

            path: "/courses",

            icon: BookOpen
        },

        {
            title: "Teacher Management",

            description:
                "Explore teacher profiles and assigned courses.",

            path: "/teachers",

            icon: GraduationCap
        }

    ];

    return (

        <div>

            {/* Welcome Section */}
            <div className="mb-4">

                <h3 className="fw-bold">
                    Welcome, {user?.name}
                </h3>

                <p className="text-muted">
                    Manage your education operations from one place.
                </p>

            </div>

            {/* Module Cards */}
            <div className="row g-4">

                {modules.map((module) => {

                    const Icon = module.icon;

                    return (

                        <div
                            className="col-12 col-md-6 col-xl-4"
                            key={module.path}
                        >

                            <div className="card h-100 border-0 shadow-sm">

                                <div className="card-body p-4">

                                    <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-3 d-inline-flex mb-3">

                                        <Icon size={26} />

                                    </div>

                                    <h5 className="fw-bold">
                                        {module.title}
                                    </h5>

                                    <p className="text-muted">
                                        {module.description}
                                    </p>

                                    <Link
                                        to={module.path}
                                        className="text-decoration-none fw-semibold d-inline-flex align-items-center gap-2"
                                    >

                                        Open Module

                                        <ArrowRight size={17} />

                                    </Link>

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    );

}

export default Dashboard;