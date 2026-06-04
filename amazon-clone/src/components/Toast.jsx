function Toast({
  message,
  show
}) {
  if (!show) return null;

  return (
    <div className="toast show">
      {message}
    </div>
  );
}

export default Toast;