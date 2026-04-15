import NaoEncotrado from "../erros/NaoEncontrado.js";
import {autores} from "../models/index.js";

class AutorController {
  // listar Autor
  static listarAutores = async (req, res, next) => {
    try {
      const autoresResultado = autores.find();
      req.resultado = autoresResultado;

      next();
    } catch (error) {
      next(error);
    }
  };
  //listar livro por id
  static listarAutorPorId = async (req, res, next) => {
    try {
      const id = req.params.id;
      const autorResultado = await autores.findById(id);
      if (autorResultado !== null) {
        res.status(200).send(autorResultado);
      } else {
        next(new NaoEncotrado("Id do Autor não localizado"));
      }
    } catch (error) {
      next(error);
    }
  };
  //cadastrar autor
  static cadastrarAutor = async (req, res, next) => {
    try {
      let autor = new autores(req.body);

      const autorResultado = await autor.save();
      res.status(201).send(autorResultado.toJSON());
    } catch (error) {
      next(error);
    }
  };
  //atualizar autor
  static atualizarAutor = async (req, res, next) => {
    try {
      const id = req.params.id;
      const reqBody = req.body;
      const autorEncontrado = await autores.findByIdAndUpdate(id, { $set: reqBody });
      if (autorEncontrado !== null && Object.keys(reqBody).length !== 0) {
        res.status(200).send({ message: "Autor atualizado com sucesso" });
      } else {
        if(Object.keys(reqBody) == 0){
          next(new NaoEncotrado("Requisição precisa ter informações para atualizar",400));
        }else{
          next(new NaoEncotrado("Autor não encotrado para atualizar"));
        }
      }
    } catch (error) {
      next(error);
    }
  };

  // excluir autor
  static excluirAutor = async (req, res, next) => {
    try {
      const id = req.params.id;
      const autorEncontrado = await autores.findByIdAndDelete(id);
      if(autorEncontrado !== null){
        res.status(200).send({ message: "Autor removido com sucesso" });
      }else{
        next(new NaoEncotrado("Autor não encotrado para Deletar"),);
      }
    } catch (error) {
      next(error);
    }
  };
}

export default AutorController;
