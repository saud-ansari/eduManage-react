import { useQuery } from "@tanstack/react-query";
import { getStudents } from "../../services/studentService";

function StudentQueryDemo() {

    const {
        data,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ["students"],
        queryFn: () => getStudents(1)
    });

    if (isLoading) {
        return <p>Loading students...</p>;
    }

    if (isError) {
        return (
            <div>
                <p>Unable to load students.</p>
                <button
                    className="btn btn-primary"
                    onClick={() => refetch()}
                >
                    Retry
                </button>
            </div>
        );
    }

    const students = data?.data ?? [];

    return (
        <div className="container mt-4">
            <h3>Students</h3>

            {students.map((student) => (
                <div key={student.id} className="card mb-2 p-3">
                    <h5>{student.name}</h5>
                    <p>{student.email}</p>
                </div>
            ))}
        </div>
    );
}

export default StudentQueryDemo;
