import { Link } from "@tanstack/react-router";
import { Group, Button } from "@mantine/core";
import "../styles/Navbar.css";

export const NavBar = () => {
  return (
    <div className="navbar">
      <Group >
        <Button component={Link} to="/" variant="light" className="nav-btn">
          Home
        </Button>
        <Button component={Link} to="/register" variant="light" className="nav-btn">
          Register
        </Button>
        <Button component={Link} to="/login" variant="light" className="nav-btn">
          Login
        </Button>
      </Group>
    </div>
  );
};
