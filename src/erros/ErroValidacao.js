import requisicaoIncorreta from "./RequisicaoIncorreta.js";

class ErroValidacaoIncorreta extends requisicaoIncorreta{
    constructor(error){
        const messagensErro = Object.values(error.errors).map(error => error.message).join('; ');
        super(`Os seguintes erros foram encontrados: ${messagensErro}`);
    }
}
export default ErroValidacaoIncorreta;