import './spinner.css';

function Spinner(): JSX.Element {
  return (
    <div className="spinner">
      <div
        className="spinner__circle"
        role="status"
        aria-label="Loading offers"
      />
    </div>
  );
}

export default Spinner;
