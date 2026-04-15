import ErroBase from "./ErroBase.js";

class NaoEncotrado extends ErroBase{
    constructor(mensagem = "Pagina não encotrada", status = 404){
        super(mensagem, status)
    }
}
export default NaoEncotrado;