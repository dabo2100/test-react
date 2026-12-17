import { Link } from "react-router";

export default function MainHeader() {
  return (
    <header className="mainHeader">
      <h1>Logo</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
