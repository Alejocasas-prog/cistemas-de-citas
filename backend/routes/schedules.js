const express = require('express');
const router = express.Router();
const db = require('../database');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Todas las rutas requieren autenticación de admin
router.use(authMiddleware);
router.use(adminMiddleware);

// Obtener horarios de trabajo
router.get('/', (req, res) => {
  db.all('SELECT * FROM work_schedules ORDER BY day_of_week', [], (err, schedules) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener horarios' });
    }
    res.json(schedules);
  });
});

// Crear horario de trabajo
router.post('/', (req, res) => {
  const { day_of_week, start_time, end_time, is_active } = req.body;

  if (day_of_week === undefined || !start_time || !end_time) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  db.run(
    'INSERT INTO work_schedules (day_of_week, start_time, end_time, is_active) VALUES (?, ?, ?, ?)',
    [day_of_week, start_time, end_time, is_active !== undefined ? is_active : 1],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Error al crear horario' });
      }
      res.status(201).json({
        id: this.lastID,
        day_of_week,
        start_time,
        end_time,
        is_active: is_active !== undefined ? is_active : 1,
      });
    }
  );
});

// Actualizar horario de trabajo
router.put('/:id', (req, res) => {
  const { day_of_week, start_time, end_time, is_active } = req.body;
  const { id } = req.params;

  db.run(
    'UPDATE work_schedules SET day_of_week = ?, start_time = ?, end_time = ?, is_active = ? WHERE id = ?',
    [day_of_week, start_time, end_time, is_active, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Error al actualizar horario' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Horario no encontrado' });
      }
      res.json({ message: 'Horario actualizado exitosamente' });
    }
  );
});

// Eliminar horario de trabajo
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM work_schedules WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al eliminar horario' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Horario no encontrado' });
    }
    res.json({ message: 'Horario eliminado exitosamente' });
  });
});

// Obtener días bloqueados
router.get('/blocked-dates', (req, res) => {
  db.all('SELECT * FROM blocked_dates ORDER BY date', [], (err, dates) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener días bloqueados' });
    }
    res.json(dates);
  });
});

// Bloquear un día
router.post('/blocked-dates', (req, res) => {
  const { date, reason } = req.body;

  if (!date) {
    return res.status(400).json({ error: 'La fecha es requerida' });
  }

  db.run(
    'INSERT INTO blocked_dates (date, reason) VALUES (?, ?)',
    [date, reason],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Error al bloquear día' });
      }
      res.status(201).json({
        id: this.lastID,
        date,
        reason,
      });
    }
  );
});

// Desbloquear un día
router.delete('/blocked-dates/:id', (req, res) => {
  db.run('DELETE FROM blocked_dates WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al desbloquear día' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Día bloqueado no encontrado' });
    }
    res.json({ message: 'Día desbloqueado exitosamente' });
  });
});

module.exports = router;
