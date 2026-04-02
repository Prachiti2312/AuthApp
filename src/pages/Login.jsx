import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import FormContainer from "../components/FormContainer";
import InputField from "../components/InputField";
import Button from "../components/Button";
import Loader from "../components/Loader";
import { validateLoginForm, isFormValid } from "../utils/validation";

// Hardcoded credentials for demo purposes
const VALID_EMAIL = "test@example.com";
const VALID_PASSWORD = "123456";

/**
 * Login.jsx — Login page with email/password validation.
 * On success: stores user in localStorage and navigates to /home.
 * On failure: shows an error message below the form.
 */
function Login() {
  const navigate = useNavigate();

  // Form field state
  const [formData, setFormData] = useState({ email: "", password: "" });

  // Field-level validation errors
  const [errors, setErrors] = useState({ email: "", password: "" });

  // Auth failure message (wrong credentials)
  const [authError, setAuthError] = useState("");

  // Loading state for submit spinner
  const [loading, setLoading] = useState(false);

  /** Updates the form field and clears its error on change */
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setAuthError(""); // Clear auth error when user starts typing
  }

  /** Handles form submission */
  function handleSubmit(e) {
    e.preventDefault();

    // Run validation
    const validationErrors = validateLoginForm(formData);
    setErrors(validationErrors);

    // Stop if there are validation errors
    if (!isFormValid(validationErrors)) return;

    // Show loading spinner
    setLoading(true);

    // Simulate a network call with a short delay
    setTimeout(() => {
      setLoading(false);

      if (
        formData.email === VALID_EMAIL &&
        formData.password === VALID_PASSWORD
      ) {
        // Save logged-in user to localStorage
        const userData = { email: formData.email, firstName: "Test" };
        localStorage.setItem("authUser", JSON.stringify(userData));

        // Navigate to home
        navigate("/home");
      } else {
        // Show credential mismatch error
        setAuthError("Invalid email or password. Please try again.");
      }
    }, 1000);
  }

  return (
    <FormContainer
      title="Welcome Back"
      subtitle="Sign in to your account to continue"
    >
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="test@example.com"
          disabled={loading}
        />

        <InputField
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="••••••"
          disabled={loading}
        />

        {/* Auth error (wrong credentials) */}
        {authError && (
          <div className="alert alert-error">{authError}</div>
        )}

        {/* Loading spinner */}
        {loading && <Loader />}

        {/* Submit button — disabled while loading */}
        <Button
          text="Sign In"
          type="submit"
          disabled={loading}
          variant="primary"
        />
      </form>

      {/* Navigation links */}
      <div className="form-links">
        <Link to="/forgot-password" className="link">
          Forgot your password?
        </Link>
        <p className="form-switch">
          Don't have an account?{" "}
          <Link to="/register" className="link link-bold">
            Sign up
          </Link>
        </p>
      </div>
    </FormContainer>
  );
}

export default Login;