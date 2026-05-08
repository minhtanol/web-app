import { Link, useLocation } from 'react-router-dom';
import { Nav } from 'react-bootstrap';

const Sidebar = ({ links, title }) => {
  const location = useLocation();

  return (
    <div className="d-flex flex-column bg-dark text-white vh-100 p-3" style={{ width: '250px' }}>
      <h5 className="text-center mb-4 fw-bold border-bottom pb-2">{title}</h5>
      <Nav className="flex-column">
        {links.map((link) => (
          <Nav.Link
            key={link.path}
            as={Link}
            to={link.path}
            className={`text-white rounded mb-1 px-3 py-2 ${
              location.pathname.startsWith(link.path) ? 'bg-primary' : ''
            }`}
          >
            {link.label}
          </Nav.Link>
        ))}
      </Nav>
      <div className="mt-auto text-center small text-muted">
        © 2026 School Video Platform
      </div>
    </div>
  );
};

export default Sidebar;