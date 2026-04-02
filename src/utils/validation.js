/**
 * validation.js — Reusable form validation helpers.
 * Each function returns an error string if invalid, or "" if valid.
 */

/** Checks that a value is not empty */
export function validateRequired(value, fieldName = "This field") {
  if (!value || value.trim() === "") {
    return `${fieldName} is required.`;
  }
  return "";
}

/** Checks that an email is in valid format */
export function validateEmail(email) {
  if (!email || email.trim() === "") return "Email is required.";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Please enter a valid email address.";
  return "";
}

/** Checks that a password meets minimum length */
export function validatePassword(password) {
  if (!password || password.trim() === "") return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  return "";
}

/**
 * Validates the entire login form.
 * Returns an object: { email: "...", password: "..." }
 * Empty string = no error for that field.
 */
export function validateLoginForm({ email, password }) {
  return {
    email: validateEmail(email),
    password: validatePassword(password),
  };
}

/**
 * Validates the entire registration form.
 * Returns an object with errors for each field.
 */
export function validateRegisterForm({ firstName, lastName, email, password }) {
  return {
    firstName: validateRequired(firstName, "First name"),
    lastName: validateRequired(lastName, "Last name"),
    email: validateEmail(email),
    password: validatePassword(password),
  };
}

/**
 * Helper — returns true if an errors object has no error strings.
 * Usage: if (isFormValid(errors)) { ... }
 */
export function isFormValid(errors) {
  return Object.values(errors).every((msg) => msg === "");
}