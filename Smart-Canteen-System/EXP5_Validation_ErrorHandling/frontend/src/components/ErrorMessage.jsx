function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <div className="alert alert-error" role="alert">
      <strong>Error:</strong> {message}
    </div>
  );
}

export default ErrorMessage;
