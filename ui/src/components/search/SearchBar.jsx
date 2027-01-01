// SearchBar component
export default ({ searchText, searchTextChange, searchByValue }) => {

  function handleFormAction(formData) {
    searchByValue(String(formData.get("search")));
  }

  return (
    <form className="search-bar" action={handleFormAction}>
      <input
        name="search"
        className="search-box"
        type="text"
        value={searchText}
        onChange={searchTextChange}
        placeholder="Search restaurants by name, cuisines etc."
      />
      <i className="fa fa-search search-icon"></i>

      <button className="btn search-btn"> search </button>
    </form>
  );
};
