/**
 * FormContainer.jsx — Centered card wrapper for auth forms.
 *
 * Props:
 *  - title:    string     — Heading shown at top of the card
 *  - subtitle: string     — Smaller text below the title (optional)
 *  - children: ReactNode  — Form content
 */
function FormContainer({ title, subtitle = "", children }) {
  return (
    <div className="page-wrapper">
      <div className="form-card">
        {/* Card header */}
        <div className="form-header">
          <h1 className="form-title">{title}</h1>
          {subtitle && <p className="form-subtitle">{subtitle}</p>}
        </div>

        {/* Form content (inputs, buttons, links) */}
        <div className="form-body">{children}</div>
      </div>
    </div>
  );
}

export default FormContainer;