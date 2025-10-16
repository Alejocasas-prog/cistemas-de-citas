import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Plus, Edit2, Trash2, DollarSign } from 'lucide-react';
import api from '../../utils/api';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: 30,
    price: 0,
    active: 1,
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await api.get('/admin/services');
      setServices(response.data);
    } catch (error) {
      toast.error('Error al cargar servicios');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? (e.target.checked ? 1 : 0) : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingService) {
        await api.put(`/services/${editingService.id}`, formData);
        toast.success('Servicio actualizado exitosamente');
      } else {
        await api.post('/services', formData);
        toast.success('Servicio creado exitosamente');
      }
      
      setShowForm(false);
      setEditingService(null);
      setFormData({ name: '', description: '', duration: 30, price: 0, active: 1 });
      fetchServices();
    } catch (error) {
      toast.error('Error al guardar servicio');
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      description: service.description,
      duration: service.duration,
      price: service.price,
      active: service.active,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este servicio?')) {
      return;
    }

    try {
      await api.delete(`/services/${id}`);
      toast.success('Servicio eliminado exitosamente');
      fetchServices();
    } catch (error) {
      toast.error('Error al eliminar servicio');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingService(null);
    setFormData({ name: '', description: '', duration: 30, price: 0, active: 1 });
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
            <h1 className="card-header">Gestión de Servicios</h1>
            <p className="card-body">Administra los servicios que ofreces a tus clientes</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <Plus size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
            Nuevo Servicio
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h2 className="card-header">{editingService ? 'Editar Servicio' : 'Nuevo Servicio'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Nombre del Servicio *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Duración (minutos) *</label>
                <input
                  type="number"
                  name="duration"
                  className="form-control"
                  value={formData.duration}
                  onChange={handleInputChange}
                  min="15"
                  step="15"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Descripción</label>
              <textarea
                name="description"
                className="form-control"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Precio ($) *</label>
              <input
                type="number"
                name="price"
                className="form-control"
                value={formData.price}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="active"
                  checked={formData.active === 1}
                  onChange={handleInputChange}
                />
                <span>Servicio activo</span>
              </label>
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary">
                {editingService ? 'Actualizar' : 'Crear'} Servicio
              </button>
              <button type="button" className="btn btn-outline" onClick={handleCancel}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2 className="card-header mb-3">Servicios Registrados</h2>
        {services.length === 0 ? (
          <div className="text-center" style={{ padding: '2rem' }}>
            <p style={{ color: 'var(--text-light)' }}>No hay servicios registrados</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th>Duración</th>
                  <th>Precio</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td><strong>{service.name}</strong></td>
                    <td>{service.description}</td>
                    <td>{service.duration} min</td>
                    <td>${service.price}</td>
                    <td>
                      <span className={`badge ${service.active ? 'badge-approved' : 'badge-cancelled'}`}>
                        {service.active ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => handleEdit(service)}
                          title="Editar"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(service.id)}
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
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

export default Services;
