import { useState } from "react";
import { Link } from "react-router-dom";
import FormContainer from "../components/FormContainer";
import InputField from "../components/InputField";
import Button from "../components/Button";
import Loader from "../components/Loader";
import { validateEmail } from "../utils/validation";

/**
 * ForgotPassword.jsx — Forgot password page.
 * User enters their email and receives a mocked "reset link sent" message.
 */
function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  /** Handles email input change */
  function handleChange(e) {
    setEmail(e.target.value);
    setEmailError(""); // Clear error on change
    setSuccessMsg("");  // Clear success if user edits
  }

  /** Handles form submission */
  function handleSubmit(e) {
    e.preventDefault();

    // Validate email
    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      return;
    }

    setLoading(true);

    // Simulate sending reset email
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg(
        "✉️ Password reset link has been sent. Please check your inbox."
      );
    }, 1000);
  }

  return (
    <FormContainer
      title="Forgot Password"
      subtitle="Enter your email and we'll send you a reset link"
    >
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Email Address"
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          error={emailError}
          placeholder="you@example.com"
          disabled={loading}
        />

        {/* Success message */}
        {successMsg && (
          <div className="alert alert-success">{successMsg}</div>
        )}

        {/* Loader */}
        {loading && <Loader />}

        <Button
          text="Send Reset Link"
          type="submit"
          disabled={loading}
          variant="primary"
        />
      </form>

      <div className="form-links">
        <p className="form-switch">
          Remembered your password?{" "}
          <Link to="/login" className="link link-bold">
            Back to Sign In
          </Link>
        </p>
      </div>
    </FormContainer>
  );
}

export default ForgotPassword;