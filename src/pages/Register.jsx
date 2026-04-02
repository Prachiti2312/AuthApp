import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import FormContainer from "../components/FormContainer";
import InputField from "../components/InputField";
import Button from "../components/Button";
import Loader from "../components/Loader";
import { validateRegisterForm, isFormValid } from "../utils/validation";

/**
 * Register.jsx — Registration form with field-level validation.
 * On success: shows a success message, then redirects to /login.
 */
function Register() {
  const navigate = useNavigate();

  // Form field state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  // Field-level errors
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  // Loading state
  const [loading, setLoading] = useState(false);

  // Success message state
  const [successMsg, setSuccessMsg] = useState("");

  /** Updates field and clears its individual error */
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  /** Handles form submission */
  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateRegisterForm(formData);
    setErrors(validationErrors);

    if (!isFormValid(validationErrors)) return;

    setLoading(true);

    // Simulate async registration call
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg("🎉 Registration successful! Redirecting to login...");

      // Redirect to login after a short delay
      setTimeout(() => {
        navigate("/login");
      }, 1800);
    }, 1000);
  }

  return (
    <FormContainer
      title="Create Account"
      subtitle="Fill in the details below to get started"
    >
      <form onSubmit={handleSubmit} noValidate>
        {/* Name row — side by side on larger screens */}
        <div className="input-row">
          <InputField
            label="First Name"
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            error={errors.firstName}
            placeholder="Jane"
            disabled={loading}
          />
          <InputField
            label="Last Name"
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            error={errors.lastName}
            placeholder="Doe"
            disabled={loading}
          />
        </div>

        <InputField
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="jane@example.com"
          disabled={loading}
        />

        <InputField
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Min. 6 characters"
          disabled={loading}
        />

        {/* Success message */}
        {successMsg && (
          <div className="alert alert-success">{successMsg}</div>
        )}

        {/* Loader */}
        {loading && <Loader />}

        <Button
          text="Create Account"
          type="submit"
          disabled={loading}
          variant="primary"
        />
      </form>

      <div className="form-links">
        <p className="form-switch">
          Already have an account?{" "}
          <Link to="/login" className="link link-bold">
            Sign in
          </Link>
        </p>
      </div>
    </FormContainer>
  );
}

export default Register;