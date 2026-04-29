import { useState, useEffect, useMemo } from "react";

const CATEGORIES = [
  "Todos",
  "After Effects",
  "Expressões",
  "Efeitos Visuais",
  "Texto Animado",
  "Transições",
  "Loops",
  "Partículas",
  "Direção de Arte",
  "IA / Prompts",
];

const LEVELS = ["básico", "intermediário", "avançado"];

const INITIAL_DATA = [
  {
    id: "1",
    name: "Loop Infinito com Offset",
    aka: "Cycle Loop, Loop Expression",
    category: "Loops",
    level: "básico",
    purpose: "Repetir uma animação indefinidamente sem precisar copiar keyframes manualmente.",
    howTo: "Crie uma animação com pelo menos 2 keyframes. Na propriedade animada, Alt+clique no ícone de cronômetro e insira a expressão loopOut('cycle').",
    effects: "Nenhum efeito adicional necessário.",
    expression: "loopOut('cycle')",
    keywords: ["loop", "ciclo", "repetição", "infinito", "offset"],
    example: "Logotipo girando continuamente em um vídeo de identidade de marca ou fundo animado em loop para redes sociais.",
  },
  {
    id: "2",
    name: "Texto com Entrada Rápida",
    aka: "Text Animator, Fast In, Slam Down",
    category: "Texto Animado",
    level: "básico",
    purpose: "Animar letras ou palavras com entrada dinâmica e impactante, muito usada em motion para redes sociais.",
    howTo: "Selecione a camada de texto > Animate > Position ou Scale. Adicione um Range Selector. Ajuste o Offset e o Ease High/Low para entrada rápida com overshoot.",
    effects: "Text Animator nativo. Opcional: Motion Blur ativado.",
    expression: "",
    keywords: ["texto", "entrada", "animação", "letters", "redes sociais", "impacto"],
    example: "Título de campanha publicitária com cada palavra 'caindo' na tela em sequência para criar ritmo visual.",
  },
  {
    id: "3",
    name: "Wiggle Orgânico",
    aka: "Wiggle Expression, Camera Shake, Organic Movement",
    category: "Expressões",
    level: "intermediário",
    purpose: "Gerar movimento orgânico e aleatório em qualquer propriedade, simulando vibração, câmera na mão ou textura de vida.",
    howTo: "Alt+clique na propriedade desejada (posição, rotação, escala). Digite wiggle(frequência, amplitude). Ex: wiggle(3, 15) para tremer levemente.",
    effects: "Nenhum efeito necessário. Funciona em qualquer propriedade animável.",
    expression: "wiggle(3, 15)",
    keywords: ["wiggle", "tremor", "orgânico", "aleatorio", "camera shake", "vida"],
    example: "Câmera tremendo sutilmente em cena de ação publicitária, ou objeto flutuando em anúncio de produto.",
  },
  {
    id: "4",
    name: "Partículas de Atmosfera",
    aka: "Particle System, Dust, Bokeh Background",
    category: "Partículas",
    level: "intermediário",
    purpose: "Criar poeira, faíscas, bokeh ou partículas flutuantes que adicionam profundidade e atmosfera à cena.",
    howTo: "Crie uma solid preta > Aplique Effect > Simulation > CC Particle World. Ajuste Birth Rate, Longevity e Producer Radius. Configure Gravity negativa para partículas subirem.",
    effects: "CC Particle World. Adicione Glow e Blur para suavizar.",
    expression: "",
    keywords: ["partículas", "poeira", "bokeh", "atmosfera", "profundidade", "glitter"],
    example: "Poeira dourada flutuando sobre produto de luxo em anúncio premium de perfume ou joalheria.",
  },
  {
    id: "5",
    name: "Repeater para Padrões Infinitos",
    aka: "Shape Repeater, Pattern Generator, Infinite Grid",
    category: "After Effects",
    level: "intermediário",
    purpose: "Criar padrões geométricos repetidos a partir de uma única forma, gerando fundos complexos com facilidade.",
    howTo: "Crie uma Shape Layer com uma forma básica. No Contents, clique em Add > Repeater. Ajuste Copies, Offset e Transform do Repeater para criar grade ou espiral.",
    effects: "Shape Layer nativo. Combine com Trim Paths para animações de construção.",
    expression: "",
    keywords: ["repeater", "padrão", "grid", "geométrico", "fundo", "formas", "infinito"],
    example: "Fundo geométrico animado para vinheta de programa ou identidade de marca com padrão único.",
  },
  {
    id: "6",
    name: "Turbulent Displace para Movimento Orgânico",
    aka: "Warp, Liquid, Organic Distortion",
    category: "Efeitos Visuais",
    level: "intermediário",
    purpose: "Distorcer imagens, texto ou formas de maneira fluida e orgânica, simulando calor, líquido ou energia.",
    howTo: "Aplique Effect > Distort > Turbulent Displace na camada. Ajuste Amount e Size. Para animar, Alt+clique em Evolution e insira expressão: time*80.",
    effects: "Turbulent Displace. Combine com Glow para efeito energético.",
    expression: "time * 80",
    keywords: ["turbulence", "distorção", "orgânico", "liquid", "calor", "warp", "energia"],
    example: "Logotipo se dissolvendo em chamas ou água em intro de produto de alto impacto.",
  },
  {
    id: "7",
    name: "Set Matte",
    aka: "Matte, Alpha Matte, Track Matte",
    category: "After Effects",
    level: "intermediário",
    purpose: "Usar uma camada como máscara para revelar ou ocultar outra, criando recortes complexos e transições elegantes.",
    howTo: "Posicione a camada de matte acima da camada alvo. Na camada alvo, vá em TrkMat e selecione Alpha Matte ou Luma Matte. A camada acima define a transparência.",
    effects: "Track Matte nativo. Combine com formas animadas para transições.",
    expression: "",
    keywords: ["matte", "mascara", "alpha", "recorte", "track matte", "reveal", "transição"],
    example: "Texto revelando paisagem ao fundo em abertura de campanha turística ou apresentação corporativa.",
  },
  {
    id: "8",
    name: "CC Bend It para Balanço",
    aka: "Bend, Flex, Wobble",
    category: "Efeitos Visuais",
    level: "básico",
    purpose: "Dobrar ou curvar uma camada de imagem ou forma como se fosse flexível, criando balanço ou flexão.",
    howTo: "Aplique Effect > Distort > CC Bend It. Defina os pontos Start e End nos extremos do objeto. Anime o parâmetro Bend entre valores positivos e negativos.",
    effects: "CC Bend It.",
    expression: "",
    keywords: ["bend", "balanço", "curva", "flexivel", "onda", "wobble", "elastico"],
    example: "Planta ou personagem balançando ao vento em comercial de produtos naturais ou animação infantil.",
  },
  {
    id: "9",
    name: "Mosaic para Pixel Art",
    aka: "Pixelate, Mosaic Effect, Glitch Pixel",
    category: "Efeitos Visuais",
    level: "básico",
    purpose: "Pixelizar uma imagem ou vídeo, criando estética retrô, glitch digital ou transições de pixelização.",
    howTo: "Aplique Effect > Stylize > Mosaic. Ajuste Horizontal Blocks e Vertical Blocks. Para transição, anime os valores de muitos blocos para poucos durante a entrada.",
    effects: "Mosaic. Combine com Posterize Time para glitch mais agressivo.",
    expression: "",
    keywords: ["pixel", "mosaic", "pixelado", "retro", "glitch", "8bit", "digital"],
    example: "Imagem de produto se formando pixel a pixel para revelar anúncio de produto tech ou game.",
  },
  {
    id: "10",
    name: "Find Edges para Visual de Contorno",
    aka: "Edge Detection, Outline, Sketch Look",
    category: "Direção de Arte",
    level: "básico",
    purpose: "Converter qualquer imagem ou vídeo em visual de contornos, criando estética de esboço ou animação em outline.",
    howTo: "Aplique Effect > Stylize > Find Edges. Ative Invert para contornos escuros em fundo branco ou deixe para brilho em fundo preto. Combine com Hue/Saturation para colorir as bordas.",
    effects: "Find Edges + Hue/Saturation opcional.",
    expression: "",
    keywords: ["find edges", "contorno", "outline", "esboço", "sketch", "borda", "artistico"],
    example: "Cena em live-action se transformando em animação de contorno para peça publicitária criativa de marca de arte.",
  },
];

