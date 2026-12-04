const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  clienteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente', required: true },
  produtos: [
    {
      produtoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Produto', required: true },
      quantidade: { type: Number, required: true, min: 1 },
      tamanho: { type: String, enum: ['P', 'M', 'G', 'GG'], required: true },
    },
  ],
  total: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['pendente', 'confirmado', 'enviado', 'entregue', 'cancelado'], default: 'pendente' },
}, { timestamps: true });

module.exports = mongoose.model('Pedido', pedidoSchema);