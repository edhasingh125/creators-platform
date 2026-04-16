import { Link } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user, setUser } = useAuth(); // ✅ INSIDE component

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <h1 style={logoStyle}>
          <Link to="/" style={linkStyle}>
            FitTracker
          </Link>
        </h1>

        {/* Navigation Links */}
        <nav>
          <Link to="/" style={navLinkStyle}>Home</Link>

          {!user ? (
            <>
              <Link to="/login" style={navLinkStyle}>Login</Link>
              <Link to="/register" style={navLinkStyle}>Register</Link>
            </>
          ) : (
            <>
              <span style={{ marginLeft: '2rem' }}>
                {user.name}
              </span>
              <button onClick={handleLogout} style={logoutButtonStyle}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

// Styles
const headerStyle = {
  backgroundColor: '#333',
  color: 'white',
  padding: '1rem 0',
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 2rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const logoStyle = {
  margin: 0,
  fontSize: '1.5rem',
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
};

const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  marginLeft: '2rem',
};

const logoutButtonStyle = {
  marginLeft: '2rem',
  padding: '0.4rem 1rem',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
};

export default Header;