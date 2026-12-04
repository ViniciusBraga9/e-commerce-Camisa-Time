const jwt = require('jsonwebtoken');
const Cliente = require('../models/clienteModel');
const Admin = require('../models/adminModel');

function gerarToken(id, perfil) {
  return jwt.sign({ id, perfil }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

async function registrarCliente(req, res, next) {
  try {
    const { nome, email, senha, telefone, endereco } = req.body ?? {};
    const cliente = new Cliente({ nome, email, senha, telefone, endereco });
    const perfil = 'cliente';
    const token = gerarToken(cliente.id, perfil);

    await cliente.save();
    res.status(201).json({
      token,
      usuario: { id: cliente.id, nome: cliente.nome, perfil },
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, senha } = req.body ?? {};
    if (typeof email !== 'string' || !email.trim() || typeof senha !== 'string' || !senha) {
      return res.status(400).json({ mensagem: 'Informe email e senha' });
    }

    const filtro = { email: email.trim().toLowerCase() };
    let usuario = await Cliente.findOne(filtro).select('+senha');
    let perfil = 'cliente';

    if (!usuario) {
      usuario = await Admin.findOne(filtro).select('+senha');
      perfil = 'admin';
    }

    if (!usuario || !(await usuario.conferirSenha(senha))) {
      return res.status(401).json({ mensagem: 'Email ou senha incorretos' });
    }

    const token = gerarToken(usuario.id, perfil);
    res.json({ token, usuario: { id: usuario.id, nome: usuario.nome, perfil } });
  } catch (err) {
    next(err);
  }
}

module.exports = { registrarCliente, login };
