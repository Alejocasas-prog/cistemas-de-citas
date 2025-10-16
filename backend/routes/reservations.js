const express = require('express');
const router = express.Router();
const db = require('../database');
const { body, validationResult } = require('express-validator');
const { sendReservationConfirmation } = require('../utils/emailService');

// Obtener todas las reservas de un día específico (para ver disponibilidad)
router.get('/availability/:date', (req, res) => {
  const { date } = req.params;

  db.all(
    `SELECT r.*, s.name as service_name, s.duration 
     FROM reservations r 
     JOIN services s ON r.service_id = s.id 
     WHERE r.reservation_date = ? AND r.status != 'cancelled'`,
    [date],
    (err, reservations) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener disponibilidad' });
      }
      res.json(reservations);
    }
  );
});

// Crear nueva reserva (público)
router.post(
  '/',
  [
    body('service_id').isInt().withMessage('ID de servicio inválido'),
    body('client_name').notEmpty().withMessage('El nombre es requerido'),
    body('client_email').isEmail().withMessage('Email inválido'),
    body('client_phone').notEmpty().withMessage('El teléfono es requerido'),
    body('reservation_date').notEmpty().withMessage('La fecha es requerida'),
    body('reservation_time').notEmpty().withMessage('La hora es requerida'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      service_id,
      client_name,
      client_email,
      client_phone,
      reservation_date,
      reservation_time,
      notes,
    } = req.body;

    // Verificar que el servicio existe
    db.get('SELECT * FROM services WHERE id = ? AND active = 1', [service_id], (err, service) => {
      if (err) {
        return res.status(500).json({ error: 'Error al verificar servicio' });
      }
      if (!service) {
        return res.status(404).json({ error: 'Servicio no encontrado' });
      }

      // Verificar que no haya conflicto de horario
      db.all(
        `SELECT * FROM reservations 
         WHERE reservation_date = ? AND reservation_time = ? AND status != 'cancelled'`,
        [reservation_date, reservation_time],
        (err, existingReservations) => {
          if (err) {
            return res.status(500).json({ error: 'Error al verificar disponibilidad' });
          }

          if (existingReservations.length > 0) {
            return res.status(409).json({ error: 'Este horario ya está reservado' });
          }

          // Crear la reserva
          db.run(
            `INSERT INTO reservations (service_id, client_name, client_email, client_phone, 
             reservation_date, reservation_time, notes, status) 
             VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
            [service_id, client_name, client_email, client_phone, reservation_date, reservation_time, notes],
            async function (err) {
              if (err) {
                return res.status(500).json({ error: 'Error al crear reserva' });
              }

              const reservation = {
                id: this.lastID,
                service_id,
                client_name,
                client_email,
                client_phone,
                reservation_date,
                reservation_time,
                notes,
                status: 'pending',
              };

              // Enviar correo de confirmación
              await sendReservationConfirmation(reservation, service);

              res.status(201).json({
                message: 'Reserva creada exitosamente',
                reservation,
              });
            }
          );
        }
      );
    });
  }
);

// Obtener una reserva por ID
router.get('/:id', (req, res) => {
  db.get(
    `SELECT r.*, s.name as service_name, s.description as service_description, 
     s.duration, s.price 
     FROM reservations r 
     JOIN services s ON r.service_id = s.id 
     WHERE r.id = ?`,
    [req.params.id],
    (err, reservation) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener reserva' });
      }
      if (!reservation) {
        return res.status(404).json({ error: 'Reserva no encontrada' });
      }
      res.json(reservation);
    }
  );
});

module.exports = router;
