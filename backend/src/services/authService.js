const jwt = require ('jsonwebtoken');
const Cliente = require ('../models/clienteModel');
const Admin = require ('../models/adminModel');
const AppError = require ('../utils/AppError');


function gerarToken(id,perfil) {
    return jwt.sign({ id, perfil }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

function montarResposta(usuario, perfil) {
  return {
    token: gerarToken(usuario.id, perfil),
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil },
  };
}

async function registrarCliente({ nome, email, senha, telefone, endereco } = {}) {
  const perfil = 'cliente';
  const cliente = new Cliente({ nome, email, senha, telefone, endereco });

  await cliente.save();

  return montarResposta(cliente, perfil);
}

async function login({ email, senha } = {}) {
  if (typeof email !== 'string' || !email.trim() || typeof senha !== 'string' || !senha) {
    throw new AppError('Informe email e senha', 400);
  }

  const filtro = { email: email.trim().toLowerCase() };

  let perfil = 'cliente';
  let usuario = await Cliente.findOne(filtro).select('+senha');

  if (!usuario) {
    perfil = 'admin';
    usuario = await Admin.findOne(filtro).select('+senha');
  }

  if (!usuario || !(await usuario.conferirSenha(senha))) {
    throw new AppError('Email ou senha incorretos', 401);
  }

  return montarResposta(usuario, perfil);
}

module.exports = { registrarCliente, login };