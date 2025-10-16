import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { CheckCircle, XCircle, Clock, Calendar } from 'lucide-react';
import api from '../../utils/api';

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchReservations();
  }, [filter]);

  const fetchReservations = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await api.get('/admin/reservations', { params });
      setReservations(response.data);
    } catch (error) {
      toast.error('Error al cargar reservas');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/admin/reservations/${id}/status`, { status });
      toast.success(`Reserva ${status === 'approved' ? 'aprobada' : status === 'cancelled' ? 'cancelada' : 'completada'} exitosamente`);
      fetchReservations();
    } catch (error) {
      toast.error('Error al actualizar estado');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-pending',
      approved: 'badge-approved',
      completed: 'badge-completed',
      cancelled: 'badge-cancelled',
    };
    
    const labels = {
      pending: 'Pendiente',
      approved: 'Aprobada',
      completed: 'Completada',
      cancelled: 'Cancelada',
    };

    return <span className={`badge ${badges[status]}`}>{labels[status]}</span>;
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
        <div className="flex-between">
          <div>
            <h1 className="card-header">Gestión de Reservas</h1>
            <p className="card-body">Administra todas las reservas del sistema</p>
          </div>
          <Calendar size={48} color="var(--primary-color)" />
        </div>
      </div>

      <div className="card">
        <div className="flex gap-2 mb-3">
          <button
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('all')}
          >
            Todas
          </button>
          <button
            className={`btn btn-sm ${filter === 'pending' ? 'btn-warning' : 'btn-outline'}`}
            onClick={() => setFilter('pending')}
          >
            Pendientes
          </button>
          <button
            className={`btn btn-sm ${filter === 'approved' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('approved')}
          >
            Aprobadas
          </button>
          <button
            className={`btn btn-sm ${filter === 'completed' ? 'btn-secondary' : 'btn-outline'}`}
            onClick={() => setFilter('completed')}
          >
            Completadas
          </button>
          <button
            className={`btn btn-sm ${filter === 'cancelled' ? 'btn-danger' : 'btn-outline'}`}
            onClick={() => setFilter('cancelled')}
          >
            Canceladas
          </button>
        </div>

        {reservations.length === 0 ? (
          <div className="text-center" style={{ padding: '2rem' }}>
            <p style={{ color: 'var(--text-light)' }}>No hay reservas para mostrar</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Servicio</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Contacto</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((reservation) => (
                  <tr key={reservation.id}>
                    <td>{reservation.id}</td>
                    <td>
                      <strong>{reservation.client_name}</strong>
                      {reservation.notes && (
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
                          Nota: {reservation.notes}
                        </div>
                      )}
                    </td>
                    <td>
                      {reservation.service_name}
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
                        ${reservation.price} - {reservation.duration} min
                      </div>
                    </td>
                    <td>
                      {format(new Date(reservation.reservation_date + 'T00:00:00'), 'dd/MM/yyyy')}
                    </td>
                    <td>{reservation.reservation_time}</td>
                    <td>
                      <div style={{ fontSize: '0.875rem' }}>
                        <div>{reservation.client_email}</div>
                        <div>{reservation.client_phone}</div>
                      </div>
                    </td>
                    <td>{getStatusBadge(reservation.status)}</td>
                    <td>
                      <div className="flex gap-1">
                        {reservation.status === 'pending' && (
                          <>
                            <button
                              className="btn btn-sm btn-primary"
                              onClick={() => updateStatus(reservation.id, 'approved')}
                              title="Aprobar"
                            >
                              <CheckCircle size={16} />
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => updateStatus(reservation.id, 'cancelled')}
                              title="Cancelar"
                            >
                              <XCircle size={16} />
                            </button>
                          </>
                        )}
                        {reservation.status === 'approved' && (
                          <>
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={() => updateStatus(reservation.id, 'completed')}
                              title="Marcar como completada"
                            >
                              <CheckCircle size={16} />
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => updateStatus(reservation.id, 'cancelled')}
                              title="Cancelar"
                            >
                              <XCircle size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reservations;
