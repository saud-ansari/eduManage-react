
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);

    try {
      const response = await login({
        email,
        password,
        device_name: "EduManage React",
      });

      toast.success(`Welcome ${response.user.name}!`);

      const redirectTo =
        location.state?.from?.pathname || "/dashboard";

      navigate(redirectTo, {
        replace: true,
      });

    } catch (err) {
      const validationErrors = err.response?.data?.errors;

      const firstValidationError = validationErrors
        ? Object.values(validationErrors).flat()[0]
        : null;

      const errorMessage =
        firstValidationError ||
        err.response?.data?.message ||
        "Unable to login. Please try again.";

      toast.error(errorMessage);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">

              {/* Login Header */}
              <div className="text-center mb-4">
                <h2 className="fw-bold text-primary">
                  EduManage
                </h2>

                <p className="text-muted">
                  Sign in to your account
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit}>

                {/* Email Address */}
                <div className="mb-3">
                  <label className="form-label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    required
                    autoComplete="email"
                  />
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label className="form-label">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    required
                    autoComplete="current-password"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        aria-hidden="true"
                      />
                      Signing In...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
