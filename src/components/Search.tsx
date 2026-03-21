import type { Dispatch, SetStateAction } from "react";

type Props = {
  searchTerm: string;
  setSearchTerm: Dispatch<SetStateAction<string>>;
};

const Search = ({ searchTerm, setSearchTerm }: Props) => {
  return (
    <div className="search">
      <div>
        <img src="search.svg" alt="star" />
        <input
          type="text"
          value={searchTerm}
          placeholder="Search through thousands of movies"
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
