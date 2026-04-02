/**
 * InputField.jsx — Reusable labeled input component.
 *
 * Props:
 *  - label:       string  — Label text shown above the input
 *  - type:        string  — Input type (text, email, password, etc.)
 *  - name:        string  — Input name attribute
 *  - value:       string  — Controlled value
 *  - onChange:    func    — Change handler
 *  - error:       string  — Error message (shown in red below input)
 *  - placeholder: string  — Placeholder text (optional)
 *  - disabled:    bool    — Disables the input (optional)
 */
function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  error = "",
  placeholder = "",
  disabled = false,
}) {
  return (
    <div className="input-group">
      {/* Label */}
      <label htmlFor={name} className="input-label">
        {label}
      </label>

      {/* Input */}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`input-field ${error ? "input-error" : ""}`}
        autoComplete="off"
      />

      {/* Field-level error message */}
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

export default InputField;