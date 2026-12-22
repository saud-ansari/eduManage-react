import { useQuery } from "@tanstack/react-query";
import { Edit } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import {
    ArrowLeft,
    UserRound,
    Mail,
    Phone,
    BookOpen,
    CalendarDays,
    Award,
} from "lucide-react";

import studentService from "../../services/studentService";

function StudentDetails() {
    // Retrieve student ID from URL
    const { id } = useParams();

    // Fetch individual student
    const {
        data: student,
        isPending,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ["student", id],

        queryFn: () => studentService.getStudent(id),

        enabled: Boolean(id),
    });

    // Format date
    const formatDate = (date) => {
        if (!date) {
            return "Not provided";
        }

        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    // Loading state
    if (isPending) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" />

                <p className="mt-2 text-muted">Loading student details...</p>
            </div>
        );
    }

    // Error state
    if (isError) {
        const status = error.response?.status;

        const message =
            status === 404
                ? "Student record not found."
                : error.response?.data?.message || "Unable to load student details.";

        return (
            <div className="text-center py-5">
                <h5>
                    {status === 404 ? "Student Not Found" : "Unable to Load Student"}
                </h5>

                <p className="text-muted">{message}</p>

                <div className="d-flex justify-content-center gap-2">
                    <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => refetch()}
                    >
                        Try Again
                    </button>

                    <Link to="/students" className="btn btn-outline-secondary btn-sm">
                        Back to Students
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            {/* Page Header */}

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <Link
                        to="/students"
                        className="text-decoration-none text-muted d-inline-flex align-items-center gap-2 mb-2"
                    >
                        <ArrowLeft size={17} />
                        Back to Students
                    </Link>

                    <h3 className="fw-bold mb-1">Student Details</h3>

                    <p className="text-muted mb-0">View complete student information.</p>
                </div>
                <Link
                    to={`/students/${student.id}/edit`}
                    className="btn btn-primary d-inline-flex align-items-center gap-2"
                >
                    <Edit size={16} />
                    Edit Student
                </Link>

            </div>

            {/* Student Profile */}

            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    {/* Student Header */}

                    <div className="d-flex align-items-center gap-3 mb-4">
                        {student.profile_image ? (
                            <img
                                src={student.profile_image}
                                alt={student.name}
                                className="rounded-circle"
                                style={{
                                    width: "100px",
                                    height: "100px",
                                    objectFit: "cover",
                                }}
                            />
                        ) : (
                            <div
                                className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center"
                                style={{
                                    width: "65px",
                                    height: "65px",
                                }}
                            >
                                <UserRound size={32} />
                            </div>
                        )}

                        <div>
                            <h4 className="fw-bold mb-1">{student.name}</h4>

                            <p className="text-muted mb-0">Student ID: {student.id}</p>
                        </div>
                    </div>

                    <hr />

                    {/* Personal Information */}

                    <h5 className="fw-semibold mb-3">Personal Information</h5>

                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="d-flex align-items-start gap-3">
                                <Mail size={20} className="text-primary mt-1" />

                                <div>
                                    <small className="text-muted">Email Address</small>

                                    <p className="mb-0 fw-medium">
                                        {student.email || "Not provided"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="d-flex align-items-start gap-3">
                                <Phone size={20} className="text-primary mt-1" />

                                <div>
                                    <small className="text-muted">Phone Number</small>

                                    <p className="mb-0 fw-medium">
                                        {student.phone || "Not provided"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="d-flex align-items-start gap-3">
                                <CalendarDays size={20} className="text-primary mt-1" />

                                <div>
                                    <small className="text-muted">Date of Birth</small>

                                    <p className="mb-0 fw-medium">
                                        {formatDate(student.date_of_birth)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <hr className="my-4" />

                    {/* Academic Information */}

                    <h5 className="fw-semibold mb-3">Academic Information</h5>

                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="d-flex align-items-start gap-3">
                                <BookOpen size={20} className="text-primary mt-1" />

                                <div>
                                    <small className="text-muted">Enrolled Course</small>

                                    <p className="mb-0 fw-medium">
                                        {student.course?.name || "Not assigned"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="d-flex align-items-start gap-3">
                                <Award size={20} className="text-primary mt-1" />

                                <div>
                                    <small className="text-muted">Marks</small>

                                    <p className="mb-0 fw-medium">
                                        {student.marks ?? "Not available"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentDetails;
