function Spinner(): JSX.Element {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
      <style>
        {'@keyframes spinner-rotate { to { transform: rotate(360deg); } }'}
      </style>
      <div
        style={{
          width: 48,
          height: 48,
          border: '4px solid rgba(0, 0, 0, 0.1)',
          borderTopColor: '#4481c3',
          borderRadius: '50%',
          animation: 'spinner-rotate 0.8s linear infinite',
        }}
        role="status"
        aria-label="Loading offers"
      />
    </div>
  );
}

export default Spinner;
