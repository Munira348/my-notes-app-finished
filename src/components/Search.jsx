import { FaSearch, FaHeart } from "react-icons/fa";
import { useRef, useState } from "react";
import ResultModal from "./ResultModal.jsx";

function Search({ notes, onSelect }) {
  const [inputValue, setInputValue] = useState("");
  const [filteredNotes, setFilteredNotes] = useState([]);
  const modal = useRef();
  function handleInputValue(event) {
    setInputValue(event.target.value.trim());
  }
  function handleSearch() {
    setFilteredNotes(() => {
      const updatedNotes = [
        ...notes.filter((note) =>
          note.title.includes(inputValue.toLowerCase())
        ),
      ];
      return updatedNotes;
    });
    modal.current.open();
  }
  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      setFilteredNotes(() => {
        const updatedNotes = [
          ...notes.filter((note) =>
            note.title.includes(inputValue.toLowerCase())
          ),
        ];
        return updatedNotes;
      });
      modal.current.open();
    }
  }
  function handleSearchByFavourites() {
    setFilteredNotes(() => {
      const updatedNotes = notes.filter((note) => note.isFavourite === true);
      return updatedNotes;
    });
    modal.current.open();
  }
  return (
    <>
      <ResultModal onSelect={onSelect} ref={modal} data={filteredNotes} />
      <div className="w-full h-1/5 bg-yellow-100 px-24 flex items-center justify-center gap-8">
        <section className="flex items-center flex-1 gap-2 relative">
          <input
            onKeyDown={handleKeyDown}
            value={inputValue}
            onChange={(event) => handleInputValue(event)}
            type="text"
            className="flex-1 py-3 px-6 font-semibold rounded-lg bg-blue-100 outline-none"
          />
          <button
            onClick={handleSearch}
            className="text-xl outline-none cursor-pointer absolute right-4"
          >
            <FaSearch />
          </button>
        </section>
        <section>
          <button
            onClick={handleSearchByFavourites}
            className="outline-none text-red-600 text-3xl cursor-pointer"
          >
            <FaHeart />
          </button>
        </section>
      </div>
    </>
  );
}

export default Search;
