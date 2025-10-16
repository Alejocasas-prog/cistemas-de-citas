import { Link, useNavigate } from 'react-router-dom';
import { Calendar, LogIn, LogOut, LayoutDashboard } from 'lucide-react';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Calendar size={24} style={{ display: 'inline', marginRight: '8px' }} />
          Sistema de Reservas
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Inicio</Link>
          <Link to="/servicios" className="navbar-link">Servicios</Link>
          {token ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="navbar-link">
                  <LayoutDashboard size={18} style={{ display: 'inline', marginRight: '4px' }} />
                  Admin
                </Link>
              )}
              <button onClick={handleLogout} className="btn btn-sm btn-outline">
                <LogOut size={18} style={{ display: 'inline', marginRight: '4px' }} />
                Cerrar Sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-sm btn-primary">
              <LogIn size={18} style={{ display: 'inline', marginRight: '4px' }} />
              Administración
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
