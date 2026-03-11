/**
 * App.jsx – Root application component
 * Renders the app shell and the Home page
 */
import Home from "./pages/Home";
import "./styles/app.css";

export default function App() {
  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <Home />
      <footer className="app-footer">
        <span>GitInsight</span>
        <span className="footer-sep">·</span>
        <span>Built with React + Node.js</span>
        <span className="footer-sep">·</span>
        <a
          href="https://docs.github.com/en/rest"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub REST API
        </a>
      </footer>
    </>
  );
}