import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
      <div className="container">
        <NavLink className="navbar-brand text-light fw-semibold" to="/">
          Intern House
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <NavLink
              className="nav-link text-white-50"
              aria-current="page"
              to="/job-postings"
            >
              Job Postings
            </NavLink>
            <NavLink className="nav-link text-white-50" to="/post-job">
              Post a Job
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
