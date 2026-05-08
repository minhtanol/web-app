import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Button, Offcanvas, Nav } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';

const StudentLayout = () => {
  const [show, setShow] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebar = (
    <div className="d-flex flex-column bg-dark text-white h-100 p-3">
      <h5 className="text-center mb-4 fw-bold border-bottom pb-2">Student</h5>
      <Nav className="flex-column">
        <Nav.Link href="/student/videos" className="text-white" onClick={() => setShow(false)}>My Videos</Nav.Link>
        <Nav.Link href="/student/evaluations" className="text-white" onClick={() => setShow(false)}>My Evaluations</Nav.Link>
      </Nav>
      <div className="mt-auto">
        <Button variant="outline-light" size="sm" onClick={handleLogout}>Logout</Button>
      </div>
    </div>
  );

  return (
    <div className="d-flex">
      <div className="d-none d-md-block" style={{ width: 250, minHeight: '100vh' }}>
        {sidebar}
      </div>
      <Offcanvas show={show} onHide={() => setShow(false)} className="d-md-none bg-dark text-white" style={{ width: 250 }}>
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title>Student</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          {sidebar}
        </Offcanvas.Body>
      </Offcanvas>
      <div className="flex-grow-1">
        <header className="bg-white shadow-sm p-3 d-flex align-items-center justify-content-between sticky-top">
          <Button variant="outline-dark" className="d-md-none" onClick={() => setShow(true)}>☰</Button>
          <h5 className="mb-0 fw-bold text-dark">Student Dashboard</h5>
          <Button variant="outline-danger" size="sm" onClick={handleLogout}>Logout</Button>
        </header>
        <main className="p-4 bg-light min-vh-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;