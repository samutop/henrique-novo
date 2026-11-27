import { useEffect, useMemo, useState } from "react";
import AuthForm from "./components/AuthForm.jsx";
import BookForm from "./components/BookForm.jsx";
import BookList from "./components/BookList.jsx";
import Notice from "./components/Notice.jsx";
import { requisitar } from "./services/api.js";

function lerSessaoSalva() {
  try {
    return JSON.parse(localStorage.getItem("sessao-biblia") || "null");
  } catch {
    localStorage.removeItem("sessao-biblia");
    return null;
  }
}

export default function App() {
  const [sessao, setSessao] = useState(lerSessaoSalva);
  const [livros, setLivros] = useState([]);
  const [busca, setBusca] = useState("");
  const [testamento, setTestamento] = useState("Todos");
  const [livroEditando, setLivroEditando] = useState(null);
  const [formAberto, setFormAberto] = useState(false);
  const [carregandoLivros, setCarregandoLivros] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [excluindoId, setExcluindoId] = useState(null);
  const [carregandoAuth, setCarregandoAuth] = useState(false);
  const [aviso, setAviso] = useState("");
  const [erro, setErro] = useState("");

  async function carregarLivros() {
    setCarregandoLivros(true);
    try {
      const dados = await requisitar("/livros");
      setLivros(dados);
      setErro("");
    } catch (falha) {
      setErro(falha.message);
    } finally {
      setCarregandoLivros(false);
    }
  }

  useEffect(() => {
    carregarLivros();
  }, []);

  async function autenticar(modo, credenciais) {
    setCarregandoAuth(true);
    setErro("");
    setAviso("");
    try {
      const dados = await requisitar(`/usuarios/${modo}`, {
        method: "POST",
        body: JSON.stringify(credenciais),
      });
      if (modo === "cadastro") {
        setAviso(`${dados.mensagem}. Agora entre com seu e-mail e senha.`);
        return "cadastro-ok";
      }
      if (!dados.token) throw new Error("A API não retornou o token JWT esperado.");
      const novaSessao = { token: dados.token, usuario: dados.usuario };
      localStorage.setItem("sessao-biblia", JSON.stringify(novaSessao));
      setSessao(novaSessao);
      setAviso(dados.mensagem);
      return true;
    } catch (falha) {
      setErro(falha.message);
      return false;
    } finally {
      setCarregandoAuth(false);
    }
  }

  function encerrarSessao(mensagem = "Sessão encerrada.") {
    localStorage.removeItem("sessao-biblia");
    setSessao(null);
    setFormAberto(false);
    setLivroEditando(null);
    setAviso(mensagem);
  }

  async function executarAcao(callback) {
    setErro("");
    setAviso("");
    try {
      await callback();
      return true;
    } catch (falha) {
      if (falha.status === 401) {
        encerrarSessao("Sua sessão expirou. Entre novamente para continuar.");
      }
      setErro(falha.message);
      return false;
    }
  }

  async function salvarLivro(dados) {
    setSalvando(true);
    const editando = Boolean(livroEditando);
    const sucesso = await executarAcao(async () => {
      const livroSalvo = await requisitar(editando ? `/livros/${livroEditando.id}` : "/livros", {
        method: editando ? "PATCH" : "POST",
        token: sessao.token,
        body: JSON.stringify(dados),
      });
      setLivros((atuais) => editando
        ? atuais.map((livro) => livro.id === livroSalvo.id ? livroSalvo : livro)
        : [...atuais, livroSalvo].sort((a, b) => a.id - b.id));
      setFormAberto(false);
      setLivroEditando(null);
      setAviso(editando ? "Livro atualizado com sucesso." : "Livro cadastrado com sucesso.");
    });
    setSalvando(false);
    return sucesso;
  }

  async function excluirLivro(livro) {
    if (!window.confirm(`Deseja excluir “${livro.nome}”?`)) return;
    setExcluindoId(livro.id);
    await executarAcao(async () => {
      await requisitar(`/livros/${livro.id}`, { method: "DELETE", token: sessao.token });
      setLivros((atuais) => atuais.filter((item) => item.id !== livro.id));
      setAviso(`“${livro.nome}” foi excluído.`);
    });
    setExcluindoId(null);
  }

  const livrosFiltrados = useMemo(() => livros.filter((livro) => {
    const correspondeNome = livro.nome.toLocaleLowerCase("pt-BR").includes(busca.toLocaleLowerCase("pt-BR"));
    const correspondeTestamento = testamento === "Todos" || livro["AT NT"] === testamento;
    return correspondeNome && correspondeTestamento;
  }), [busca, livros, testamento]);

  if (!sessao) return <AuthForm onAuthenticate={autenticar} loading={carregandoAuth} error={erro} success={aviso} />;

  return (
    <main className="catalog-page">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Página inicial"><span className="brand-mark">✦</span> Palavra & Livro</a>
        <div className="profile"><span>Olá, {sessao.usuario.nome.split(" ")[0]}</span><button className="text-button" onClick={() => encerrarSessao()}>Sair</button></div>
      </header>
      <section className="catalog-hero" id="inicio">
        <p className="eyebrow">BIBLIOTECA SAGRADA · {livros.length || 66} LIVROS</p>
        <h1>Uma jornada pela<br /><em>Palavra.</em></h1>
        <p className="hero-copy">Encontre um livro, explore os testamentos e comece sua leitura.</p>
        <div className="catalog-stats"><span><strong>{livros.length}</strong> livros</span><span><strong>2</strong> testamentos</span><span><strong>{livros.reduce((soma, livro) => soma + livro.quantidadeCapitulos, 0)}</strong> capítulos</span></div>
      </section>
      <section className="library">
        <div className="section-heading"><div><p className="eyebrow">EXPLORE</p><h2>Todos os livros</h2></div><div className="section-tools"><a className="docs-link" href="/api-docs" target="_blank" rel="noreferrer">Documentação da API ↗</a><button className="add-button" onClick={() => { setLivroEditando(null); setFormAberto(true); setErro(""); }}>+ Novo livro</button></div></div>
        <div className="filters">
          <label className="search-box"><span aria-hidden="true">⌕</span><input value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar livro..." aria-label="Buscar livro" /></label>
          <div className="filter-tabs" aria-label="Filtrar por testamento">{["Todos", "AT", "NT"].map((item) => <button key={item} className={testamento === item ? "filter active" : "filter"} onClick={() => setTestamento(item)}>{item === "AT" ? "Antigo" : item === "NT" ? "Novo" : item}</button>)}</div>
        </div>
        <Notice variant="error">{erro}</Notice><Notice>{aviso}</Notice>
        {formAberto && <BookForm key={livroEditando?.id ?? "novo"} livro={livroEditando} loading={salvando} onSave={salvarLivro} onCancel={() => { setFormAberto(false); setLivroEditando(null); }} />}
        <BookList livros={livrosFiltrados} loading={carregandoLivros} deletingId={excluindoId} onEdit={(livro) => { setLivroEditando(livro); setFormAberto(true); setErro(""); }} onDelete={excluirLivro} />
        <button className="refresh-button" onClick={carregarLivros} disabled={carregandoLivros}>{carregandoLivros ? "Atualizando…" : "Atualizar lista"}</button>
      </section>
      <footer className="footer">Feito para uma leitura com propósito <span>✦</span></footer>
    </main>
  );
}
