export async function requisitar(url, { token, ...opcoes } = {}) {
  const headers = new Headers(opcoes.headers ?? {});
  if (opcoes.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let resposta;
  try {
    resposta = await fetch(url, { ...opcoes, headers });
  } catch {
    throw new Error("Falha de comunicação com a API. Confira se o backend está iniciado.");
  }

  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    const erro = new Error(dados.mensagem || dados.erro || "Não foi possível concluir a solicitação.");
    erro.status = resposta.status;
    throw erro;
  }
  return dados;
}
