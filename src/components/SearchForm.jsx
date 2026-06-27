function SearchForm() {
  return (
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
  );
}

export default SearchForm;