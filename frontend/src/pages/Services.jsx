import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Clock, DollarSign, Calendar } from 'lucide-react';
import api from '../utils/api';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await api.get('/services');
      setServices(response.data);
    } catch (error) {
      toast.error('Error al cargar servicios');
      console.error(error);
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
        <h1 className="card-header">Nuestros Servicios</h1>
        <p className="card-body">
          Selecciona el servicio que deseas reservar y elige el horario que mejor te convenga
        </p>
      </div>

      {services.length === 0 ? (
        <div className="card text-center">
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>
            No hay servicios disponibles en este momento.
          </p>
        </div>
      ) : (
        <div className="grid grid-2">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <h3 className="service-card-title">{service.name}</h3>
              <p className="service-card-description">{service.description}</p>
              
              <div style={{ margin: '1rem 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Clock size={18} color="var(--text-light)" />
                  <span>{service.duration} minutos</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <DollarSign size={18} color="var(--text-light)" />
                  <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                    ${service.price}
                  </span>
                </div>
              </div>

              <Link to={`/reservar/${service.id}`} className="btn btn-primary btn-block">
                <Calendar size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
                Reservar Ahora
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Services;
