import { useState } from "react";

import { useQuery } from "@tanstack/react-query";

import { Link } from "react-router-dom";

import {
    Search,
    Plus,
    Eye,
    Pencil,
} from "lucide-react";

import studentService from "../../services/studentService";

function StudentList() {

    const [page, setPage] = useState(1);

    const [search, setSearch] = useState("");

    const {
        data,
        isPending,
        isError,
        error,
        isFetching,
    } = useQuery({
        queryKey: ["students", page],

        queryFn: () => studentService.getStudents(page),

        placeholderData: (previousData) => previousData,
    });

    if (isPending) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" />
                <p className="mt-2 text-muted">
                    Loading students...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center py-5">
                <h5>Unable to load students</h5>

                <p className="text-muted">
                    {error.response?.data?.message ||
                        "Please check the API connection and try again."}
                </p>
            </div>
        );
    }

    const students = data.data || [];

    const pagination = data.meta;

    const filteredStudents = students.filter((student) => {

        const searchValue = search.toLowerCase();

        return (
            student.name?.toLowerCase().includes(searchValue) ||
            student.email?.toLowerCase().includes(searchValue) ||
            student.phone?.toLowerCase().includes(searchValue)
        );

    });

    return (
        <div className="container-fluid">

            {/* Page Heading */}

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                <div>
                    <h3 className="fw-bold mb-1">
                        Student Management
                    </h3>

                    <p className="text-muted mb-0">
                        Manage student records and information.
                    </p>
                </div>

                <Link
                    to="/students/create"
                    className="btn btn-primary d-flex align-items-center gap-2"
                >
                    <Plus size={18} />
                    Add Student
                </Link>

            </div>

            {/* Student Table */}

            <div className="card border-0 shadow-sm">

                <div className="card-body">

                    {/* Search */}

                    <div className="row mb-4">

                        <div className="col-md-5">

                            <div className="input-group">

                                <span className="input-group-text bg-white">
                                    <Search size={18} />
                                </span>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search current page..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                            </div>

                        </div>

                    </div>

                    {/* Data Table */}

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-light">

                                <tr>
                                    <th>ID</th>
                                    <th>Student</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Course</th>
                                    <th>Marks</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {filteredStudents.length > 0 ? (

                                    filteredStudents.map((student) => (

                                        <tr key={student.id}>

                                            <td>{student.id}</td>

                                            <td className="fw-semibold">
                                                {student.name}
                                            </td>

                                            <td>{student.email}</td>

                                            <td>{student.phone}</td>

                                            <td>
                                                {student.course?.name || "—"}
                                            </td>

                                            <td>{student.marks}</td>

                                            <td>

                                                <div className="d-flex gap-2">

                                                    <Link
                                                        to={`/students/${student.id}`}
                                                        className="btn btn-sm btn-outline-primary"
                                                        title="View Student"
                                                    >
                                                        <Eye size={16} />
                                                    </Link>

                                                    <Link
                                                        to={`/students/${student.id}/edit`}
                                                        className="btn btn-sm btn-outline-secondary"
                                                        title="Edit Student"
                                                    >
                                                        <Pencil size={16} />
                                                    </Link>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-4 text-muted"
                                        >
                                            No students found.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                    {/* Pagination */}

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-3">

                        <small className="text-muted">
                            Showing page {pagination.current_page} of{" "}
                            {pagination.last_page}
                            {" "}({pagination.total} students)
                        </small>

                        <div className="d-flex gap-2">

                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm"
                                disabled={page <= 1 || isFetching}
                                onClick={() =>
                                    setPage((previous) => previous - 1)
                                }
                            >
                                Previous
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm"
                                disabled={
                                    page >= pagination.last_page ||
                                    isFetching
                                }
                                onClick={() =>
                                    setPage((previous) => previous + 1)
                                }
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

export default StudentList;