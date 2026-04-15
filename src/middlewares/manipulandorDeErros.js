import mongoose from "mongoose";
import ErroBase from "../erros/ErroBase.js";
import requisicaoIncorreta from "../erros/RequisicaoIncorreta.js";
import ErroValidacaoIncorreta from "../erros/ErroValidacao.js";

// eslint-disable-next-line no-unused-vars
function manipuladorDeErros(error, req, res, next){
  if (error instanceof mongoose.Error.CastError) {

    new requisicaoIncorreta().enviarResposta(res);
    
  }else if(error instanceof mongoose.Error.ValidationError){
    new ErroValidacaoIncorreta(error).enviarResposta(res)
    
  }else if(error instanceof ErroBase){
    error.enviarResposta(res);
  } else {
    new ErroBase().enviarResposta(res);
  }
}   
export default manipuladorDeErros;