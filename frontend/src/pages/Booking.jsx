import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Calendar from 'react-calendar';
import { format, addDays, isBefore, startOfDay } from 'date-fns';
import api from '../utils/api';

function Booking() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  
  const [service, setService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [availableTimes, setAvailableTimes] = useState([]);
  const [reservedTimes, setReservedTimes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    notes: '',
  });

  useEffect(() => {
    fetchService();
  }, [serviceId]);

  useEffect(() => {
    if (selectedDate) {
      fetchAvailability(selectedDate);
    }
  }, [selectedDate]);

  const fetchService = async () => {
    try {
      const response = await api.get(`/services/${serviceId}`);
      setService(response.data);
    } catch (error) {
      toast.error('Error al cargar el servicio');
      navigate('/servicios');
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailability = async (date) => {
    try {
      const formattedDate = format(date, 'yyyy-MM-dd');
      const response = await api.get(`/reservations/availability/${formattedDate}`);
      
      const reserved = response.data.map(r => r.reservation_time);
      setReservedTimes(reserved);
      
      // Generate available time slots (9 AM - 5 PM, every 30 minutes)
      const times = [];
      for (let hour = 9; hour < 17; hour++) {
        times.push(`${hour.toString().padStart(2, '0')}:00`);
        times.push(`${hour.toString().padStart(2, '0')}:30`);
      }
      
      setAvailableTimes(times);
    } catch (error) {
      toast.error('Error al cargar disponibilidad');
    }
  };

  const tileDisabled = ({ date }) => {
    const today = startOfDay(new Date());
    const selectedDay = startOfDay(date);
    
    // Disable past dates
    if (isBefore(selectedDay, today)) {
      return true;
    }
    
    // Disable Saturdays (6) and Sundays (0)
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      return true;
    }
    
    return false;
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedTime) {
      toast.error('Por favor selecciona una hora');
      return;
    }

    try {
      const reservationData = {
        service_id: parseInt(serviceId),
        client_name: formData.client_name,
        client_email: formData.client_email,
        client_phone: formData.client_phone,
        notes: formData.notes || '',
        reservation_date: format(selectedDate, 'yyyy-MM-dd'),
        reservation_time: selectedTime,
      };

      console.log('Enviando reserva:', reservationData);
      
      const response = await api.post('/reservations', reservationData);
      
      toast.success('¡Reserva creada exitosamente! Revisa tu correo para más detalles.');
      navigate('/servicios');
    } catch (error) {
      console.error('Error completo:', error);
      console.error('Respuesta del servidor:', error.response?.data);
      
      if (error.response?.status === 409) {
        toast.error('Este horario ya está reservado. Por favor selecciona otro.');
      } else if (error.response?.status === 400) {
        const errorMsg = error.response?.data?.errors?.[0]?.msg || 
                        error.response?.data?.error || 
                        'Por favor verifica que todos los campos estén completos correctamente';
        toast.error(errorMsg);
      } else {
        toast.error('Error al crear la reserva. Por favor intenta de nuevo.');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!service) {
    return null;
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="card-header">Reservar: {service.name}</h1>
        <p className="card-body">{service.description}</p>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
          <p><strong>Duración:</strong> {service.duration} minutos</p>
          <p><strong>Precio:</strong> ${service.price}</p>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-header">Selecciona Fecha y Hora</h2>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Fecha</h3>
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              minDate={new Date()}
              maxDate={addDays(new Date(), 60)}
              tileDisabled={tileDisabled}
              locale="es"
            />
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>
              Horarios disponibles para {format(selectedDate, 'dd/MM/yyyy')}
            </h3>
            <div className="time-slots">
              {availableTimes.map((time) => {
                const isReserved = reservedTimes.includes(time);
                return (
                  <button
                    key={time}
                    className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                    onClick={() => setSelectedTime(time)}
                    disabled={isReserved}
                  >
                    {time}
                    {isReserved && <div style={{ fontSize: '0.7rem' }}>Ocupado</div>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="card-header">Tus Datos</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nombre Completo *</label>
              <input
                type="text"
                name="client_name"
                className="form-control"
                value={formData.client_name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Correo Electrónico *</label>
              <input
                type="email"
                name="client_email"
                className="form-control"
                value={formData.client_email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono *</label>
              <input
                type="tel"
                name="client_phone"
                className="form-control"
                value={formData.client_phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Notas (Opcional)</label>
              <textarea
                name="notes"
                className="form-control"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="¿Alguna preferencia o comentario?"
              />
            </div>

            {selectedTime && (
              <div className="alert alert-info">
                <strong>Resumen de tu reserva:</strong><br />
                <strong>Servicio:</strong> {service.name}<br />
                <strong>Fecha:</strong> {format(selectedDate, 'dd/MM/yyyy')}<br />
                <strong>Hora:</strong> {selectedTime}<br />
                <strong>Precio:</strong> ${service.price}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block">
              Confirmar Reserva
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Booking;
