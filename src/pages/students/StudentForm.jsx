import { useEffect, useState } from "react";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useNavigate, Link } from "react-router-dom";

import { toast } from "react-toastify";

import studentService from "../../services/studentService";

function StudentForm() {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  // Form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course_id: "",
    marks: "",
    date_of_birth: "",
    profile_image: null,
  });

  // Image preview
  const [imagePreview, setImagePreview] = useState(null);

  // Create student mutation
  const mutation = useMutation({
    mutationFn: studentService.createStudent,

    onSuccess: () => {
      toast.success("Student registered successfully!");

      queryClient.invalidateQueries({
        queryKey: ["students"],
      });

      navigate("/students");
    },

    onError: (error) => {
      const validationErrors = error.response?.data?.errors;

      const firstValidationError = validationErrors
        ? Object.values(validationErrors).flat()[0]
        : null;

      toast.error(
        firstValidationError ||
          error.response?.data?.message ||
          "Unable to register student.",
      );
    },
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((previous) => ({
      ...previous,

      [name]: name === "profile_image" ? files[0] || null : value,
    }));
  };

  // Generate image preview
  useEffect(() => {
    if (!formData.profile_image) {
      setImagePreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(formData.profile_image);

    setImagePreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [formData.profile_image]);

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const studentData = new FormData();

    studentData.append("name", formData.name);

    studentData.append("email", formData.email);

    studentData.append("phone", formData.phone);

    studentData.append("course_id", formData.course_id);

    studentData.append("marks", formData.marks);

    if (formData.date_of_birth) {
      studentData.append("date_of_birth", formData.date_of_birth);
    }

    if (formData.profile_image) {
      studentData.append("profile_image", formData.profile_image);
    }

    mutation.mutate(studentData);
  };

  return (
    <div className="container-fluid">
      {/* Page Heading */}

      <div className="mb-4">
        <h3 className="fw-bold">Register Student</h3>

        <p className="text-muted">Enter the student information below.</p>
      </div>

      {/* Registration Form */}

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {/* Student Name */}

              <div className="col-md-6">
                <label className="form-label">Student Name</label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter student name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}

              <div className="col-md-6">
                <label className="form-label">Email Address</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone */}

              <div className="col-md-6">
                <label className="form-label">Phone</label>

                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Course */}

              <div className="col-md-6">
                <label className="form-label">Select Course</label>

                <select
                  name="course_id"
                  className="form-select"
                  value={formData.course_id}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select a course
                  </option>

                  <option value="1">PHP</option>

                  <option value="2">Laravel</option>

                  <option value="3">Python</option>
                </select>
              </div>

              {/* Marks */}

              <div className="col-md-6">
                <label className="form-label">Marks</label>

                <input
                  type="number"
                  name="marks"
                  className="form-control"
                  placeholder="Enter marks"
                  value={formData.marks}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Date of Birth */}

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

              {/* Profile Image */}

              <div className="col-md-6">
                <label className="form-label">Profile Image</label>

                <input
                  type="file"
                  name="profile_image"
                  className="form-control"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleChange}
                />

                <small className="text-muted">
                  Allowed: JPG, JPEG, PNG, WEBP. Maximum size: 2 MB.
                </small>
              </div>

              {/* Image Preview */}

              {imagePreview && (
                <div className="col-12">
                  <label className="form-label">Image Preview</label>

                  <div>
                    <img
                      src={imagePreview}
                      alt="Selected student profile"
                      className="rounded border"
                      style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Form Actions */}

            <div className="d-flex gap-2 mt-4">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Registering..." : "Register Student"}
              </button>

              <Link to="/students" className="btn btn-light">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StudentForm;
