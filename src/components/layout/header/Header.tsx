import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="header">
      <h1>
        <Link to="/addproduct">Add</Link>
      </h1>
      <h1>
        <Link to="/listproduct">List</Link>
      </h1>
    </div>
  );
};

export default Header;
