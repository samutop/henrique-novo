import { useState } from "react";

export default function AuthForm({ onAuthenticate, loading, error, success }) {
  const [mode, setMode] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function submit(event) {
    event.preventDefault();
    const cadastro = mode === "cadastro";
    const resultado = await onAuthenticate(cadastro ? "cadastro" : "login", cadastro ? { nome, email, senha } : { email, senha });
    if (resultado === "cadastro-ok") setMode("login");
    if (resultado) setSenha("");
  }

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <a className="brand brand-light" href="#inicio"><span className="brand-mark">✦</span> Palavra & Livro</a>
        <div className="visual-copy"><p className="eyebrow">SABEDORIA PARA CADA DIA</p><h1>Descubra a beleza<br />de cada <em>palavra.</em></h1><p>Um espaço tranquilo para explorar os livros da Bíblia e aprofundar sua jornada.</p></div>
        <div className="visual-verse"><span>✦</span><p>“Lâmpada para os meus pés é a tua palavra,<br />e luz para o meu caminho.”</p><small>Salmos 119:105</small></div>
        <div className="visual-decoration" aria-hidden="true">✳</div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <p className="eyebrow">SEJA BEM-VINDO</p>
          <h2>{mode === "login" ? "Entre na sua conta" : "Crie sua conta"}</h2>
          <p className="auth-subtitle">{mode === "login" ? "Acesse seu espaço de leitura." : "Comece sua jornada pela Palavra."}</p>
          <div className="mode-switch">
            <button type="button" className={mode === "login" ? "mode active" : "mode"} onClick={() => setMode("login")}>Entrar</button>
            <button type="button" className={mode === "cadastro" ? "mode active" : "mode"} onClick={() => setMode("cadastro")}>Criar conta</button>
          </div>
          <form onSubmit={submit} className="auth-form">
            {mode === "cadastro" && <label>Nome completo<input autoComplete="name" value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Como podemos te chamar?" required /></label>}
            <label>E-mail<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" required /></label>
            <label>Senha<input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} value={senha} onChange={(event) => setSenha(event.target.value)} placeholder="Mínimo de 8 caracteres" required /></label>
            {error && <p className="notice error" role="alert">{error}</p>}
            {success && <p className="notice success" role="status">{success}</p>}
            <button type="submit" className="submit-button" disabled={loading}>{loading ? "Aguarde..." : mode === "login" ? "Entrar na biblioteca" : "Criar minha conta"}<span>→</span></button>
          </form>
          <p className="terms">Ao continuar, você poderá explorar e administrar o catálogo dos livros bíblicos.</p>
        </div>
        <div className="auth-bottom">Uma experiência simples, feita com cuidado <span>✦</span></div>
      </section>
    </main>
  );
}
