function SuccessMessage({ message }) {
  if (!message) return null;
  return (
    <div className="alert alert-success" role="status">
      <strong>Success:</strong> {message}
    </div>
  );
}

export default SuccessMessage;
