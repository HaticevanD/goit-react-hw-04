import { useState } from "react";
import css from "./SearchBar.module.css";
import toast from "react-hot-toast";

function SearchBar({ onSubmit }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (evt) => {
    evt.preventDefault();

    const trimmedValue = inputValue.trim();
    if (!trimmedValue) {
      toast.error("Please enter a query!");
      return;
    }
    onSubmit(trimmedValue);
    setInputValue("");
  };

  return (
    <header className={css.header}>
      <form className={css.form} onSubmit={handleSubmit}>
        <input
          className={css.input}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          value={inputValue}
          onChange={(evt) => setInputValue(evt.target.value)}
        />
        <button type="submit" className={css.searchBtn}>
          Search
        </button>
      </form>
    </header>
  );
}
export default SearchBar;
