import { useState } from "react";

// components
import SearchBar from "../search/SearchBar";

const Hero = (props) => {
  // Initialize the initial heroData and its modifier function
  const [heroData, setHeroData] = useState({ searchText: "" });

  // change the heroData with the value typed in the search box
  const searchTextChange = (e) => {
    setHeroData((prevState) => ({ ...prevState, searchText: e.target.value }));
  };

  const { searchText } = heroData;

  return (
    <div className="hero-div">
      <div className="find-title">
        Find the best restaurants, cafés, and bars
      </div>
      <SearchBar
        searchText={searchText}
        searchTextChange={searchTextChange}
        searchByValue={props.searchByValue}
      />
    </div>
  );
};

export default Hero;
