import requisicaoIncorreta from "../erros/RequisicaoIncorreta.js";

async function paginar(req, res, next) {
  try {
    let { limite = 2, pagina = 1, ordenacao = "_id:-1" } = req.query;
    let [campoOrdenacao, ordem] = ordenacao.split(":");
    limite = parseInt(limite);
    pagina = parseInt(pagina);
    ordem = parseInt(ordem);

    const resultado = req.resultado;
    if (limite > 0 && pagina > 0) {
      const livrosResultado = await resultado
        .find()
        .find()
        .sort({ [campoOrdenacao]: ordem })
        .skip((pagina - 1) * limite)
        .limit(limite)
        .exec();
      res.status(200).json(livrosResultado);
    } else {
      next(new requisicaoIncorreta());
    }
  } catch (error) {
    next(error);
  }
}
export default paginar;
