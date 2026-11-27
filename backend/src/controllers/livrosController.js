import * as livrosModel from "../models/livrosModel.js";

const camposPermitidos = ["nome", "AT NT", "quantidadeCapitulos"];

function validarDados(dados, parcial = false) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return "O corpo da requisição deve ser um objeto";
  }
  if (Object.keys(dados).some((campo) => !camposPermitidos.includes(campo))) {
    return "O corpo contém um campo não permitido";
  }
  if (!parcial && camposPermitidos.some((campo) => !(campo in dados))) {
    return "Informe nome, AT NT e quantidadeCapitulos";
  }
  if ("nome" in dados && (typeof dados.nome !== "string" || !dados.nome.trim())) {
    return "nome deve ser um texto não vazio";
  }
  if ("AT NT" in dados && !["AT", "NT"].includes(dados["AT NT"])) {
    return "AT NT deve ser AT ou NT";
  }
  if (
    "quantidadeCapitulos" in dados &&
    (!Number.isInteger(dados.quantidadeCapitulos) || dados.quantidadeCapitulos < 1)
  ) {
    return "quantidadeCapitulos deve ser um número inteiro maior que zero";
  }
  return null;
}

function apresentarLivro(livro) {
  if (!livro) return livro;
  const { testamento, ...dados } = livro;
  return { ...dados, "AT NT": testamento };
}

function idValido(valor) {
  return /^\d+$/.test(valor) && Number(valor) > 0;
}

export async function obterTodos(req, res) {
  const livros = await livrosModel.listar();
  res.status(200).json(livros.map(apresentarLivro));
}

export async function obterPorId(req, res) {
  if (!idValido(req.params.id)) {
    return res.status(400).json({ erro: "O ID deve ser um número inteiro positivo" });
  }
  const livro = await livrosModel.obterPorId(Number(req.params.id));
  if (!livro) return res.status(404).json({ erro: "Livro não encontrado" });
  res.status(200).json(apresentarLivro(livro));
}

export async function adicionar(req, res) {
  const erro = validarDados(req.body);
  if (erro) return res.status(400).json({ erro });

  const { nome, quantidadeCapitulos } = req.body;
  const livro = await livrosModel.criar({
    nome: nome.trim(),
    testamento: req.body["AT NT"],
    quantidadeCapitulos,
  });
  res.status(201).json(apresentarLivro(livro));
}

export async function atualizar(req, res) {
  if (!idValido(req.params.id)) {
    return res.status(400).json({ erro: "O ID deve ser um número inteiro positivo" });
  }
  const erro = validarDados(req.body, true);
  if (erro || !Object.keys(req.body ?? {}).length) {
    return res.status(400).json({ erro: erro || "Informe pelo menos um campo para atualizar" });
  }

  const id = Number(req.params.id);
  if (!(await livrosModel.obterPorId(id))) {
    return res.status(404).json({ erro: "Livro não encontrado" });
  }
  const { ["AT NT"]: testamento, ...dados } = req.body;
  if (testamento !== undefined) dados.testamento = testamento;
  if (dados.nome !== undefined) dados.nome = dados.nome.trim();
  const livro = await livrosModel.editar(id, dados);
  res.status(200).json(apresentarLivro(livro));
}

export async function remover(req, res) {
  if (!idValido(req.params.id)) {
    return res.status(400).json({ erro: "O ID deve ser um número inteiro positivo" });
  }
  const id = Number(req.params.id);
  if (!(await livrosModel.obterPorId(id))) {
    return res.status(404).json({ erro: "Livro não encontrado" });
  }
  await livrosModel.remover(id);
  res.status(200).json({ mensagem: "Livro excluído com sucesso" });
}
