const ErrorMessage = ({ message }) => (
    <div className="alert alert-danger d-flex align-items-center gap-2">
        <i className="bi bi-exclamation-triangle-fill" />
        {message || 'Something went wrong. Please try again.'}
    </div>
);

export default ErrorMessage;