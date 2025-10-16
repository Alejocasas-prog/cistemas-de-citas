import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Calendar, CheckCircle, Clock, DollarSign, AlertCircle } from 'lucide-react';
import api from '../../utils/api';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (error) {
      toast.error('Error al cargar estadísticas');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="card-header">Panel de Administración</h1>
        <p className="card-body">Bienvenido al panel de control del sistema de reservas</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats?.totalReservations || 0}</div>
          <div className="stat-label">Total Reservas</div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--warning-color)' }}>
            {stats?.pendingReservations || 0}
          </div>
          <div className="stat-label">Pendientes</div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--success-color)' }}>
            {stats?.approvedReservations || 0}
          </div>
          <div className="stat-label">Aprobadas</div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--secondary-color)' }}>
            {stats?.completedReservations || 0}
          </div>
          <div className="stat-label">Completadas</div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--primary-color)' }}>
            {stats?.activeServices || 0}
          </div>
          <div className="stat-label">Servicios Activos</div>
        </div>
      </div>

      <div className="grid grid-2">
        <Link to="/admin/reservas" className="card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="flex-between">
            <div>
              <h3 className="card-header">Gestionar Reservas</h3>
              <p className="card-body">Ver, aprobar, cancelar y marcar reservas como completadas</p>
            </div>
            <Calendar size={48} color="var(--primary-color)" />
          </div>
        </Link>

        <Link to="/admin/servicios" className="card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="flex-between">
            <div>
              <h3 className="card-header">Gestionar Servicios</h3>
              <p className="card-body">Añadir, editar o eliminar servicios ofrecidos</p>
            </div>
            <DollarSign size={48} color="var(--primary-color)" />
          </div>
        </Link>

        <Link to="/admin/horarios" className="card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="flex-between">
            <div>
              <h3 className="card-header">Gestionar Horarios</h3>
              <p className="card-body">Configurar horarios de trabajo y días bloqueados</p>
            </div>
            <Clock size={48} color="var(--primary-color)" />
          </div>
        </Link>

        <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <div className="flex-between">
            <div>
              <h3 className="card-header" style={{ color: 'white' }}>Estado del Sistema</h3>
              <p style={{ opacity: 0.9 }}>
                {stats?.pendingReservations > 0 
                  ? `Tienes ${stats.pendingReservations} reserva(s) pendiente(s) de aprobación`
                  : 'Todo está al día ✓'
                }
              </p>
            </div>
            {stats?.pendingReservations > 0 ? (
              <AlertCircle size={48} />
            ) : (
              <CheckCircle size={48} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
