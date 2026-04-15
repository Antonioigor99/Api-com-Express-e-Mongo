import NaoEncotrado from "../erros/NaoEncontrado.js";
import { autores, livros } from "../models/index.js";

class LivroController {
  //listar livros
  static listarLivros = async (req, res, next) => {
    try {
      const buscaLivros = livros.find();
      req.resultado = buscaLivros;
      next();
    } catch (error) {
      next(error);
    }
  };

  //listar livro por id
  static listarLivroPorId = async (req, res, next) => {
    try {
      const id = req.params.id;

      const livroResultados = await livros
        .findById(id)

        .populate("autor", "nome")
        .exec();
      if (livroResultados !== null) {
        res.status(200).send(livroResultados);
      } else {
        next(new NaoEncotrado("Id do Livro não encontrado"));
      }
    } catch (error) {
      next(error);
    }
  };

  //cadastrar livro
  static cadastrarLivro = async (req, res, next) => {
    try {
      let livro = new livros(req.body);
      const livroResultado = await livro.save();
      res.status(201).send(livroResultado.toJSON());
    } catch (error) {
      next(error);
    }
  };

  //atualizar livro
  static atualizarLivro = async (req, res, next) => {
    try {
      const id = req.params.id;

      const listarResultado = await livros.findByIdAndUpdate(id, {
        $set: req.body,
      });
      if (listarResultado !== null) {
        res.status(200).send({ message: "Livro atualizado com sucesso" });
      } else {
        next(new NaoEncotrado("Id do livro não Encontrado"));
      }
    } catch (error) {
      next(error);
    }
  };

  // excluir livro
  static excluirLivro = async (req, res, next) => {
    try {
      const id = req.params.id;
      const listaLivros = await livros.findByIdAndDelete(id);
      if (listaLivros !== null) {
        res.status(200).send({ message: "Livro removido com sucesso" });
      } else {
        next(new NaoEncotrado("Id do livro não encontrado"));
      }
    } catch (error) {
      next(error);
    }
  };

  // listar livro por oor filtro
  static listarLivroPorFiltro = async (req, res, next) => {
    try {
      const busca = await processaBusca(req.query);
      if (busca !== null) {
        const livrosResultado = livros.find(busca).populate("autor");
        req.resultado = livrosResultado;
        next();
      } else {
        res.status(200).send([]);
      }
    } catch (error) {
      next(error);
    }
  };
}

async function processaBusca(parametros) {
  const { editora, titulo, minPaginas, maxPaginas, nomeAutor } = parametros;
  // const regex = new RegExp(titulo, 'i'); Usando ,metodo nativo do javascript

  let busca = {};
  if (editora) busca.editora = { $regex: editora, $options: "i" };
  if (titulo) busca.titulo = { $regex: titulo, $options: "i" };
  if (minPaginas || maxPaginas) busca.numeroPaginas = {};
  if (minPaginas) busca.numeroPaginas.$gte = minPaginas;
  if (maxPaginas) busca.numeroPaginas.$lte = maxPaginas;
  if (nomeAutor) {
    const autor = await autores.findOne({ nome: nomeAutor });
    if (autor !== null) {
      const autorId = autor._id;
      busca.autor = autorId;
    } else {
      busca = null;
    }
  }
  return busca;
}
export default LivroController;
