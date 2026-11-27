import { useState } from "react";

const formVazio = { nome: "", "AT NT": "AT", quantidadeCapitulos: "" };

export default function BookForm({ livro, loading, onSave, onCancel }) {
  const [dados, setDados] = useState(livro ? {
    nome: livro.nome,
    "AT NT": livro["AT NT"],
    quantidadeCapitulos: String(livro.quantidadeCapitulos),
  } : formVazio);

  function atualizar(campo, valor) {
    setDados((atuais) => ({ ...atuais, [campo]: valor }));
  }

  function submit(event) {
    event.preventDefault();
    onSave({ ...dados, nome: dados.nome.trim(), quantidadeCapitulos: Number(dados.quantidadeCapitulos) });
  }

  return (
    <form className="book-form" onSubmit={submit}>
      <div className="form-heading"><div><p className="eyebrow">CATÁLOGO BÍBLICO</p><h3>{livro ? "Editar livro" : "Adicionar livro"}</h3></div><button type="button" className="icon-button" onClick={onCancel} aria-label="Fechar formulário">×</button></div>
      <label>Nome do livro<input autoFocus maxLength={100} value={dados.nome} onChange={(event) => atualizar("nome", event.target.value)} placeholder="Ex.: Gênesis" required /></label>
      <div className="form-row">
        <label>Testamento<select value={dados["AT NT"]} onChange={(event) => atualizar("AT NT", event.target.value)}><option value="AT">Antigo Testamento</option><option value="NT">Novo Testamento</option></select></label>
        <label>Capítulos<input type="number" min="1" step="1" value={dados.quantidadeCapitulos} onChange={(event) => atualizar("quantidadeCapitulos", event.target.value)} placeholder="Ex.: 50" required /></label>
      </div>
      <div className="form-actions"><button type="button" className="cancel-button" onClick={onCancel} disabled={loading}>Cancelar</button><button type="submit" className="submit-button" disabled={loading}>{loading ? "Salvando..." : livro ? "Salvar alterações" : "Adicionar livro"}<span>→</span></button></div>
    </form>
  );
}
