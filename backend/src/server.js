const path = require('node:path');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = require('./app');
const connectDB = require('./config/database');

async function iniciarServidor() {
  const port = process.env.PORT || 3000;
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET precisa ser configurado');
  }

  await connectDB();
  app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
  });
}

iniciarServidor().catch((error) => {
  console.error('Erro ao iniciar o servidor:', error.message);
  process.exitCode = 1;
});
