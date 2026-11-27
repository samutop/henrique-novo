function BookItem({ livro, onEdit, onDelete, deleting }) {
  return (
    <article className="book-card">
      <div className={`book-symbol ${livro["AT NT"] === "NT" ? "new" : "old"}`}>{String(livro.id).padStart(2, "0")}</div>
      <div className="book-card-info"><span className="book-testament">{livro["AT NT"] === "AT" ? "ANTIGO TESTAMENTO" : "NOVO TESTAMENTO"}</span><h3>{livro.nome}</h3><span className="chapter-count">{livro.quantidadeCapitulos} capítulos</span></div>
      <div className="book-actions"><button type="button" className="icon-button" onClick={() => onEdit(livro)} aria-label={`Editar ${livro.nome}`} title="Editar">✎</button><button type="button" className="icon-button danger-button" onClick={() => onDelete(livro)} disabled={deleting} aria-label={`Excluir ${livro.nome}`} title={deleting ? "Excluindo..." : "Excluir"}>⌫</button></div>
    </article>
  );
}

export default function BookList({ livros, loading, deletingId, onEdit, onDelete }) {
  if (loading) return <p className="empty" role="status">Carregando livros…</p>;
  if (livros.length === 0) return <p className="empty">Nenhum livro cadastrado. Adicione o primeiro para começar.</p>;
  return <div className="book-grid">{livros.map((livro) => <BookItem key={livro.id} livro={livro} onEdit={onEdit} onDelete={onDelete} deleting={deletingId === livro.id} />)}</div>;
}
