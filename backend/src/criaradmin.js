require('dotenv').config({ path: __dirname + '/.env' });
const mongoose = require('mongoose');
const Admin = require('./models/adminModel');

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);

  const email = 'admin2@teste.com';
  if (await Admin.exists({ email })) {
    console.log('Já existe um admin com esse email:', email);
    process.exit(0);
  }

  const admin = new Admin({ nome: 'Admin Teste', email, senha: '123456' });
  await admin.save();
  console.log('Admin criado com sucesso! ID:', admin.id);
  process.exit(0);
}

main().catch(err => { console.error('Erro:', err.message); process.exit(1); });