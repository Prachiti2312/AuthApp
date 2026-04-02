/**
 * Button.jsx — Reusable button component.
 *
 * Props:
 *  - text:     string  — Button label text
 *  - onClick:  func    — Click handler (optional, defaults to undefined)
 *  - type:     string  — Button type: "button", "submit", "reset"
 *  - disabled: bool    — Disables the button
 *  - variant:  string  — "primary" (default) | "secondary" | "danger"
 *  - fullWidth:bool    — Makes button 100% wide
 */
function Button({
  text,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  fullWidth = true,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${fullWidth ? "btn-full" : ""}`}
    >
      {text}
    </button>
  );
}

export default Button;