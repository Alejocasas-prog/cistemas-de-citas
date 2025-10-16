const express = require('express');
const router = express.Router();
const db = require('../database');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { sendStatusUpdateEmail } = require('../utils/emailService');

// Todas las rutas requieren autenticación de admin
router.use(authMiddleware);
router.use(adminMiddleware);

// Obtener todas las reservas con filtros
router.get('/reservations', (req, res) => {
  const { status, date, service_id } = req.query;
  
  let query = `
    SELECT r.*, s.name as service_name, s.description as service_description, 
    s.duration, s.price 
    FROM reservations r 
    JOIN services s ON r.service_id = s.id 
    WHERE 1=1
  `;
  const params = [];

  if (status) {
    query += ' AND r.status = ?';
    params.push(status);
  }

  if (date) {
    query += ' AND r.reservation_date = ?';
    params.push(date);
  }

  if (service_id) {
    query += ' AND r.service_id = ?';
    params.push(service_id);
  }

  query += ' ORDER BY r.reservation_date DESC, r.reservation_time DESC';

  db.all(query, params, (err, reservations) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener reservas' });
    }
    res.json(reservations);
  });
});

// Actualizar estado de reserva
router.patch('/reservations/:id/status', async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  const validStatuses = ['pending', 'approved', 'cancelled', 'completed'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Estado inválido' });
  }

  // Obtener la reserva actual para enviar email
  db.get(
    `SELECT r.*, s.name as service_name, s.description as service_description, 
     s.duration, s.price 
     FROM reservations r 
     JOIN services s ON r.service_id = s.id 
     WHERE r.id = ?`,
    [id],
    async (err, reservation) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener reserva' });
      }
      if (!reservation) {
        return res.status(404).json({ error: 'Reserva no encontrada' });
      }

      // Actualizar el estado
      db.run('UPDATE reservations SET status = ? WHERE id = ?', [status, id], async function (err) {
        if (err) {
          return res.status(500).json({ error: 'Error al actualizar estado' });
        }

        // Enviar email de notificación si el estado cambió
        if (status !== 'pending') {
          const service = {
            name: reservation.service_name,
            description: reservation.service_description,
            duration: reservation.duration,
            price: reservation.price,
          };
          await sendStatusUpdateEmail(reservation, service, status);
        }

        res.json({ message: 'Estado actualizado exitosamente', status });
      });
    }
  );
});

// Obtener estadísticas del dashboard
router.get('/stats', (req, res) => {
  const stats = {};

  // Total de reservas
  db.get('SELECT COUNT(*) as total FROM reservations', [], (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
    stats.totalReservations = result.total;

    // Reservas pendientes
    db.get('SELECT COUNT(*) as total FROM reservations WHERE status = "pending"', [], (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener estadísticas' });
      }
      stats.pendingReservations = result.total;

      // Reservas aprobadas
      db.get('SELECT COUNT(*) as total FROM reservations WHERE status = "approved"', [], (err, result) => {
        if (err) {
          return res.status(500).json({ error: 'Error al obtener estadísticas' });
        }
        stats.approvedReservations = result.total;

        // Reservas completadas
        db.get('SELECT COUNT(*) as total FROM reservations WHERE status = "completed"', [], (err, result) => {
          if (err) {
            return res.status(500).json({ error: 'Error al obtener estadísticas' });
          }
          stats.completedReservations = result.total;

          // Total de servicios activos
          db.get('SELECT COUNT(*) as total FROM services WHERE active = 1', [], (err, result) => {
            if (err) {
              return res.status(500).json({ error: 'Error al obtener estadísticas' });
            }
            stats.activeServices = result.total;

            res.json(stats);
          });
        });
      });
    });
  });
});

// Obtener todos los servicios (incluidos inactivos)
router.get('/services', (req, res) => {
  db.all('SELECT * FROM services ORDER BY active DESC, name', [], (err, services) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener servicios' });
    }
    res.json(services);
  });
});

module.exports = router;
