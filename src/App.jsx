import './App.css';

function App() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">SWAPI</h1>

      <form className="input-group mb-4">
        <span className="input-group-text">
          https://www.swapi.tech/api/
        </span>

        <input
          type="text"
          className="form-control"
          placeholder="people/1/"
        />

        <button
          className="btn btn-outline-secondary"
          type="submit"
        >
          Get info
        </button>
      </form>

      <div className="card">
        <div className="card-body"></div>
      </div>
    </div>
  );
}

export default App;