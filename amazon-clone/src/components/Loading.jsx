function Loading() {
  return (
    <div className="skeleton-grid">
      {[...Array(8)].map(
        (_, index) => (
          <div
            key={index}
            className="skeleton-card"
          />
        )
      )}
    </div>
  );
}

export default Loading;