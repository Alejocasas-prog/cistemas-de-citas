const nodemailer = require('nodemailer');

// Configurar transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Función para enviar correo de confirmación de reserva
async function sendReservationConfirmation(reservation, service) {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: reservation.client_email,
    subject: 'Confirmación de Reserva - Tu Cita ha sido Agendada',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #4CAF50; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
          .button { background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; display: inline-block; margin: 10px 0; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Reserva Confirmada</h1>
          </div>
          <div class="content">
            <p>Hola <strong>${reservation.client_name}</strong>,</p>
            <p>Tu reserva ha sido confirmada exitosamente. Aquí están los detalles:</p>
            
            <div class="details">
              <h3>📋 Detalles de la Reserva</h3>
              <p><strong>Servicio:</strong> ${service.name}</p>
              <p><strong>Descripción:</strong> ${service.description}</p>
              <p><strong>Fecha:</strong> ${new Date(reservation.reservation_date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p><strong>Hora:</strong> ${reservation.reservation_time}</p>
              <p><strong>Duración:</strong> ${service.duration} minutos</p>
              <p><strong>Precio:</strong> $${service.price}</p>
              <p><strong>Estado:</strong> Pendiente de confirmación</p>
            </div>

            <div class="details">
              <h3>👤 Información de Contacto</h3>
              <p><strong>Nombre:</strong> ${reservation.client_name}</p>
              <p><strong>Email:</strong> ${reservation.client_email}</p>
              <p><strong>Teléfono:</strong> ${reservation.client_phone}</p>
            </div>

            <p><strong>⚠️ Importante:</strong></p>
            <ul>
              <li>Por favor llega 10 minutos antes de tu cita</li>
              <li>Si necesitas cancelar o reprogramar, contáctanos con al menos 24 horas de anticipación</li>
              <li>Recibirás una confirmación adicional cuando el administrador apruebe tu reserva</li>
            </ul>
          </div>
          <div class="footer">
            <p>Este es un correo automático, por favor no respondas a este mensaje.</p>
            <p>&copy; ${new Date().getFullYear()} Sistema de Reservas. Todos los derechos reservados.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Correo de confirmación enviado:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error al enviar correo:', error);
    // No lanzar error para que no falle la reserva si el correo falla
    return { success: false, error: error.message };
  }
}

// Función para enviar notificación de cambio de estado
async function sendStatusUpdateEmail(reservation, service, newStatus) {
  const statusMessages = {
    approved: {
      subject: '✅ Tu Reserva ha sido Aprobada',
      message: 'Nos complace informarte que tu reserva ha sido aprobada.',
      color: '#4CAF50'
    },
    cancelled: {
      subject: '❌ Tu Reserva ha sido Cancelada',
      message: 'Lamentamos informarte que tu reserva ha sido cancelada.',
      color: '#f44336'
    },
    completed: {
      subject: '✔️ Reserva Completada',
      message: 'Tu cita ha sido completada. ¡Gracias por tu visita!',
      color: '#2196F3'
    }
  };

  const status = statusMessages[newStatus] || statusMessages.approved;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: reservation.client_email,
    subject: status.subject,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: ${status.color}; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid ${status.color}; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${status.subject}</h1>
          </div>
          <div class="content">
            <p>Hola <strong>${reservation.client_name}</strong>,</p>
            <p>${status.message}</p>
            
            <div class="details">
              <h3>📋 Detalles de la Reserva</h3>
              <p><strong>Servicio:</strong> ${service.name}</p>
              <p><strong>Fecha:</strong> ${new Date(reservation.reservation_date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p><strong>Hora:</strong> ${reservation.reservation_time}</p>
            </div>
          </div>
          <div class="footer">
            <p>Este es un correo automático, por favor no respondas a este mensaje.</p>
            <p>&copy; ${new Date().getFullYear()} Sistema de Reservas. Todos los derechos reservados.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Correo de actualización enviado:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error al enviar correo:', error);
    return { success: false, error: error.message };
  }
}

module.exports = {
  sendReservationConfirmation,
  sendStatusUpdateEmail,
};
