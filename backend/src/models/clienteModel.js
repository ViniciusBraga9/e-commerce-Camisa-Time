const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const clienteSchema = new mongoose.Schema({
  nome: { type: String, required: [true, 'Nome é obrigatório'], trim: true },
  email: { type: String, required: [true, 'Email é obrigatório'], unique: true, lowercase: true, trim: true },
  senha: { type: String, required: [true, 'Senha é obrigatória'], minlength: 6, select: false },
  telefone: { type: String, trim: true },
  endereco: {
    rua: { type: String },
    cidade: { type: String },
    estado: { type: String },
    cep: { type: String },
  },
}, { timestamps: true });

//salvar a senha
clienteSchema.pre("save", async function () {
    if (!this.isModified("senha")) return;
    this.senha = await bcrypt.hash(this.senha,10);
});

clienteSchema.methods.conferirSenha = function (senha) {
    return bcrypt.compare(senha, this.senha)
};

module.exports = mongoose.model("Cliente",clienteSchema);
