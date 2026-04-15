import mongoose from "mongoose";

const livroSchema = new mongoose.Schema({
  id: { type: String },
  titulo: { type: String, required: [true, "O titulo do Livro é obrigatório"] },
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "autores",
    required: [true, "O autor é Obrigatório"],
  },
  editora: {
    type: String,
    required: [true, "A editora é Obrigatória"],
    enum: {
      values: ["Casa do codigo", "Alura", "Moderno"],
      message: "A editora {VALUE} não é um valor permitido",
    },
  },
  numeroPaginas: {
    type: Number,
    validate: {
      validator: (valor) => {
        return valor >= 10 && valor <= 500;
      },message:"O numero de paginas deve estar entre 10 e 500. O valor fornecido {VALUE}"
    },
  },
});

const livros = mongoose.model("livros", livroSchema);

export default livros;
