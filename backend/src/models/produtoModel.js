const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
  nome: { type: String, required: [true, 'Nome é obrigatório'], trim: true },
  time: { type: String, required: [true, 'Time é obrigatório'], trim: true },
  preco: { type: Number, required: [true, 'Preço é obrigatório'], min: 0 },
  tamanhos: { type: [String], enum: ['P', 'M', 'G', 'GG'], default: [] },
  estoque: { type: Number, default: 0, min: 0 },
  imagem: { type: String, default: '' },
  descricao: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Produto', produtoSchema);