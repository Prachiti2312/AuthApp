/**
 * Loader.jsx — A simple CSS spinner shown during async operations.
 * Rendered inline inside the form when `loading` state is true.
 */
function Loader() {
  return (
    <div className="loader-wrapper" aria-label="Loading...">
      <div className="spinner"></div>
      <span className="loader-text">Please wait...</span>
    </div>
  );
}

export default Loader;