const defaultForm = {
  name: "",
  aka: "",
  category: "After Effects",
  level: "básico",
  purpose: "",
  howTo: "",
  effects: "",
  expression: "",
  keywords: "",
  example: "",
};

const LEVEL_COLORS = {
  básico: { bg: "#0d2a1a", text: "#4ade80", border: "#166534" },
  intermediário: { bg: "#1a2a0d", text: "#facc15", border: "#854d0e" },
  avançado: { bg: "#2a0d1a", text: "#f87171", border: "#991b1b" },
};

const CAT_COLORS = {
  "After Effects": "#2962FF",
  "Expressões": "#7C3AED",
  "Efeitos Visuais": "#0891B2",
  "Texto Animado": "#DB2777",
  "Transições": "#059669",
  "Loops": "#D97706",
  "Partículas": "#4F46E5",
  "Direção de Arte": "#BE185D",
  "IA / Prompts": "#0EA5E9",
};

function Badge({ level }) {
  const s = LEVEL_COLORS[level] || LEVEL_COLORS["básico"];
  return (
    <span style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}`, borderRadius: 4, padding: "2px 10px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
      {level}
    </span>
  );
}

function CatBadge({ cat }) {
  const color = CAT_COLORS[cat] || "#2962FF";
  return (
    <span style={{ background: color + "22", color: color, border: `1px solid ${color}55`, borderRadius: 4, padding: "2px 10px", fontSize: 11, fontWeight: 600, letterSpacing: 0.5 }}>
      {cat}
    </span>
  );
}

function Modal({ item, onClose }) {
  if (!item) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0f1117", border: "1px solid #1e2235", borderRadius: 16, maxWidth: 680, width: "100%", maxHeight: "90vh", overflowY: "auto", padding: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 700, margin: 0 }}>{item.name}</h2>
            {item.aka && <p style={{ color: "#64748b", fontSize: 13, margin: "4px 0 0" }}>Também conhecido como: {item.aka}</p>}
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 22, lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          <CatBadge cat={item.category} />
          <Badge level={item.level} />
        </div>
        {[
          ["Para que serve", item.purpose],
          ["Como fazer no After Effects", item.howTo],
          ["Efeitos usados", item.effects],
          item.expression ? ["Expressão", item.expression] : null,
          ["Exemplo em vídeo publicitário", item.example],
        ].filter(Boolean).map(([label, val]) => (
          <div key={label} style={{ marginBottom: 18 }}>
            <p style={{ color: "#2962FF", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, margin: "0 0 6px" }}>{label}</p>
            {label === "Expressão" ? (
              <code style={{ display: "block", background: "#0a0d14", border: "1px solid #1e2235", borderRadius: 8, padding: "10px 14px", color: "#a5f3fc", fontSize: 14, fontFamily: "monospace" }}>{val}</code>
            ) : (
              <p style={{ color: "#cbd5e1", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{val}</p>
            )}
          </div>
        ))}
        {item.keywords?.length > 0 && (
          <div>
            <p style={{ color: "#2962FF", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, margin: "0 0 8px" }}>Palavras-chave</p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {item.keywords.map(k => (
                <span key={k} style={{ background: "#1e2235", color: "#94a3b8", borderRadius: 4, padding: "3px 10px", fontSize: 12 }}>#{k}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EditModal({ item, onClose, onSave }) {
  const [form, setForm] = useState(item ? { ...item, keywords: Array.isArray(item.keywords) ? item.keywords.join(", ") : item.keywords } : { ...defaultForm });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.name.trim()) return alert("Nome é obrigatório.");
    const kws = typeof form.keywords === "string" ? form.keywords.split(",").map(k => k.trim()).filter(Boolean) : form.keywords;
    onSave({ ...form, keywords: kws, id: form.id || String(Date.now()) });
  };

  const fieldStyle = { width: "100%", background: "#0a0d14", border: "1px solid #1e2235", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box" };
  const labelStyle = { color: "#64748b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0f1117", border: "1px solid #1e2235", borderRadius: 16, maxWidth: 640, width: "100%", maxHeight: "90vh", overflowY: "auto", padding: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: 0 }}>{item ? "Editar item" : "Novo item"}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 22 }}>✕</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[["name", "Nome *", "text"], ["aka", "Também conhecido como", "text"]].map(([k, lbl]) => (
            <div key={k} style={{ gridColumn: k === "name" ? "1 / -1" : undefined }}>
              <label style={labelStyle}>{lbl}</label>
              <input value={form[k]} onChange={e => set(k, e.target.value)} style={fieldStyle} />
            </div>
          ))}
          <div>
            <label style={labelStyle}>Categoria</label>
            <select value={form.category} onChange={e => set("category", e.target.value)} style={fieldStyle}>
              {CATEGORIES.filter(c => c !== "Todos").map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Nível</label>
            <select value={form.level} onChange={e => set("level", e.target.value)} style={fieldStyle}>
              {LEVELS.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
        </div>
        {[["purpose", "Para que serve"], ["howTo", "Como fazer no After Effects"], ["effects", "Efeitos usados"], ["expression", "Expressão (se houver)"], ["keywords", "Palavras-chave (separadas por vírgula)"], ["example", "Exemplo em vídeo publicitário"]].map(([k, lbl]) => (
          <div key={k} style={{ marginTop: 16 }}>
            <label style={labelStyle}>{lbl}</label>
            <textarea value={form[k]} onChange={e => set(k, e.target.value)} rows={k === "howTo" || k === "example" ? 3 : 2} style={{ ...fieldStyle, resize: "vertical" }} />
          </div>
        ))}
        <div style={{ display: "flex", gap: 12, marginTop: 24, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 20px", borderRadius: 8, border: "1px solid #1e2235", background: "none", color: "#94a3b8", cursor: "pointer", fontSize: 14 }}>Cancelar</button>
          <button onClick={handleSave} style={{ padding: "10px 24px", borderRadius: 8, border: "none", background: "#2962FF", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>Salvar</button>
        </div>
      </div>
    </div>
  );
}

function Card({ item, onClick, onEdit, onDelete }) {
  const color = CAT_COLORS[item.category] || "#2962FF";
  return (
    <div onClick={onClick} style={{ background: "#0f1117", border: `1px solid #1e2235`, borderRadius: 12, padding: 20, cursor: "pointer", position: "relative", transition: "border-color 0.15s", borderTop: `3px solid ${color}` }}
      onMouseEnter={e => e.currentTarget.style.borderColor = color}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e2235"; e.currentTarget.style.borderTopColor = color; }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div style={{ flex: 1, paddingRight: 8 }}>
          <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700, margin: 0, lineHeight: 1.4 }}>{item.name}</h3>
          {item.aka && <p style={{ color: "#475569", fontSize: 11, margin: "3px 0 0" }}>{item.aka}</p>}
        </div>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }} onClick={e => e.stopPropagation()}>
          <button onClick={() => onEdit(item)} style={{ background: "#1e2235", border: "none", borderRadius: 6, padding: "5px 8px", cursor: "pointer", color: "#94a3b8", fontSize: 12 }}>✏️</button>
          <button onClick={() => onDelete(item.id)} style={{ background: "#1e2235", border: "none", borderRadius: 6, padding: "5px 8px", cursor: "pointer", color: "#f87171", fontSize: 12 }}>🗑</button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
        <CatBadge cat={item.category} />
        <Badge level={item.level} />
      </div>
      <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6, margin: 0, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{item.purpose}</p>
      {item.expression && (
        <div style={{ marginTop: 12 }}>
          <code style={{ background: "#0a0d14", border: "1px solid #1e2235", borderRadius: 6, padding: "4px 10px", color: "#a5f3fc", fontSize: 12, fontFamily: "monospace" }}>{item.expression}</code>
        </div>
      )}
      {item.keywords?.length > 0 && (
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 10 }}>
          {item.keywords.slice(0, 4).map(k => (
            <span key={k} style={{ background: "#1e2235", color: "#475569", borderRadius: 4, padding: "2px 7px", fontSize: 11 }}>#{k}</span>
          ))}
          {item.keywords.length > 4 && <span style={{ color: "#475569", fontSize: 11, padding: "2px 4px" }}>+{item.keywords.length - 4}</span>}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("motionlib_items");
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch { return INITIAL_DATA; }
  });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [levelFilter, setLevelFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [addingNew, setAddingNew] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    try { localStorage.setItem("motionlib_items", JSON.stringify(items)); } catch {}
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items.filter(item => {
      const catMatch = category === "Todos" || item.category === category;
      const lvlMatch = levelFilter === "Todos" || item.level === levelFilter;
      const searchMatch = !q || [item.name, item.aka, item.purpose, item.howTo, ...(item.keywords || [])].join(" ").toLowerCase().includes(q);
      return catMatch && lvlMatch && searchMatch;
    });
  }, [items, search, category, levelFilter]);

  const counts = useMemo(() => {
    const c = {};
    CATEGORIES.forEach(cat => {
      c[cat] = cat === "Todos" ? items.length : items.filter(i => i.category === cat).length;
    });
    return c;
  }, [items]);

  const handleSave = (item) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === item.id);
      return exists ? prev.map(i => i.id === item.id ? item : i) : [...prev, item];
    });
    setEditing(null);
    setAddingNew(false);
  };

  const handleDelete = (id) => {
    if (confirm("Remover este item da biblioteca?")) {
      setItems(prev => prev.filter(i => i.id !== id));
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#070a10", color: "#e2e8f0", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{ background: "#0a0d14", borderBottom: "1px solid #1e2235", padding: "0 24px", height: 60, display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 50 }}>
        <button onClick={() => setSidebarOpen(v => !v)} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 4, fontSize: 20, lineHeight: 1 }}>☰</button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: "#2962FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 14 }}>▶</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 16, color: "#fff", letterSpacing: -0.5 }}>Motion Library</span>
        </div>
        <div style={{ flex: 1, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#475569", fontSize: 16 }}>🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar técnica, efeito, expressão…"
              style={{ width: "100%", background: "#0f1117", border: "1px solid #1e2235", borderRadius: 10, padding: "10px 16px 10px 44px", color: "#e2e8f0", fontSize: 15, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}
            />
          </div>
        </div>
        <button onClick={() => setAddingNew(true)} style={{ background: "#2962FF", border: "none", borderRadius: 8, padding: "8px 18px", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Novo
        </button>
      </header>

      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        {sidebarOpen && (
          <aside style={{ width: 220, background: "#0a0d14", borderRight: "1px solid #1e2235", padding: "20px 12px", flexShrink: 0, position: "sticky", top: 60, height: "calc(100vh - 60px)", overflowY: "auto" }}>
            <p style={{ color: "#475569", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, padding: "0 8px", marginBottom: 8 }}>Categorias</p>
            {CATEGORIES.map(cat => {
              const active = category === cat;
              const color = cat === "Todos" ? "#2962FF" : CAT_COLORS[cat] || "#2962FF";
              return (
                <button key={cat} onClick={() => setCategory(cat)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: active ? color + "22" : "none", border: active ? `1px solid ${color}44` : "1px solid transparent", borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: active ? color : "#64748b", fontSize: 13, fontWeight: active ? 700 : 400, marginBottom: 2, textAlign: "left", transition: "all 0.1s" }}>
                  <span>{cat}</span>
                  <span style={{ background: active ? color + "33" : "#1e2235", color: active ? color : "#475569", borderRadius: 4, padding: "1px 7px", fontSize: 11, fontWeight: 600 }}>{counts[cat]}</span>
                </button>
              );
            })}
            <p style={{ color: "#475569", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, padding: "0 8px", margin: "20px 0 8px" }}>Nível</p>
            {["Todos", ...LEVELS].map(l => {
              const active = levelFilter === l;
              const lc = l === "Todos" ? null : LEVEL_COLORS[l];
              return (
                <button key={l} onClick={() => setLevelFilter(l)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, background: active ? (lc ? lc.bg : "#1e2235") : "none", border: "1px solid transparent", borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: active ? (lc ? lc.text : "#fff") : "#64748b", fontSize: 13, fontWeight: active ? 700 : 400, marginBottom: 2, textAlign: "left" }}>
                  {lc && <span style={{ width: 6, height: 6, borderRadius: "50%", background: lc.text, display: "inline-block", flexShrink: 0 }} />}
                  {l}
                </button>
              );
            })}
          </aside>
        )}

        {/* Main */}
        <main style={{ flex: 1, padding: 24, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <h1 style={{ color: "#f1f5f9", fontSize: 18, fontWeight: 700, margin: 0 }}>
                {category === "Todos" ? "Todos os efeitos" : category}
              </h1>
              <p style={{ color: "#475569", fontSize: 13, margin: "3px 0 0" }}>{filtered.length} item{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}</p>
            </div>
            {search && (
              <button onClick={() => setSearch("")} style={{ background: "#1e2235", border: "none", borderRadius: 6, padding: "6px 12px", color: "#94a3b8", cursor: "pointer", fontSize: 13 }}>Limpar busca ✕</button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
              <p style={{ color: "#475569", fontSize: 16 }}>Nenhum resultado encontrado.</p>
              <p style={{ color: "#334155", fontSize: 13 }}>Tente outra palavra-chave ou adicione um novo item.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {filtered.map(item => (
                <Card key={item.id} item={item} onClick={() => setSelected(item)} onEdit={() => setEditing(item)} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </main>
      </div>

      {selected && <Modal item={selected} onClose={() => setSelected(null)} />}
      {(addingNew || editing) && (
        <EditModal item={editing} onClose={() => { setEditing(null); setAddingNew(false); }} onSave={handleSave} />
      )}
    </div>
  );
}
