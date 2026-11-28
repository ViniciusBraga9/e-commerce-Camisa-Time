const listarUsuarios = (req, res) => {
  res.json({ mensagem: 'Listar usuários - '});
};

const buscarUsuario = (req, res) => {
  res.json({ mensagem: `Buscar usuário ${req.params.id} - `});
};

const registrarUsuario = (req, res) => {
  res.json({ mensagem: 'Registrar usuário - '});
};

const loginUsuario = (req, res) => {
  res.json({ mensagem: 'Login usuário - '});
};

const atualizarUsuario = (req, res) => {
  res.json({ mensagem: `Atualizar usuário ${req.params.id} - `});
};

const deletarUsuario = (req, res) => {
  res.json({ mensagem: `Deletar usuário ${req.params.id} - `});
};

module.exports = {
  listarUsuarios,
  buscarUsuario,
  registrarUsuario,
  loginUsuario,
  atualizarUsuario,
  deletarUsuario
};