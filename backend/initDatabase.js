const bcrypt = require('bcryptjs');
const db = require('./database');

async function initDatabase() {
  console.log('🔧 Inicializando base de datos...');

  // Crear usuario administrador por defecto
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@negocio.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  db.run(
    `INSERT OR REPLACE INTO users (id, email, password, name, role) VALUES (1, ?, ?, ?, ?)`,
    [adminEmail, hashedPassword, 'Administrador', 'admin'],
    (err) => {
      if (err) {
        console.error('❌ Error al crear usuario admin:', err);
      } else {
        console.log('✅ Usuario administrador creado');
        console.log(`   Email: ${adminEmail}`);
        console.log(`   Password: ${adminPassword}`);
      }
    }
  );

  // Crear servicios de ejemplo
  const services = [
    { name: 'Corte de Cabello', description: 'Corte de cabello profesional', duration: 30, price: 15.00 },
    { name: 'Consulta General', description: 'Consulta médica general', duration: 45, price: 50.00 },
    { name: 'Manicure', description: 'Servicio de manicure completo', duration: 60, price: 25.00 },
    { name: 'Masaje Relajante', description: 'Masaje terapéutico de 60 minutos', duration: 60, price: 45.00 }
  ];

  services.forEach((service) => {
    db.run(
      `INSERT OR IGNORE INTO services (name, description, duration, price) VALUES (?, ?, ?, ?)`,
      [service.name, service.description, service.duration, service.price],
      (err) => {
        if (err) {
          console.error('❌ Error al crear servicio:', err);
        }
      }
    );
  });
  
  console.log('✅ Servicios de ejemplo creados');

  // Crear horarios de trabajo por defecto (Lunes a Viernes, 9 AM - 5 PM)
  for (let day = 1; day <= 5; day++) {
    db.run(
      `INSERT OR IGNORE INTO work_schedules (day_of_week, start_time, end_time) VALUES (?, ?, ?)`,
      [day, '09:00', '17:00'],
      (err) => {
        if (err) {
          console.error('❌ Error al crear horario:', err);
        }
      }
    );
  }

  console.log('✅ Horarios de trabajo creados (Lunes a Viernes, 9 AM - 5 PM)');

  setTimeout(() => {
    db.close((err) => {
      if (err) {
        console.error('❌ Error al cerrar la base de datos:', err);
      } else {
        console.log('✅ Base de datos inicializada correctamente');
        process.exit(0);
      }
    });
  }, 1000);
}

initDatabase().catch((err) => {
  console.error('❌ Error fatal al inicializar base de datos:', err);
  process.exit(1);
});
