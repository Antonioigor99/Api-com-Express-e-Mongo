import ErroBase from "./ErroBase.js";

class requisicaoIncorreta extends ErroBase{
    constructor(message = "Um ou mais dados fornecidos incorretos"){
        super(message, 400);
    }
}
export default requisicaoIncorreta;