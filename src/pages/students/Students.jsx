import { useMemo, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { getStudents } from "../../services/studentService";

function Students() {

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    const {
        data,
        isLoading,
        isError,
        error,
        isFetching,
        refetch
    } = useQuery({
        queryKey: ["students", page],
        queryFn: () => getStudents(page),
        placeholderData: keepPreviousData
    });

    const students = data?.data ?? [];
    const meta = data?.meta;

    const filteredStudents = useMemo(() => {

        const searchValue = search.trim().toLowerCase();

        if (!searchValue) {
            return students;
        }

        return students.filter((student) =>
            [
                student.name,
                student.email,
                student.phone
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(searchValue)
                )
        );

    }, [students, search]);

    const handleRetry = async () => {

        try {
            await refetch();
        } catch {
            toast.error("Unable to retrieve students.");
        }
    };

    if (isLoading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2">Loading students...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="container py-4">
                <h4>Student Records</h4>

                <p className="text-danger">
                    Unable to load student records.
                </p>

                <button
                    className="btn btn-primary"
                    onClick={handleRetry}
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

                <div>
                    <h3 className="mb-1">Student Management</h3>
                    <p className="text-muted mb-0">
                        View and manage registered students.
                    </p>
                </div>

                <Link
                    to="/dashboard/students/create"
                    className="btn btn-primary"
                >
                    + Register Student
                </Link>

            </div>

            <div className="card border-0 shadow-sm">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">

                        <div>
                            <h5 className="mb-1">Student Records</h5>

                            <small className="text-muted">
                                Total Students: {meta?.total ?? students.length}
                            </small>
                        </div>

                        <div style={{ maxWidth: "300px", width: "100%" }}>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search this page..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                    </div>

                    {isFetching && (
                        <small className="text-muted">
                            Updating records...
                        </small>
                    )}

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Student Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Course</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredStudents.length > 0 ? (

                                    filteredStudents.map((student) => (

                                        <tr key={student.id}>

                                            <td>{student.id}</td>

                                            <td>
                                                {student.name}
                                            </td>

                                            <td>
                                                {student.email}
                                            </td>

                                            <td>
                                                {student.phone || "N/A"}
                                            </td>

                                            <td>
                                                {student.course?.name || "N/A"}
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/dashboard/students/${student.id}`}
                                                    className="btn btn-sm btn-outline-primary"
                                                >
                                                    View
                                                </Link>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-4 text-muted"
                                        >
                                            No students found.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-3">

                        <small className="text-muted">
                            Page {meta?.current_page ?? page} of {meta?.last_page ?? 1}
                        </small>

                        <div className="btn-group">

                            <button
                                className="btn btn-outline-secondary"
                                disabled={page <= 1 || isFetching}
                                onClick={() => setPage((current) => current - 1)}
                            >
                                Previous
                            </button>

                            <button
                                className="btn btn-outline-secondary"
                                disabled={
                                    !meta ||
                                    page >= meta.last_page ||
                                    isFetching
                                }
                                onClick={() => setPage((current) => current + 1)}
                            >
                                Next
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Students;
