import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div>

      <h2>Services Page</h2>

      <Link to="web">Web Development</Link><br />
      <Link to="app">App Development</Link><br />
      <Link to="uiux">UI/UX Design</Link>

      <hr />

      <Outlet />

    </div>
  );
}

export default Services;