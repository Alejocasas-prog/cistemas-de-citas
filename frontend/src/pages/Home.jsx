import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, Clock, ArrowRight } from 'lucide-react';

function Home() {
  return (
    <div className="container">
      <div className="text-center" style={{ padding: '3rem 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
          Bienvenido a Nuestro Sistema de Reservas
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-light)', maxWidth: '800px', margin: '0 auto 2rem' }}>
          Reserva tu cita de manera fácil y rápida. Ofrecemos una amplia gama de servicios profesionales
          adaptados a tus necesidades.
        </p>
        <Link to="/servicios" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
          Ver Servicios Disponibles
          <ArrowRight size={20} style={{ display: 'inline', marginLeft: '8px', verticalAlign: 'middle' }} />
        </Link>
      </div>

      <div className="grid grid-3 mt-4">
        <div className="card text-center">
          <div style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <Calendar size={64} style={{ margin: '0 auto' }} />
          </div>
          <h3 className="card-header" style={{ fontSize: '1.5rem' }}>Fácil de Usar</h3>
          <p className="card-body">
            Selecciona tu servicio, elige la fecha y hora que más te convenga, y confirma tu reserva en minutos.
          </p>
        </div>

        <div className="card text-center">
          <div style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <CheckCircle size={64} style={{ margin: '0 auto' }} />
          </div>
          <h3 className="card-header" style={{ fontSize: '1.5rem' }}>Confirmación Inmediata</h3>
          <p className="card-body">
            Recibe una confirmación por correo electrónico inmediatamente después de realizar tu reserva.
          </p>
        </div>

        <div className="card text-center">
          <div style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <Clock size={64} style={{ margin: '0 auto' }} />
          </div>
          <h3 className="card-header" style={{ fontSize: '1.5rem' }}>Disponibilidad en Tiempo Real</h3>
          <p className="card-body">
            Consulta la disponibilidad en tiempo real y elige el horario que mejor se adapte a tu agenda.
          </p>
        </div>
      </div>

      <div className="card mt-4" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>¿Listo para Reservar?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
            Explora nuestros servicios y encuentra el perfecto para ti
          </p>
          <Link to="/servicios" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Explorar Servicios
          </Link>
        </div>
      </div>

      <div className="card mt-4">
        <h2 className="card-header">Cómo Funciona</h2>
        <div className="grid grid-3">
          <div>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>1. Selecciona un Servicio</h3>
            <p className="card-body">
              Navega por nuestra lista de servicios y elige el que necesites.
            </p>
          </div>
          <div>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>2. Elige Fecha y Hora</h3>
            <p className="card-body">
              Selecciona la fecha y hora que mejor se ajuste a tu disponibilidad.
            </p>
          </div>
          <div>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>3. Confirma tu Reserva</h3>
            <p className="card-body">
              Completa tus datos de contacto y recibe una confirmación por email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
