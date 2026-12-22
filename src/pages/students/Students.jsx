import { useEffect, useState } from "react";

import { useQuery } from "@tanstack/react-query";

import { Link } from "react-router-dom";

import { Search, Plus, Eye, Pencil, X } from "lucide-react";

import studentService from "../../services/studentService";

function StudentList() {
  // Current pagination page
  const [page, setPage] = useState(1);

  // Search input value
  const [search, setSearch] = useState("");

  // Debounced search value
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch students
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: ["students", page, debouncedSearch],

    queryFn: () => studentService.getStudents(page, debouncedSearch),

    placeholderData: (previousData) => previousData,
  });

  // Initial loading state
  if (isPending) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />

        <p className="mt-2 text-muted">Loading students...</p>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="text-center py-5">
        <h5>Unable to load students</h5>

        <p className="text-muted">
          {error.response?.data?.message ||
            "Please check the API connection and try again."}
        </p>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => refetch()}
        >
          Try Again
        </button>
      </div>
    );
  }

  // Extract API response
  const students = data?.data ?? [];

  const pagination = data?.meta;

  return (
    <div className="container-fluid">
      {/* Page Heading */}

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Student Management</h3>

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

      {/* Student Table Card */}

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
                  placeholder="Search students..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);

                    setPage(1);
                  }}
                />

                {search && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => {
                      setSearch("");

                      setPage(1);
                    }}
                    title="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Fetching Indicator */}

          {isFetching && (
            <div className="small text-primary mb-3">
              Updating student records...
            </div>
          )}

          {/* Student Table */}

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
                {students.length > 0 ? (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>

                      <td className="fw-semibold">{student.name}</td>

                      <td>{student.email}</td>

                      <td>{student.phone}</td>

                      <td>{student.course?.name || "—"}</td>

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
                    <td colSpan="7" className="text-center py-4 text-muted">
                      {debouncedSearch
                        ? "No matching students found."
                        : "No students available."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-3">
            <div>
              <small className="text-muted">
                Showing {pagination?.from ?? 0} to {pagination?.to ?? 0} of{" "}
                {pagination?.total ?? 0} students
              </small>

              {isPlaceholderData && (
                <div className="small text-primary">Updating results...</div>
              )}
            </div>

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                disabled={page <= 1 || isFetching || isPlaceholderData}
                onClick={() => {
                  setPage((previous) => previous - 1);
                }}
              >
                Previous
              </button>

              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                disabled={
                  !pagination ||
                  page >= pagination.last_page ||
                  isFetching ||
                  isPlaceholderData
                }
                onClick={() => {
                  setPage((previous) => previous + 1);
                }}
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
