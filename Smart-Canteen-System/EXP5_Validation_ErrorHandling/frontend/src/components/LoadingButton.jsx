function LoadingButton({ loading, loadingText = 'Submitting...', children, className = 'btn btn-primary', ...props }) {
  return (
    <button
      type="submit"
      className={className}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <span className="spinner" aria-hidden="true" />}
      {loading ? loadingText : children}
    </button>
  );
}

export default LoadingButton;
