const express = require('express');
const router = express.Router();
const db = require('../database');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Obtener todos los servicios activos (público)
router.get('/', (req, res) => {
  db.all('SELECT * FROM services WHERE active = 1 ORDER BY name', [], (err, services) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener servicios' });
    }
    res.json(services);
  });
});

// Obtener un servicio por ID
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM services WHERE id = ?', [req.params.id], (err, service) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener servicio' });
    }
    if (!service) {
      return res.status(404).json({ error: 'Servicio no encontrado' });
    }
    res.json(service);
  });
});

// Crear nuevo servicio (solo admin)
router.post('/', authMiddleware, adminMiddleware, (req, res) => {
  const { name, description, duration, price } = req.body;

  if (!name || !duration) {
    return res.status(400).json({ error: 'Nombre y duración son requeridos' });
  }

  db.run(
    'INSERT INTO services (name, description, duration, price) VALUES (?, ?, ?, ?)',
    [name, description, duration, price],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Error al crear servicio' });
      }
      res.status(201).json({
        id: this.lastID,
        name,
        description,
        duration,
        price,
        active: 1,
      });
    }
  );
});

// Actualizar servicio (solo admin)
router.put('/:id', authMiddleware, adminMiddleware, (req, res) => {
  const { name, description, duration, price, active } = req.body;
  const { id } = req.params;

  db.run(
    'UPDATE services SET name = ?, description = ?, duration = ?, price = ?, active = ? WHERE id = ?',
    [name, description, duration, price, active !== undefined ? active : 1, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Error al actualizar servicio' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Servicio no encontrado' });
      }
      res.json({ message: 'Servicio actualizado exitosamente' });
    }
  );
});

// Eliminar servicio (solo admin) - soft delete
router.delete('/:id', authMiddleware, adminMiddleware, (req, res) => {
  const { id } = req.params;

  db.run('UPDATE services SET active = 0 WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al eliminar servicio' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Servicio no encontrado' });
    }
    res.json({ message: 'Servicio eliminado exitosamente' });
  });
});

module.exports = router;
