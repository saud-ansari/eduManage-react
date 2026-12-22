import { useEffect, useState } from "react";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { Link, useNavigate, useParams } from "react-router-dom";

import { toast } from "react-toastify";

import { ArrowLeft, Save, UserRound } from "lucide-react";

import studentService from "../../services/studentService";

function StudentEdit() {
  // Retrieve student ID from URL
  const { id } = useParams();

  const navigate = useNavigate();

  const queryClient = useQueryClient();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course_id: "",
    marks: "",
    date_of_birth: "",
  });

  // Selected replacement image
  const [selectedImage, setSelectedImage] = useState(null);

  // Local image preview URL
  const [previewUrl, setPreviewUrl] = useState(null);

  // Fetch existing student information
  const {
    data: student,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["student", id],
    queryFn: () => studentService.getStudent(id),
    enabled: Boolean(id),
  });

  // Populate form after receiving student data
  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || "",
        email: student.email || "",
        phone: student.phone || "",
        course_id: student.course_id || "",
        marks: student.marks ?? "",
        date_of_birth: student.date_of_birth || "",
      });
    }
  }, [student]);

  // Generate and clean up local image preview
  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedImage);

    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedImage]);

  // Update student mutation
  const updateMutation = useMutation({
    mutationFn: (data) => studentService.updateStudent(id, data),

    onSuccess: async () => {
      toast.success("Student updated successfully!");

      // Refresh student list and individual student cache
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["students"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["student", id],
        }),
      ]);

      // Navigate to updated student details
      navigate(`/students/${id}`);
    },

    onError: (error) => {
      const validationErrors = error.response?.data?.errors;

      const message = validationErrors
        ? Object.values(validationErrors)[0][0]
        : error.response?.data?.message || "Unable to update student.";

      toast.error(message);
    },
  });

  // Handle text and select inputs
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (event) => {
    const file = event.target.files?.[0] || null;

    setSelectedImage(file);
  };

  // Submit updated student information
  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData();

    data.append("_method", "PUT");

    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("course_id", formData.course_id);
    data.append("marks", formData.marks);
    data.append("date_of_birth", formData.date_of_birth);

    // Append replacement image only when selected
    if (selectedImage) {
      data.append("profile_image", selectedImage);
    }

    updateMutation.mutate(data);
  };

  // Loading state
  if (isPending) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />

        <p className="text-muted mt-2">Loading student information...</p>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="text-center py-5">
        <h5>Unable to Load Student</h5>

        <p className="text-muted">
          {error.response?.data?.message ||
            "Unable to retrieve student information."}
        </p>

        <Link to="/students" className="btn btn-outline-secondary">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      {/* Page Header */}

      <div className="mb-4">
        <Link
          to={`/students/${id}`}
          className="text-decoration-none text-muted d-inline-flex align-items-center gap-2 mb-2"
        >
          <ArrowLeft size={17} />
          Back to Student Details
        </Link>

        <h3 className="fw-bold mb-1">Edit Student</h3>

        <p className="text-muted mb-0">
          Update student information and profile image.
        </p>
      </div>

      {/* Edit Form */}

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            {/* Profile Image */}

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Student Profile Image
              </label>

              <div className="d-flex align-items-center gap-3 mb-3">
                {previewUrl || student.profile_image ? (
                  <img
                    src={previewUrl || student.profile_image}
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
                      width: "100px",
                      height: "100px",
                    }}
                  >
                    <UserRound size={38} />
                  </div>
                )}

                <div>
                  <p className="mb-1 fw-medium">
                    {selectedImage
                      ? "New image selected"
                      : "Current profile image"}
                  </p>

                  <small className="text-muted">
                    Select a new image to replace the existing one.
                  </small>
                </div>
              </div>

              <input
                type="file"
                className="form-control"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
              />

              <small className="text-muted">
                Accepted formats: JPG, JPEG, PNG and WEBP. Maximum size: 2 MB.
              </small>
            </div>

            <hr />

            {/* Personal Information */}

            <h5 className="fw-semibold mb-3">Personal Information</h5>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Full Name</label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email Address</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Phone Number</label>

                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Date of Birth</label>

                <input
                  type="date"
                  name="date_of_birth"
                  className="form-control"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                />
              </div>
            </div>

            <hr className="my-4" />

            {/* Academic Information */}

            <h5 className="fw-semibold mb-3">Academic Information</h5>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Course</label>

                <select
                  name="course_id"
                  className="form-select"
                  value={formData.course_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Course</option>

                  <option value="1">PHP</option>

                  <option value="2">Laravel</option>

                  <option value="3">Python</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Marks</label>

                <input
                  type="number"
                  name="marks"
                  className="form-control"
                  value={formData.marks}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Form Actions */}

            <div className="d-flex justify-content-end gap-2 mt-4">
              <Link
                to={`/students/${id}`}
                className="btn btn-outline-secondary"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save size={17} className="me-2" />
                    Update Student
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StudentEdit;
