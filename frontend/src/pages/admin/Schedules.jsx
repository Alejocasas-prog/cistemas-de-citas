import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Clock, Plus, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import api from '../../utils/api';

function Schedules() {
  const [schedules, setSchedules] = useState([]);
  const [blockedDates, setBlockedDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [showBlockDateForm, setShowBlockDateForm] = useState(false);

  const [scheduleForm, setScheduleForm] = useState({
    day_of_week: 1,
    start_time: '09:00',
    end_time: '17:00',
    is_active: 1,
  });

  const [blockDateForm, setBlockDateForm] = useState({
    date: '',
    reason: '',
  });

  const daysOfWeek = [
    { value: 0, label: 'Domingo' },
    { value: 1, label: 'Lunes' },
    { value: 2, label: 'Martes' },
    { value: 3, label: 'Miércoles' },
    { value: 4, label: 'Jueves' },
    { value: 5, label: 'Viernes' },
    { value: 6, label: 'Sábado' },
  ];

  useEffect(() => {
    fetchSchedules();
    fetchBlockedDates();
  }, []);

  const fetchSchedules = async () => {
    try {
      const response = await api.get('/schedules');
      setSchedules(response.data);
    } catch (error) {
      toast.error('Error al cargar horarios');
    } finally {
      setLoading(false);
    }
  };

  const fetchBlockedDates = async () => {
    try {
      const response = await api.get('/schedules/blocked-dates');
      setBlockedDates(response.data);
    } catch (error) {
      toast.error('Error al cargar días bloqueados');
    }
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/schedules', scheduleForm);
      toast.success('Horario creado exitosamente');
      setShowScheduleForm(false);
      setScheduleForm({ day_of_week: 1, start_time: '09:00', end_time: '17:00', is_active: 1 });
      fetchSchedules();
    } catch (error) {
      toast.error('Error al crear horario');
    }
  };

  const handleDeleteSchedule = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este horario?')) return;
    
    try {
      await api.delete(`/schedules/${id}`);
      toast.success('Horario eliminado exitosamente');
      fetchSchedules();
    } catch (error) {
      toast.error('Error al eliminar horario');
    }
  };

  const handleBlockDateSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/schedules/blocked-dates', blockDateForm);
      toast.success('Día bloqueado exitosamente');
      setShowBlockDateForm(false);
      setBlockDateForm({ date: '', reason: '' });
      fetchBlockedDates();
    } catch (error) {
      toast.error('Error al bloquear día');
    }
  };

  const handleUnblockDate = async (id) => {
    if (!window.confirm('¿Estás seguro de desbloquear este día?')) return;
    
    try {
      await api.delete(`/schedules/blocked-dates/${id}`);
      toast.success('Día desbloqueado exitosamente');
      fetchBlockedDates();
    } catch (error) {
      toast.error('Error al desbloquear día');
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
        <div className="flex-between">
          <div>
            <h1 className="card-header">Gestión de Horarios</h1>
            <p className="card-body">Configura los horarios de trabajo y días bloqueados</p>
          </div>
          <Clock size={48} color="var(--primary-color)" />
        </div>
      </div>

      <div className="grid grid-2">
        {/* Horarios de Trabajo */}
        <div className="card">
          <div className="flex-between mb-3">
            <h2 className="card-header">Horarios de Trabajo</h2>
            <button className="btn btn-sm btn-primary" onClick={() => setShowScheduleForm(!showScheduleForm)}>
              <Plus size={18} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
              Nuevo
            </button>
          </div>

          {showScheduleForm && (
            <form onSubmit={handleScheduleSubmit} className="mb-3" style={{ padding: '1rem', background: 'var(--bg-light)', borderRadius: '8px' }}>
              <div className="form-group">
                <label className="form-label">Día de la Semana</label>
                <select
                  className="form-control"
                  value={scheduleForm.day_of_week}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, day_of_week: parseInt(e.target.value) })}
                >
                  {daysOfWeek.map((day) => (
                    <option key={day.value} value={day.value}>{day.label}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Hora de Inicio</label>
                  <input
                    type="time"
                    className="form-control"
                    value={scheduleForm.start_time}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, start_time: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Hora de Fin</label>
                  <input
                    type="time"
                    className="form-control"
                    value={scheduleForm.end_time}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, end_time: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn btn-sm btn-primary">Guardar</button>
                <button type="button" className="btn btn-sm btn-outline" onClick={() => setShowScheduleForm(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {schedules.length === 0 ? (
            <p className="text-center" style={{ color: 'var(--text-light)', padding: '2rem' }}>
              No hay horarios configurados
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Día</th>
                    <th>Horario</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.map((schedule) => (
                    <tr key={schedule.id}>
                      <td>{daysOfWeek.find(d => d.value === schedule.day_of_week)?.label}</td>
                      <td>{schedule.start_time} - {schedule.end_time}</td>
                      <td>
                        <span className={`badge ${schedule.is_active ? 'badge-approved' : 'badge-cancelled'}`}>
                          {schedule.is_active ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteSchedule(schedule.id)}
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Días Bloqueados */}
        <div className="card">
          <div className="flex-between mb-3">
            <h2 className="card-header">Días Bloqueados</h2>
            <button className="btn btn-sm btn-warning" onClick={() => setShowBlockDateForm(!showBlockDateForm)}>
              <Plus size={18} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
              Bloquear Día
            </button>
          </div>

          {showBlockDateForm && (
            <form onSubmit={handleBlockDateSubmit} className="mb-3" style={{ padding: '1rem', background: 'var(--bg-light)', borderRadius: '8px' }}>
              <div className="form-group">
                <label className="form-label">Fecha</label>
                <input
                  type="date"
                  className="form-control"
                  value={blockDateForm.date}
                  onChange={(e) => setBlockDateForm({ ...blockDateForm, date: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Motivo (Opcional)</label>
                <input
                  type="text"
                  className="form-control"
                  value={blockDateForm.reason}
                  onChange={(e) => setBlockDateForm({ ...blockDateForm, reason: e.target.value })}
                  placeholder="Ej: Vacaciones, Feriado, etc."
                />
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn btn-sm btn-warning">Bloquear</button>
                <button type="button" className="btn btn-sm btn-outline" onClick={() => setShowBlockDateForm(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {blockedDates.length === 0 ? (
            <p className="text-center" style={{ color: 'var(--text-light)', padding: '2rem' }}>
              No hay días bloqueados
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Motivo</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {blockedDates.map((blocked) => (
                    <tr key={blocked.id}>
                      <td>{format(new Date(blocked.date + 'T00:00:00'), 'dd/MM/yyyy')}</td>
                      <td>{blocked.reason || '-'}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => handleUnblockDate(blocked.id)}
                          title="Desbloquear"
                        >
                          Desbloquear
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Schedules;
