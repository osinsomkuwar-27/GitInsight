/**
 * components/SearchBar.jsx
 * Username input + search trigger with terminal-style aesthetics
 */
import { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) onSearch(trimmed);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit(e);
  };

  return (
    <div className="search-bar-wrapper">
      <div className="search-prompt">
        <span className="prompt-symbol">$</span>
        <span className="prompt-text">gitinsight analyze</span>
        <span className="prompt-cursor" />
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <span className="input-prefix">--user=</span>
          <input
            type="text"
            className="search-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="torvalds"
            autoComplete="off"
            spellCheck="false"
            autoFocus
            aria-label="GitHub username"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className={`search-btn ${loading ? "search-btn--loading" : ""}`}
          disabled={loading || !input.trim()}
          aria-label="Analyze profile"
        >
          {loading ? (
            <>
              <span className="spinner" />
              <span>FETCHING...</span>
            </>
          ) : (
            <>
              <span className="btn-arrow">▶</span>
              <span>ANALYZE</span>
            </>
          )}
        </button>
      </form>

      <p className="search-hint">
        Enter any GitHub username to analyze their profile and repositories
      </p>
    </div>
  );
}