import { useState } from "react";
import { Car, Check, ExternalLink, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Star, X } from "lucide-react";

const empresa = {
  nome: "Auto Escola Parque das Árvores",
  unidade: "Unidade 2",
  telefone: "(11) 97976-0893",
  whatsapp: "5511979760893",
  endereco: "Av. Sen. Teotônio Vilela, 3065 - Cidade Dutra, São Paulo - SP, 04801-010",
  site: "https://autoescolaparquedasarvores.com.br/",
};

const categorias = [
  ["Categoria A", "Motocicletas", "Formação para conduzir motocicletas com segurança e confiança."],
  ["Categoria B", "Carros", "Aulas teóricas e práticas para conquistar sua primeira habilitação."],
  ["Categoria A + B", "Moto e carro", "Formação combinada para dirigir carro e motocicleta."],
];

const etapas = [
  ["01", "Matrícula", "Entre em contato e escolha a categoria desejada."],
  ["02", "Documentação", "Receba orientação sobre documentos e exames."],
  ["03", "Aulas teóricas", "Aprenda legislação e direção defensiva."],
  ["04", "Aulas práticas", "Treine com acompanhamento de instrutores."],
  ["05", "Prova", "Prepare-se para concluir o processo de habilitação."],
];

const avaliacoes = [
  "Ótimo lugar, ambiente agradável e um ótimo atendimento do Emerson, show de bola.",
  "Uma autoescola boa com instrutores atenciosos e gente boa demais!",
  "Entrei sem saber exatamente nada e não tinha nenhuma experiência com carro e moto.",
];

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [categoria, setCategoria] = useState("Categoria B");
  const [periodo, setPeriodo] = useState("Manhã");
  const menu = [["inicio", "Início"], ["categorias", "Habilitação"], ["etapas", "Como funciona"], ["avaliacoes", "Avaliações"], ["contato", "Contato"]];

  function abrirWhatsApp(mensagem = "Olá! Gostaria de receber informações sobre a habilitação.") {
    window.open(`https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener,noreferrer");
  }

  function irPara(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuAberto(false);
  }

  function enviarFormulario(evento) {
    evento.preventDefault();
    if (nome.trim().length < 3) return alert("Digite seu nome completo.");
    if (telefone.replace(/\D/g, "").length < 10) return alert("Digite um telefone válido.");
    abrirWhatsApp(`Olá! Meu nome é ${nome}. Tenho interesse em ${categoria}. Prefiro atendimento no período da ${periodo}. Meu telefone é ${telefone}.`);
  }

  const rota = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(empresa.endereco)}`;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
          <button type="button" onClick={() => irPara("inicio")} className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-500 text-white"><Car size={25} /></span>
            <span className="text-left"><strong className="block text-lg">Parque das Árvores</strong><span className="text-xs font-bold uppercase tracking-widest text-slate-500">Autoescola • Unidade 2</span></span>
          </button>
          <nav className="hidden items-center gap-6 lg:flex">{menu.map(([id, texto]) => <button type="button" key={id} onClick={() => irPara(id)} className="text-sm font-semibold text-slate-600 hover:text-orange-600">{texto}</button>)}</nav>
          <button type="button" onClick={() => abrirWhatsApp()} className="hidden items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-white hover:bg-emerald-600 md:flex"><MessageCircle size={19} /> WhatsApp</button>
          <button type="button" onClick={() => setMenuAberto(!menuAberto)} className="rounded-xl p-2 lg:hidden" aria-label="Abrir menu">{menuAberto ? <X /> : <Menu />}</button>
        </div>
        {menuAberto && <div className="border-t bg-white p-5 lg:hidden"><div className="grid gap-2">{menu.map(([id, texto]) => <button type="button" key={id} onClick={() => irPara(id)} className="rounded-xl px-4 py-3 text-left font-semibold hover:bg-slate-100">{texto}</button>)}</div></div>}
      </header>

      <section id="inicio" className="bg-slate-950 text-white">
        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-orange-300"><ShieldCheck size={18} /> Há mais de 22 anos formando motoristas</span>
            <h1 className="mt-7 text-5xl font-black leading-tight sm:text-6xl">Sua habilitação começa na <span className="text-orange-400">Parque das Árvores.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Metodologia simples e eficaz para dar segurança ao aluno, conquistar a habilitação e dirigir com tranquilidade.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => abrirWhatsApp()} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-4 font-bold text-white hover:bg-emerald-600">Falar pelo WhatsApp <MessageCircle size={19} /></button>
              <button type="button" onClick={() => irPara("categorias")} className="rounded-xl border border-white/30 px-7 py-4 font-bold hover:bg-white/10">Conhecer os serviços</button>
            </div>
            <div className="mt-10 flex flex-wrap gap-5 text-sm text-slate-300">{["Instrutores atenciosos", "Atendimento de qualidade", "Carro e moto"].map(t => <span key={t} className="flex items-center gap-2"><Check className="text-emerald-400" size={18} />{t}</span>)}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-400">Avaliações no Google</p>
            <div className="mt-4 flex items-center gap-4"><strong className="text-6xl">4,9</strong><div><div className="flex text-amber-400">{[1,2,3,4,5].map(n => <Star key={n} size={21} fill="currentColor" />)}</div><p className="mt-2 text-slate-300">582 avaliações no Google</p></div></div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">{[["Unidade", "Cidade Dutra"], ["Experiência", "Mais de 22 anos"], ["Modalidades", "Carro e moto"], ["Atendimento", "Segunda a sábado"]].map(([a,b]) => <div key={a} className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-xs uppercase tracking-wider text-slate-400">{a}</p><p className="mt-1 font-bold">{b}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section className="border-b bg-white"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-9 md:grid-cols-4">{[["22+", "Anos no mercado"], ["4,9", "Avaliação no Google"], ["582", "Avaliações"], ["A e B", "Categorias oferecidas"]].map(([n,t]) => <div key={t} className="text-center"><p className="text-3xl font-black">{n}</p><p className="mt-1 text-sm text-slate-500">{t}</p></div>)}</div></section>

      <section id="categorias" className="mx-auto max-w-7xl px-5 py-24">
        <p className="font-bold uppercase tracking-widest text-orange-600">Habilitação</p><h2 className="mt-3 text-4xl font-black sm:text-5xl">Escolha sua categoria</h2><p className="mt-4 text-lg text-slate-600">Preparação para carro, moto ou formação combinada.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">{categorias.map(([nomeCat, sub, desc]) => <article key={nomeCat} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-500 text-white"><Car size={27} /></div><p className="mt-7 text-sm font-bold uppercase tracking-widest text-slate-500">{sub}</p><h3 className="mt-2 text-2xl font-black">{nomeCat}</h3><p className="mt-3 leading-7 text-slate-600">{desc}</p><button type="button" onClick={() => abrirWhatsApp(`Olá! Tenho interesse na ${nomeCat}. Gostaria de receber mais informações.`)} className="mt-6 font-bold text-orange-600">Tenho interesse</button></article>)}</div>
      </section>

      <section id="etapas" className="bg-slate-900 py-24 text-white"><div className="mx-auto max-w-7xl px-5"><p className="font-bold uppercase tracking-widest text-orange-400">Passo a passo</p><h2 className="mt-3 text-4xl font-black sm:text-5xl">Simples do início ao fim</h2><div className="mt-12 grid gap-5 md:grid-cols-5">{etapas.map(([n,t,d]) => <article key={n} className="rounded-3xl border border-white/10 bg-white/5 p-6"><span className="text-3xl font-black text-orange-400">{n}</span><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{d}</p></article>)}</div></div></section>

      <section id="avaliacoes" className="bg-white py-24"><div className="mx-auto max-w-7xl px-5"><div className="text-center"><p className="font-bold uppercase tracking-widest text-orange-600">Comentários</p><h2 className="mt-3 text-4xl font-black sm:text-5xl">O que os alunos dizem</h2><p className="mt-4 font-bold">4,9 • 582 avaliações no Google</p></div><div className="mt-12 grid gap-6 md:grid-cols-3">{avaliacoes.map((texto, i) => <article key={i} className="rounded-3xl border border-slate-200 p-7 shadow-sm"><div className="flex text-amber-400">{[1,2,3,4,5].map(n => <Star key={n} size={18} fill="currentColor" />)}</div><p className="mt-5 text-lg leading-8 text-slate-700">“{texto}”</p><p className="mt-5 text-sm font-bold text-slate-500">Comentário publicado no Google</p></article>)}</div></div></section>

      <section className="bg-orange-500 py-20"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2"><div className="text-white"><p className="font-bold uppercase tracking-widest text-orange-100">Comece agora</p><h2 className="mt-3 text-4xl font-black sm:text-5xl">Dê o primeiro passo para sua habilitação.</h2><p className="mt-5 text-lg leading-8 text-orange-50">Preencha os dados para abrir uma conversa com a Unidade 2 pelo WhatsApp.</p></div><form onSubmit={enviarFormulario} className="grid gap-5 rounded-3xl bg-white p-8 shadow-2xl sm:grid-cols-2"><div className="sm:col-span-2"><label className="mb-2 block text-sm font-bold">Nome completo</label><input value={nome} onChange={e => setNome(e.target.value)} className="h-12 w-full rounded-xl border border-slate-300 px-4" placeholder="Digite seu nome" /></div><div className="sm:col-span-2"><label className="mb-2 block text-sm font-bold">Telefone ou WhatsApp</label><input value={telefone} onChange={e => setTelefone(e.target.value)} className="h-12 w-full rounded-xl border border-slate-300 px-4" placeholder="(11) 99999-9999" /></div><div><label className="mb-2 block text-sm font-bold">Categoria</label><select value={categoria} onChange={e => setCategoria(e.target.value)} className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4"><option>Categoria A</option><option>Categoria B</option><option>Categoria A + B</option><option>Renovação</option></select></div><div><label className="mb-2 block text-sm font-bold">Melhor período</label><select value={periodo} onChange={e => setPeriodo(e.target.value)} className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4"><option>Manhã</option><option>Tarde</option><option>Sábado</option></select></div><button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white sm:col-span-2">Conversar pelo WhatsApp <MessageCircle size={20} /></button></form></div></section>

      <section id="contato" className="bg-white py-20"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-3"><div><h3 className="text-xl font-black">{empresa.nome}</h3><p className="mt-1 font-semibold text-slate-500">{empresa.unidade}</p><p className="mt-5 leading-7 text-slate-600">Há mais de 22 anos oferecendo formação de qualidade para futuros motoristas.</p><a href={empresa.site} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-bold text-orange-600">Visitar site oficial <ExternalLink size={17} /></a></div><div><h3 className="font-black">Contato e endereço</h3><button type="button" onClick={() => abrirWhatsApp()} className="mt-5 flex items-center gap-3 text-left text-slate-600"><Phone size={18} className="text-orange-500" />{empresa.telefone}</button><p className="mt-4 flex items-start gap-3 text-slate-600"><MapPin size={18} className="mt-1 shrink-0 text-orange-500" />{empresa.endereco}</p></div><div><h3 className="font-black">Horário de funcionamento</h3><div className="mt-5 space-y-2 text-slate-600"><p><strong>Segunda a sexta:</strong> 08:00 às 18:00</p><p><strong>Sábado:</strong> 08:00 às 12:00</p><p><strong>Domingo:</strong> Fechado</p></div><a href={rota} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 font-bold text-white"><MapPin size={17} />Ver rota</a></div></div></section>

      <footer className="bg-slate-950 py-7 text-slate-400"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-sm sm:flex-row"><p>© 2026 {empresa.nome} • {empresa.unidade}</p><p>Cidade Dutra • São Paulo - SP</p></div></footer>
      <button type="button" onClick={() => abrirWhatsApp()} className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-4 font-black text-white shadow-xl" aria-label="Falar pelo WhatsApp"><MessageCircle size={22} /><span className="hidden sm:inline">WhatsApp</span></button>
    </main>
  );
}
