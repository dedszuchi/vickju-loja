import { useState, useEffect } from "react";

const WA_NUMBER = "5547997050479";
const ADMIN_PASS = "vickju";
const ALL_SIZES  = ["1","2","3","4","6","8","10","12","14","16"];
const SIZE_GROUPS = [
  { label:"Bebê",     sizes:["1","2","3"] },
  { label:"Infantil", sizes:["4","6","8"] },
  { label:"Juvenil",  sizes:["10","12","14","16"] },
];
const MIN_ATACADO = 200; // mínimo de peças para atacado
const MIN_VAREJO  = 30;  // mínimo de peças para varejo

const DEFAULT = [
  { id:1, ref:"1610", name:"Conj. Fem. Inf. Moletom Básico",     priceA:25.90, priceV:45.90, category:"Conjuntos", gender:"Feminino",  sizes:["1","2","3","4","6","8"], imageUrl:"", bg:"#2E3A59", active:true, colecao:"Básicos" },
  { id:2, ref:"1611", name:"Conj. Masc. Inf. Moletom Básico",    priceA:25.90, priceV:45.90, category:"Conjuntos", gender:"Masculino", sizes:["1","2","3","4","6","8"], imageUrl:"", bg:"#3A5940", active:true, colecao:"Básicos" },
  { id:3, ref:"2201", name:"Conj. Fem. Juv. Moletom Estampado",  priceA:39.90, priceV:69.90, category:"Conjuntos", gender:"Feminino",  sizes:["10","12","14","16"],     imageUrl:"", bg:"#C47C8C", active:true, colecao:"Inverno 2025" },
  { id:4, ref:"2202", name:"Conj. Masc. Juv. Moletom Estampado", priceA:39.90, priceV:69.90, category:"Conjuntos", gender:"Masculino", sizes:["10","12","14","16"],     imageUrl:"", bg:"#2E5975", active:true, colecao:"Inverno 2025" },
  { id:5, ref:"0801", name:"Pijama Fem. Inf. Malha",              priceA:29.90, priceV:52.90, category:"Pijamas",   gender:"Feminino",  sizes:["1","2","3","4","6","8"], imageUrl:"", bg:"#8C5975", active:true, colecao:"Inverno 2025" },
  { id:6, ref:"0802", name:"Pijama Masc. Inf. Malha",             priceA:29.90, priceV:52.90, category:"Pijamas",   gender:"Masculino", sizes:["1","2","3","4","6","8"], imageUrl:"", bg:"#3A5940", active:true, colecao:"Inverno 2025" },
  { id:7, ref:"3001", name:"Calça Inf. Moletom com Punho",        priceA:21.90, priceV:39.90, category:"Calças",    gender:"Unissex",   sizes:["1","2","3","4","6","8"], imageUrl:"", bg:"#4A4A4A", active:true, colecao:"Básicos" },
  { id:8, ref:"4001", name:"Vestido Inf. Malha Estampado",        priceA:34.90, priceV:59.90, category:"Vestidos",  gender:"Feminino",  sizes:["1","2","3","4","6","8"], imageUrl:"", bg:"#E08080", active:true, colecao:"Verão 2025" },
];
const fmt = v => (Number(v)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const KEY = "vickju:products";

async function storageLoad() {
  try {
    const r = await window.storage.get(KEY);
    if (r) {
      const data = JSON.parse(r.value);
      // Migra produtos antigos que usavam "price" para priceA/priceV
      return data.map(p => ({
        ...p,
        priceA: p.priceA ?? p.price ?? 0,
        priceV: p.priceV ?? (p.price ? p.price * 1.7 : 0),
        colecao: p.colecao || "Outros",
      }));
    }
  } catch {}
  return null;
}
async function storageSave(list) {
  try { await window.storage.set(KEY, JSON.stringify(list)); } catch {}
}

// Retorna os grupos disponíveis para um produto, com os tamanhos que ele tem
function getAvailGroups(product) {
  return SIZE_GROUPS
    .map(g => ({ ...g, sizes: g.sizes.filter(sz => product.sizes.includes(sz)) }))
    .filter(g => g.sizes.length > 0);
}


// ── TELA DE SELEÇÃO DE PERFIL ─────────────────────────────
function TelaEscolha({ onEscolha }) {
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#FDE8EF 0%,#FAF0F5 40%,#F5E8F5 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"2rem",fontFamily:"'Nunito',sans-serif"}}>

      {/* Logo */}
      <div style={{textAlign:"center",marginBottom:36}}>

        <p style={{fontSize:34,fontWeight:900,letterSpacing:4,color:"#2A1018",lineHeight:1}}>VICKJU</p>
        <p style={{fontSize:11,color:"#E8608A",letterSpacing:5,textTransform:"uppercase",marginTop:5,fontWeight:800}}>Confecções</p>
        <p style={{color:"#C090A0",fontSize:13,marginTop:10}}>Moda Infantil & Juvenil</p>
      </div>

      <p style={{color:"#2A1018",fontSize:17,fontWeight:800,marginBottom:6,textAlign:"center"}}>Como você quer comprar?</p>
      <p style={{color:"#C090A0",fontSize:13,marginBottom:24,textAlign:"center"}}>Escolha seu perfil para ver os preços corretos</p>

      <div style={{display:"flex",flexDirection:"column",gap:14,width:"100%",maxWidth:460}}>

        {/* ATACADO */}
        <button onClick={()=>onEscolha("atacado")} style={{background:"none",border:"none",cursor:"pointer",padding:0,textAlign:"left"}}>
          <div style={{background:"linear-gradient(135deg,#C84050,#E8608A)",borderRadius:18,padding:"22px 26px",boxShadow:"0 6px 24px rgba(200,64,80,.35)",transition:"all .2s"}}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:44,height:44,borderRadius:12,background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🏭</div>
                <div>
                  <p style={{fontSize:21,fontWeight:900,color:"#fff",marginBottom:2}}>Atacado</p>
                  <p style={{fontSize:13,color:"rgba(255,255,255,.8)"}}>Sou lojista ou revendedor</p>
                </div>
              </div>
              <span style={{fontSize:22,color:"rgba(255,255,255,.8)",fontWeight:900}}>→</span>
            </div>
            <div style={{marginTop:14,display:"flex",gap:7,flexWrap:"wrap"}}>
              {["Mín. "+MIN_ATACADO+" pç","Preço de Fábrica","Grade Palito"].map(t=>(
                <span key={t} style={{background:"rgba(255,255,255,.2)",color:"#fff",fontSize:11,padding:"3px 11px",borderRadius:20,fontWeight:700}}>{t}</span>
              ))}
            </div>
          </div>
        </button>

        {/* VAREJO */}
        <button onClick={()=>onEscolha("varejo")} style={{background:"none",border:"none",cursor:"pointer",padding:0,textAlign:"left"}}>
          <div style={{background:"linear-gradient(135deg,#C84050,#E8608A)",borderRadius:18,padding:"22px 26px",boxShadow:"0 6px 24px rgba(200,64,80,.35)",transition:"all .2s"}}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:44,height:44,borderRadius:12,background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🛍️</div>
                <div>
                  <p style={{fontSize:21,fontWeight:900,color:"#fff",marginBottom:2}}>Varejo</p>
                  <p style={{fontSize:13,color:"rgba(255,255,255,.8)"}}>Consumidor Final</p>
                </div>
              </div>
              <span style={{fontSize:22,color:"rgba(255,255,255,.8)",fontWeight:900}}>→</span>
            </div>
            <div style={{marginTop:14,display:"flex",gap:7,flexWrap:"wrap"}}>
              {["Mín. "+MIN_VAREJO+" pç","Preço Varejo","Grade Palito"].map(t=>(
                <span key={t} style={{background:"rgba(255,255,255,.2)",color:"#fff",fontSize:11,padding:"3px 11px",borderRadius:20,fontWeight:700}}>{t}</span>
              ))}
            </div>
          </div>
        </button>

      </div>
      <p style={{color:"#D0A0B0",fontSize:12,marginTop:24,textAlign:"center"}}>Você pode trocar o perfil a qualquer momento</p>
    </div>
  );
}

// ── ESTILOS ───────────────────────────────────────────────
const S = {
  page:   { background:"#F6F3EF", minHeight:"100vh", fontFamily:"'Nunito',sans-serif", color:"#1C1A18" },
  hdr:    { background:"#1C1A18", color:"#F6F3EF", padding:"0 1.5rem", height:60, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 },
  srch:   { width:180, background:"#2E2C2A", border:"1.5px solid #444", color:"#F6F3EF", padding:"7px 12px", borderRadius:9, fontSize:13, fontFamily:"'Nunito',sans-serif", outline:"none" },
  cbtn:   { background:"none", border:"1.5px solid #444", color:"#F6F3EF", cursor:"pointer", display:"flex", alignItems:"center", gap:8, fontSize:14, padding:"7px 14px", borderRadius:9, fontFamily:"'Nunito',sans-serif", fontWeight:700 },
  badge:  { background:"#C84050", color:"#fff", borderRadius:"50%", width:20, height:20, fontSize:11, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center" },
  pill:   on => ({ background:on?"#1C1A18":"#fff", color:on?"#F6F3EF":"#1C1A18", border:`1.5px solid ${on?"#1C1A18":"#DDD8CE"}`, borderRadius:20, padding:"5px 14px", fontSize:13, cursor:"pointer", fontFamily:"'Nunito',sans-serif", fontWeight:700 }),
  pillR:  on => ({ background:on?"#C84050":"#fff", color:on?"#fff":"#666", border:`1.5px solid ${on?"#C84050":"#DDD8CE"}`, borderRadius:20, padding:"4px 12px", fontSize:12, cursor:"pointer", fontFamily:"'Nunito',sans-serif", fontWeight:700 }),
  card:   { background:"#fff", borderRadius:14, border:"1.5px solid #E8E3D8", overflow:"hidden", display:"flex", flexDirection:"column" },
  ovrl:   { position:"fixed", inset:0, background:"rgba(28,26,24,.55)", zIndex:100, display:"flex", justifyContent:"flex-end" },
  drwr:   { width:"min(440px,100vw)", background:"#F6F3EF", height:"100vh", display:"flex", flexDirection:"column" },
  modal:  { position:"fixed", inset:0, background:"rgba(28,26,24,.6)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" },
  mdBox:  { background:"#F6F3EF", borderRadius:14, width:"min(540px,100%)", maxHeight:"90vh", overflowY:"auto" },
  adBox:  { background:"#F6F3EF", borderRadius:14, width:"min(700px,100%)", maxHeight:"92vh", overflowY:"auto" },
  inp:    err => ({ width:"100%", border:`1.5px solid ${err?"#C84050":"#DDD8CE"}`, borderRadius:9, padding:"9px 12px", fontFamily:"'Nunito',sans-serif", fontSize:14, background:"#fff", color:"#1C1A18", outline:"none" }),
  bDark:  { background:"#1C1A18", color:"#F6F3EF", border:"none", borderRadius:9, padding:"10px 20px", fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" },
  bRed:   { background:"#C84050", color:"#fff", border:"none", borderRadius:9, padding:"10px 20px", fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" },
  bOut:   { background:"transparent", color:"#1C1A18", border:"1.5px solid #DDD8CE", borderRadius:9, padding:"9px 20px", fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" },
  bGrn:   { background:"#25D366", color:"#fff", border:"none", borderRadius:9, padding:"10px 20px", fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" },
  tabB:   on => ({ padding:"8px 18px", border:"none", background:"none", fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:700, cursor:"pointer", color:on?"#C84050":"#888", borderBottom:`2.5px solid ${on?"#C84050":"transparent"}` }),
  thSt:   { padding:"8px 10px", textAlign:"left", fontSize:10, color:"#888", textTransform:"uppercase", letterSpacing:.8, fontWeight:700, borderBottom:"1px solid #EDE8DF" },
  tdSt:   { padding:"8px 10px", fontSize:12, borderBottom:"1px solid #EDE8DF", verticalAlign:"middle" },
  szB:    on => ({ border:`1.5px solid ${on?"#C84050":"#DDD8CE"}`, borderRadius:7, background:on?"#C84050":"#fff", color:on?"#fff":"#555", cursor:"pointer", fontFamily:"'Nunito',sans-serif", fontSize:12, fontWeight:700, padding:"5px 10px" }),
};

// ── PRODUCT CARD ──────────────────────────────────────────
function ProductCard({ product, onAdd, cart, tipo }) {
  const availGroups = getAvailGroups(product);
  const price = tipo === "varejo" ? product.priceV : product.priceA;

  const [selGroup, setSelGroup] = useState(null);
  const [qtdGrades, setQtdGrades] = useState(1); // quantas vezes o palito
  const [flash, setFlash] = useState(false);

  const selectedGroup = availGroups.find(g=>g.label===selGroup);
  const pcsPerGrade = selectedGroup?.sizes.length || 0;
  const totalPcs = pcsPerGrade * qtdGrades;
  const totalValor = price * totalPcs;

  const add = () => {
    if (!selGroup) return;
    const group = availGroups.find(g => g.label===selGroup);
    onAdd(product, group, qtdGrades, price);
    setFlash(true); setTimeout(() => { setFlash(false); setQtdGrades(1); }, 1400);
  };

  const qtyInCart = (groupLabel) => {
    const item = cart.find(i => i.productId===product.id && i.groupLabel===groupLabel);
    return item ? item.qty : 0;
  };

  const gChip = { Feminino:{bg:"#FCE4EC",c:"#A0305A"}, Masculino:{bg:"#E0EEF8",c:"#1A507A"}, Unissex:{bg:"#E8F4E8",c:"#1A6030"} }[product.gender]||{bg:"#E8F4E8",c:"#1A6030"};

  return (
    <div style={S.card}>
      {/* Imagem */}
      <div style={{height:160, background:product.bg, position:"relative", overflow:"hidden"}}>
        {product.imageUrl && <img src={product.imageUrl} alt={product.name} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"} />}
        <div style={{position:"absolute",top:8,left:8,background:"rgba(0,0,0,.55)",color:"#fff",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:5}}>Ref: {product.ref}</div>
      </div>

      <div style={{padding:"11px 13px 13px", flex:1, display:"flex", flexDirection:"column", gap:7}}>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
          <span style={{display:"inline-block",fontSize:11,padding:"2px 8px",borderRadius:20,fontWeight:700,background:gChip.bg,color:gChip.c}}>{product.gender}</span>
          <span style={{display:"inline-block",fontSize:11,padding:"2px 8px",borderRadius:20,fontWeight:700,background:"#FFF0E0",color:"#8A4A0A"}}>{product.category}</span>
        </div>
        <p style={{fontSize:14,fontWeight:700,lineHeight:1.3}}>{product.name}</p>
        <div style={{display:"flex",alignItems:"baseline",gap:8}}>
          <p style={{fontSize:18,fontWeight:900,color:"#C84050"}}>{fmt(price)} <span style={{fontSize:11,color:"#AAA",fontWeight:400}}>/ peça</span></p>
          {tipo==="varejo" && <span style={{fontSize:11,background:"#2E3A59",color:"#fff",padding:"2px 8px",borderRadius:10,fontWeight:700}}>VAREJO</span>}
          {tipo==="atacado" && <span style={{fontSize:11,background:"#C84050",color:"#fff",padding:"2px 8px",borderRadius:10,fontWeight:700}}>ATACADO</span>}
        </div>

        {/* Seleção de Grade */}
        <div>
          <p style={{fontSize:10,color:"#888",fontWeight:700,marginBottom:6,textTransform:"uppercase",letterSpacing:.5}}>Escolha a grade:</p>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {availGroups.map(g => {
              const inCart = qtyInCart(g.label);
              return (
                <button key={g.label} onClick={() => setSelGroup(selGroup===g.label?null:g.label)}
                  style={{...S.szB(selGroup===g.label), display:"flex", flexDirection:"column", alignItems:"center", padding:"6px 10px", lineHeight:1.3}}>
                  <span style={{fontSize:13}}>{g.label}</span>
                  <span style={{fontSize:9,opacity:.8}}>{g.sizes.join("·")}</span>
                  {inCart>0 && <span style={{fontSize:9,color:selGroup===g.label?"#FFE":("#C84050"),fontWeight:800}}>×{inCart} ✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seletor de quantidade + breakdown */}
        {selGroup && (
          <div style={{background:"#F8F5F0",borderRadius:9,padding:"10px 12px"}}>
            {/* Linha de tamanhos */}
            <div style={{display:"flex",gap:4,marginBottom:10,flexWrap:"wrap"}}>
              {selectedGroup?.sizes.map(sz=>(
                <div key={sz} style={{background:"#fff",border:"1.5px solid #DDD8CE",borderRadius:7,padding:"4px 0",minWidth:34,textAlign:"center"}}>
                  <p style={{fontSize:13,fontWeight:800,color:"#1C1A18"}}>{sz}</p>
                  <p style={{fontSize:10,color:"#C84050",fontWeight:700}}>×{qtdGrades}</p>
                </div>
              ))}
            </div>

            {/* Quantidade de grades */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div>
                <p style={{fontSize:10,color:"#888",fontWeight:700,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>Grades (palito):</p>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <button onClick={()=>setQtdGrades(q=>Math.max(1,q-1))} style={{width:32,height:32,border:"1.5px solid #DDD8CE",borderRadius:8,background:"#fff",cursor:"pointer",fontSize:18,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1}}>−</button>
                  <input
                    type="number"
                    min="1"
                    value={qtdGrades}
                    onChange={e=>{const v=parseInt(e.target.value)||1; setQtdGrades(Math.max(1,v));}}
                    style={{width:52,height:32,border:"1.5px solid #C84050",borderRadius:8,textAlign:"center",fontSize:18,fontWeight:900,fontFamily:"'Nunito',sans-serif",color:"#1C1A18",outline:"none",padding:0}}
                  />
                  <button onClick={()=>setQtdGrades(q=>q+1)} style={{width:32,height:32,border:"1.5px solid #DDD8CE",borderRadius:8,background:"#fff",cursor:"pointer",fontSize:18,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1}}>+</button>
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <p style={{fontSize:11,color:"#666",fontWeight:700}}>{qtdGrades} palito{qtdGrades>1?"s":""} × {pcsPerGrade} tam.</p>
                <p style={{fontSize:16,fontWeight:900,color:"#C84050"}}>{totalPcs} peças</p>
                <p style={{fontSize:12,color:"#888"}}>{fmt(totalValor)}</p>
              </div>
            </div>
          </div>
        )}

        <button onClick={add} style={{...S.bDark, width:"100%", marginTop:"auto", background:!selGroup?"#BBB":flash?"#2A7A40":"#1C1A18", cursor:!selGroup?"not-allowed":"pointer"}}>
          {!selGroup ? "Escolha a grade" : flash ? `✓ ${totalPcs} peças adicionadas!` : `+ Adicionar ${qtdGrades} palito${qtdGrades>1?"s":""} ${selGroup} — ${totalPcs} peças`}
        </button>
      </div>
    </div>
  );
}

// ── CART ──────────────────────────────────────────────────
function Cart({ cart, onClose, onQty, onRemove, total, onCheckout, tipo }) {
  const totalPcs = cart.reduce((s,i) => s + i.sizes.length * i.qty, 0);
  return (
    <div style={S.ovrl} onClick={onClose}>
      <div style={S.drwr} onClick={e=>e.stopPropagation()}>
        <div style={{padding:"16px 20px",borderBottom:"1.5px solid #E8E3D8",background:"#fff",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <p style={{fontSize:18,fontWeight:800}}>Carrinho</p>
            <p style={{fontSize:12,color:"#888"}}>{totalPcs} peças · {cart.length} {cart.length===1?"grade":"grades"}</p>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"#888"}}>✕</button>
        </div>

        <div style={{flex:1,overflowY:"auto",padding:"14px 20px"}}>
          {!cart.length
            ? <div style={{textAlign:"center",padding:"3rem 0",color:"#CCC"}}><p style={{fontSize:44}}>🛍️</p><p style={{fontWeight:700,marginTop:8}}>Carrinho vazio</p></div>
            : cart.map((item,i) => {
              const pcs = item.sizes.length * item.qty;
              return (
                <div key={i} style={{background:"#fff",borderRadius:12,border:"1.5px solid #E8E3D8",padding:"12px 14px",marginBottom:10}}>
                  <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>

                    <div style={{flex:1,minWidth:0}}>
                      <p style={{fontSize:10,color:"#999",fontWeight:700}}>Ref: {item.ref}</p>
                      <p style={{fontSize:12,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.name}</p>
                      {/* Grade info */}
                      <div style={{marginTop:6,background:"#F8F5F0",borderRadius:7,padding:"5px 8px"}}>
                        <p style={{fontSize:11,fontWeight:800,color:"#555",marginBottom:3}}>Grade {item.groupLabel} — {item.qty} por tamanho</p>
                        <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                          {item.sizes.map(sz => (
                            <span key={sz} style={{background:"#E8E3D8",color:"#555",fontSize:11,fontWeight:700,padding:"1px 7px",borderRadius:5}}>{sz}×{item.qty}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <p style={{fontSize:14,fontWeight:800,color:"#C84050"}}>{fmt(item.price*pcs)}</p>
                      <p style={{fontSize:10,color:"#AAA"}}>{pcs} peças</p>
                    </div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:10,paddingTop:8,borderTop:"1px solid #F0EBE0"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:12,color:"#666",fontWeight:600}}>Qtd por tamanho:</span>
                      <button onClick={()=>onQty(item.cartKey,-1)} style={{width:26,height:26,border:"1.5px solid #DDD8CE",borderRadius:6,background:"#fff",cursor:"pointer",fontSize:15,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                      <span style={{fontSize:14,fontWeight:800,minWidth:20,textAlign:"center"}}>{item.qty}</span>
                      <button onClick={()=>onQty(item.cartKey,1)} style={{width:26,height:26,border:"1.5px solid #DDD8CE",borderRadius:6,background:"#fff",cursor:"pointer",fontSize:15,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
                    </div>
                    <button onClick={()=>onRemove(item.cartKey)} style={{background:"none",border:"none",color:"#C05050",cursor:"pointer",fontSize:12,fontWeight:600}}>remover</button>
                  </div>
                </div>
              );
            })
          }
        </div>

        {!!cart.length && (
          <div style={{padding:"14px 20px",borderTop:"1.5px solid #E8E3D8",background:"#fff"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontSize:13,color:"#888"}}>{totalPcs} peças no total</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
              <span style={{fontSize:17,fontWeight:700}}>Total</span>
              <span style={{fontSize:22,fontWeight:900,color:"#C84050"}}>{fmt(total)}</span>
            </div>
            {(()=>{
              const min = tipo==="atacado" ? MIN_ATACADO : MIN_VAREJO;
              const ok  = totalPcs >= min;
              return ok ? (
                <button style={{...S.bRed,width:"100%",padding:13}} onClick={onCheckout}>
                  Finalizar Pedido →
                </button>
              ) : (
                <div>
                  <div style={{background:"#FEE2E2",border:"1.5px solid #C84050",borderRadius:9,padding:"10px 14px",marginBottom:10,fontSize:13,color:"#9B1C1C",fontWeight:700,textAlign:"center"}}>
                    🚫 Faltam {min-totalPcs} peças para o mínimo de {min}
                  </div>
                  <button style={{...S.bRed,width:"100%",padding:13,opacity:.35,cursor:"not-allowed"}}>
                    Finalizar Pedido →
                  </button>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}

// ── PDF + WHATSAPP ─────────────────────────────────────────
async function generateAndSendPDF(cart, c, total, tipo) {
  const totalPcs = cart.reduce((s,i) => s + i.sizes.length * i.qty, 0);
  const now = new Date();
  const tipoLabel = tipo === "atacado" ? "🏭 ATACADO" : "🛍️ VAREJO";

  // Mensagem WhatsApp formatada (funciona sempre)
  const linhas = cart.map(item => {
    const pcs = item.sizes.length * item.qty;
    const szList = item.sizes.join("·");
    return `• *${item.ref}* - ${item.name}\n  Grade ${item.groupLabel} (${szList}) — ${pcs} pç — ${fmt(item.price * pcs)}`;
  }).join("\n");

  const waMsg =
`*PEDIDO VICKJU CONFECÇÕES*
${tipoLabel}
📅 ${now.toLocaleDateString("pt-BR")} ${now.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}

*CLIENTE*
Nome: ${c.name}
CNPJ/CPF: ${c.cnpj}
Tel: ${c.phone}
Email: ${c.email}

*ENTREGA*
Endereço: ${c.address}
Cidade: ${c.city}
CEP: ${c.zip}${c.obs ? "\nObs: "+c.obs : ""}

*PRODUTOS*
${linhas}

*TOTAL: ${fmt(total)}*
*PEÇAS: ${totalPcs}*`;

  // Tenta gerar PDF se jsPDF estiver disponível
  if (window.jspdf && window.jspdf.jsPDF) {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation:"portrait", unit:"mm", format:"a4" });
      const W = doc.internal.pageSize.getWidth();

      doc.setFillColor(28,26,24); doc.rect(0,0,W,28,"F");
      doc.setTextColor(255,184,112); doc.setFontSize(20); doc.setFont("helvetica","bold");
      doc.text("VICKJU",14,12);
      doc.setTextColor(200,200,200); doc.setFontSize(8); doc.setFont("helvetica","normal");
      doc.text("INDÚSTRIA DE CONFECÇÕES EIRELI",14,18);
      doc.setTextColor(255,255,255); doc.setFontSize(11); doc.setFont("helvetica","bold");
      doc.text(`PEDIDO — ${tipoLabel}`,W-14,12,{align:"right"});
      doc.setFontSize(8); doc.setFont("helvetica","normal");
      doc.text(`${now.toLocaleDateString("pt-BR")} ${now.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}`,W-14,18,{align:"right"});

      let y = 36;
      doc.setFillColor(248,245,240); doc.roundedRect(10,y,W-20,36,3,3,"F");
      doc.setTextColor(130,100,80); doc.setFontSize(7); doc.setFont("helvetica","bold");
      doc.text("DADOS DO CLIENTE",14,y+5);
      doc.setTextColor(28,26,24); doc.setFontSize(9);
      const lh=5.5;
      [[`Nome: ${c.name}`,`CNPJ/CPF: ${c.cnpj}`],[`Tel: ${c.phone}`,`Email: ${c.email}`],[`End: ${c.address}`,`Cidade: ${c.city} | CEP: ${c.zip}`]].forEach(([l,r],i)=>{
        doc.setFont("helvetica","normal"); doc.text(l,14,y+12+lh*i); doc.text(r,W/2,y+12+lh*i);
      });
      y += 44;

      const usedSizes = ALL_SIZES.filter(sz => cart.some(i => i.sizes.includes(sz)));
      doc.autoTable({
        startY:y,
        columns:[{header:"Ref",dataKey:"ref"},{header:"Produto",dataKey:"name"},{header:"Grade",dataKey:"grade"},...usedSizes.map(sz=>({header:sz,dataKey:"sz_"+sz})),{header:"Qtde",dataKey:"qty"},{header:"Total",dataKey:"total"}],
        body:cart.map(item=>{
          const pcs=item.sizes.length*item.qty;
          const r={ref:item.ref,name:item.name.slice(0,28),grade:item.groupLabel,qty:String(pcs),total:fmt(item.price*pcs)};
          usedSizes.forEach(sz=>{r["sz_"+sz]=item.sizes.includes(sz)?"1":""});
          return r;
        }),
        styles:{fontSize:8,cellPadding:2.5},
        headStyles:{fillColor:[28,26,24],textColor:[255,255,255],fontStyle:"bold",fontSize:7.5,halign:"center"},
        columnStyles:{ref:{cellWidth:14,halign:"center"},name:{cellWidth:"auto"},grade:{cellWidth:16,halign:"center"},qty:{cellWidth:12,halign:"center",fontStyle:"bold"},total:{cellWidth:22,halign:"right",fontStyle:"bold",textColor:[200,64,80]},...Object.fromEntries(usedSizes.map(sz=>["sz_"+sz,{cellWidth:10,halign:"center"}]))},
        margin:{left:10,right:10},
      });

      y = doc.lastAutoTable.finalY + 6;
      doc.setFillColor(28,26,24); doc.roundedRect(W-80,y,70,18,3,3,"F");
      doc.setTextColor(255,184,112); doc.setFontSize(11); doc.setFont("helvetica","bold");
      doc.text(`TOTAL: ${fmt(total)}`,W-14,y+12,{align:"right"});

      const fileName = `Pedido_Vickju_${c.name.replace(/\s+/g,"_")}.pdf`;
      const pdfBlob = doc.output("blob");
      const pdfFile = new File([pdfBlob],fileName,{type:"application/pdf"});

      if (navigator.canShare && navigator.canShare({files:[pdfFile]})) {
        await navigator.share({files:[pdfFile],title:`Pedido Vickju`,text:waMsg});
        return;
      }
      const url=URL.createObjectURL(pdfBlob);
      const a=document.createElement("a"); a.href=url; a.download=fileName; a.click();
      URL.revokeObjectURL(url);
      setTimeout(()=>window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`),800);
      return;
    } catch(e) {
      console.warn("PDF falhou, enviando por texto:", e);
    }
  }

  // Fallback: só WhatsApp texto (sem PDF)
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`);
}


// ── CAMPO DE FORMULÁRIO (fora do Checkout para não perder foco) ──
function Field({ label, k, ph, half, type="text", value, onChange, onBlur, error }) {
  return (
    <div style={{flex:half?"0 0 calc(50% - 6px)":"1 1 100%"}}>
      <label style={{fontSize:12,color:"#666",display:"block",marginBottom:4,fontWeight:700}}>{label}</label>
      <input
        style={S.inp(!!error)}
        type={type}
        placeholder={ph}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      />
      {error && <span style={{fontSize:11,color:"#C05050",marginTop:2,display:"block"}}>{error}</span>}
    </div>
  );
}

// ── RESUMO DO PEDIDO ──────────────────────────────────────
function OrderSummary({ cart, total, tipo, onClose, onContinue }) {
  const totalPcs  = cart.reduce((s,i) => s + i.sizes.length * i.qty, 0);
  const minPcs    = tipo === "atacado" ? MIN_ATACADO : MIN_VAREJO;
  const bloqueado = totalPcs < minPcs;
  const [msgBloq, setMsgBloq] = useState("");
  const totalItens = cart.length;

  return (
    <div style={S.modal} onClick={onClose}>
      <div style={{...S.mdBox, width:"min(600px,100%)"}} onClick={e=>e.stopPropagation()}>

        {/* Header */}
        <div style={{background:"#1C1A18",borderRadius:"14px 14px 0 0",padding:"16px 22px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <p style={{color:"#FFB870",fontWeight:800,fontSize:17}}>📋 Resumo do Pedido</p>
            <div style={{display:"flex",gap:8,alignItems:"center",marginTop:2}}>
            <span style={{background:tipo==="atacado"?"#C84050":"#2E3A59",color:"#fff",fontSize:11,padding:"2px 8px",borderRadius:8,fontWeight:700}}>{tipo==="atacado"?"🏭 Atacado":"🛍️ Varejo"}</span>
            <span style={{color:"#888",fontSize:12}}>{totalItens} {totalItens===1?"grade":"grades"} · {totalPcs} peças</span>
          </div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"#888"}}>✕</button>
        </div>

        <div style={{padding:"20px 22px"}}>

          {/* Lista de grades */}
          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
            {cart.map((item,i) => {
              const pcs = item.sizes.length * item.qty;
              return (
                <div key={i} style={{background:"#fff",borderRadius:9,border:"1.5px solid #E8E3D8",padding:"8px 12px",display:"flex",gap:10,alignItems:"center"}}>

                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"baseline",gap:6}}>
                      <span style={{fontSize:10,color:"#999",fontWeight:700}}>Ref: {item.ref}</span>
                      <span style={{fontSize:12,fontWeight:800,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.name}</span>
                    </div>
                    <div style={{display:"flex",gap:4,marginTop:3,alignItems:"center",flexWrap:"wrap"}}>
                      <span style={{fontSize:10,color:"#888"}}>Grade <b style={{color:"#555"}}>{item.groupLabel}</b> ·</span>
                      {item.sizes.map(sz=>(
                        <span key={sz} style={{background:"#F0EDE4",color:"#555",fontSize:10,fontWeight:800,padding:"1px 5px",borderRadius:4}}>{sz}×{item.qty}</span>
                      ))}
                      <span style={{fontSize:10,color:"#AAA",marginLeft:2}}>· {fmt(item.price)}/pç</span>
                    </div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <p style={{fontSize:14,fontWeight:900,color:"#C84050"}}>{fmt(item.price*pcs)}</p>
                    <p style={{fontSize:10,color:"#AAA"}}>{pcs} pç</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Totais */}
          <div style={{background:"#1C1A18",borderRadius:12,padding:"16px 20px",marginBottom:20}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,paddingBottom:10,borderBottom:"1px solid #333"}}>
              <span style={{color:"#AAA",fontSize:13}}>Total de peças</span>
              <span style={{color:"#fff",fontWeight:800,fontSize:16}}>{totalPcs} peças</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{color:"#FFB870",fontSize:16,fontWeight:700}}>TOTAL DO PEDIDO</span>
              <span style={{color:"#FFB870",fontSize:24,fontWeight:900}}>{total.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</span>
            </div>
          </div>

          {/* Aviso mínimo atacado */}
          {(() => {
            const min = tipo==="atacado" ? MIN_ATACADO : MIN_VAREJO;
            const faltam = min - totalPcs;
            return faltam > 0 ? (
              <div style={{background:"#FFF3CD",border:"1.5px solid #FFB830",borderRadius:9,padding:"10px 14px",marginBottom:12,fontSize:13,color:"#856404",fontWeight:700}}>
                ⚠️ Mínimo: {min} peças. Você tem {totalPcs} — faltam <b>{faltam} peças</b>.
              </div>
            ) : (
              <div style={{background:"#E8F8E8",border:"1.5px solid #4CAF50",borderRadius:9,padding:"10px 14px",marginBottom:12,fontSize:13,color:"#2A6030",fontWeight:700}}>
                ✅ Mínimo atingido! {totalPcs} peças no pedido.
              </div>
            );
          })()}
          {/* Mensagem de bloqueio */}
          {msgBloq && (
            <div style={{background:"#FEE2E2",border:"1.5px solid #C84050",borderRadius:9,padding:"10px 14px",marginBottom:12,fontSize:13,color:"#9B1C1C",fontWeight:700,textAlign:"center"}}>
              🚫 {msgBloq}
            </div>
          )}
          {/* Botões */}
          <div style={{display:"flex",gap:10}}>
            <button style={S.bOut} onClick={onClose}>← Editar carrinho</button>
            <button style={{...S.bRed,flex:1,padding:14,fontSize:15,opacity:(tipo==="atacado"&&totalPcs<MIN_ATACADO)?.4:1}} onClick={()=>{if(tipo==="atacado"&&totalPcs<MIN_ATACADO)return; onContinue();}}>
              Preencher dados e enviar →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── CHECKOUT ──────────────────────────────────────────────
function Checkout({ cart, total, tipo, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [c, setC] = useState({ name:"", cnpj:"", phone:"", email:"", address:"", city:"", zip:"", obs:"" });
  const [err, setErr] = useState({});
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState("");
  const set=(k,v)=>setC(p=>({...p,[k]:v}));
  const clr=k=>setErr(p=>({...p,[k]:undefined}));

  const v1=()=>{ const e={}; if(!c.name.trim())e.name="Obrigatório"; if(!c.cnpj.trim())e.cnpj="Obrigatório"; if(c.phone.replace(/\D/g,"").length<10)e.phone="Inválido"; if(!c.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))e.email="Inválido"; setErr(e); return !Object.keys(e).length; };
  const v2=()=>{ const e={}; if(!c.address.trim())e.address="Obrigatório"; if(!c.city.trim())e.city="Obrigatório"; if(c.zip.replace(/\D/g,"").length!==8)e.zip="CEP inválido"; setErr(e); return !Object.keys(e).length; };

  const [pedidoMsg, setPedidoMsg] = useState("");
  const [copiado, setCopiado] = useState(false);

  const buildMsg = () => {
    const totalPcs = cart.reduce((s,i) => s + i.sizes.length * i.qty, 0);
    const now = new Date();
    const tipoLabel = tipo === "atacado" ? "🏭 ATACADO" : "🛍️ VAREJO";
    const linhas = cart.map(item => {
      const pcs = item.sizes.length * item.qty;
      return `• *${item.ref}* - ${item.name}\n  Grade ${item.groupLabel} (${item.sizes.join("·")}) — ${pcs} pç — ${fmt(item.price*pcs)}`;
    }).join("\n");
    return `*PEDIDO VICKJU CONFECÇÕES*\n${tipoLabel}\n📅 ${now.toLocaleDateString("pt-BR")} ${now.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}\n\n*CLIENTE*\nNome: ${c.name}\nCNPJ/CPF: ${c.cnpj}\nTel: ${c.phone}\nEmail: ${c.email}\n\n*ENTREGA*\nEndereço: ${c.address}\nCidade: ${c.city}\nCEP: ${c.zip}${c.obs?"\nObs: "+c.obs:""}\n\n*PRODUTOS*\n${linhas}\n\n*TOTAL: ${fmt(total)}*\n*PEÇAS: ${totalPcs}*`;
  };

  const send = () => {
    const msg = buildMsg();
    setPedidoMsg(msg);
  };

  const copiar = () => {
    navigator.clipboard.writeText(pedidoMsg).then(()=>{setCopiado(true); setTimeout(()=>setCopiado(false),2000);}).catch(()=>{});
  };

  // campos definidos fora do componente (Field) para não perder foco

  const totalPcs = cart.reduce((s,i) => s + i.sizes.length * i.qty, 0);

  return (
    <div style={S.modal} onClick={onClose}>
      <div style={S.mdBox} onClick={e=>e.stopPropagation()}>
        <div style={{padding:"16px 22px",borderBottom:"1.5px solid #E8E3D8",display:"flex",justifyContent:"space-between",alignItems:"center",background:"#fff",borderRadius:"14px 14px 0 0"}}>
          <p style={{fontSize:18,fontWeight:800}}>Finalizar Pedido</p>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"#888"}}>✕</button>
        </div>
        <div style={{padding:"18px 22px"}}>
          <div style={{display:"flex",alignItems:"center",marginBottom:20}}>
            {["Dados & Entrega","Conferir"].map((lbl,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",flex:i<1?1:"auto"}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:step>i?"#C84050":step===i+1?"#1C1A18":"#DDD",color:"#fff",fontSize:12,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{step>i?"✓":i+1}</div>
                <span style={{fontSize:12,fontWeight:700,color:step===i+1?"#1C1A18":"#BBB",margin:"0 6px"}}>{lbl}</span>
                {i<1&&<div style={{flex:1,height:2,background:step>i+1?"#C84050":"#DDD",borderRadius:1}}/>}
              </div>
            ))}
          </div>

          {step===1&&<div style={{display:"flex",flexWrap:"wrap",gap:12}}>
            <p style={{flex:"1 1 100%",fontSize:12,color:"#888",fontWeight:700,textTransform:"uppercase",letterSpacing:.5}}>Dados do Cliente</p>
            <Field label="Razão Social ou Nome Completo *" k="name" ph="" value={c.name} onChange={e=>set("name",e.target.value)} onBlur={()=>clr("name")} error={err.name}/>
            <Field label="CNPJ ou CPF *" k="cnpj" ph="00.000.000/0000-00" value={c.cnpj} onChange={e=>set("cnpj",e.target.value)} onBlur={()=>clr("cnpj")} error={err.cnpj}/>
            <Field label="Telefone *" k="phone" ph="(47) 99999-9999" half value={c.phone} onChange={e=>set("phone",e.target.value)} onBlur={()=>clr("phone")} error={err.phone}/>
            <Field label="E-mail *" k="email" ph="email@exemplo.com" half type="email" value={c.email} onChange={e=>set("email",e.target.value)} onBlur={()=>clr("email")} error={err.email}/>
            <p style={{flex:"1 1 100%",fontSize:12,color:"#888",fontWeight:700,textTransform:"uppercase",letterSpacing:.5,marginTop:4}}>Endereço de Entrega</p>
            <Field label="Endereço e número *" k="address" ph="" value={c.address} onChange={e=>set("address",e.target.value)} onBlur={()=>clr("address")} error={err.address}/>
            <Field label="Bairro / Cidade *" k="city" ph="" value={c.city} onChange={e=>set("city",e.target.value)} onBlur={()=>clr("city")} error={err.city}/>
            <Field label="CEP *" k="zip" ph="00000-000" half value={c.zip} onChange={e=>set("zip",e.target.value)} onBlur={()=>clr("zip")} error={err.zip}/>
            <Field label="Observações" k="obs" ph="Observações..." half value={c.obs} onChange={e=>set("obs",e.target.value)} onBlur={()=>clr("obs")} error={err.obs}/>
            <div style={{width:"100%",display:"flex",gap:10,justifyContent:"flex-end",marginTop:4}}>
              <button style={S.bOut} onClick={onClose}>Cancelar</button>
              <button style={S.bDark} onClick={()=>{if(v1()&&v2())setStep(2)}}>Continuar →</button>
            </div>
          </div>}

          {step===2&&<div>
            <div style={{background:"#FFF8F0",borderRadius:10,padding:12,marginBottom:12,fontSize:13,border:"1.5px solid #FFD8A8",lineHeight:1.8}}>
              <p style={{fontSize:11,color:"#888",fontWeight:700,textTransform:"uppercase",letterSpacing:.8,marginBottom:6}}>Dados do cliente</p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2px 16px"}}>
                <span><b>Nome:</b> {c.name}</span><span><b>CNPJ/CPF:</b> {c.cnpj}</span>
                <span><b>Telefone:</b> {c.phone}</span><span><b>E-mail:</b> {c.email}</span>
                <span><b>Endereço:</b> {c.address}</span><span><b>Cidade:</b> {c.city}</span>
                <span><b>CEP:</b> {c.zip}</span>
              </div>
            </div>
            <div style={{background:"#fff",borderRadius:10,border:"1.5px solid #E8E3D8",padding:12,marginBottom:12}}>
              <p style={{fontSize:11,color:"#888",fontWeight:700,textTransform:"uppercase",letterSpacing:.8,marginBottom:8}}>Grades do pedido</p>
              {cart.map((item,i)=>{
                const pcs = item.sizes.length * item.qty;
                return (
                  <div key={i} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8,paddingBottom:8,borderBottom:"1px solid #F0EBE0"}}>
                    <div style={{width:32,height:32,borderRadius:6,background:item.bg,overflow:"hidden",flexShrink:0}}>
                      {item.imageUrl&&<img src={item.imageUrl} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>}
                    </div>
                    <div style={{flex:1}}>
                      <p style={{fontSize:10,color:"#999",fontWeight:700}}>Ref: {item.ref}</p>
                      <p style={{fontSize:12,fontWeight:700}}>{item.name}</p>
                      <p style={{fontSize:11,color:"#888"}}>Grade {item.groupLabel} — {item.qty} por tamanho — {pcs} peças</p>
                      <div style={{display:"flex",gap:3,marginTop:3}}>
                        {item.sizes.map(sz=><span key={sz} style={{fontSize:10,background:"#F0EDE4",color:"#555",padding:"1px 6px",borderRadius:4,fontWeight:700}}>{sz}×{item.qty}</span>)}
                      </div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <p style={{fontWeight:800,color:"#C84050",fontSize:14}}>{fmt(item.price*pcs)}</p>
                    </div>
                  </div>
                );
              })}
              <div style={{display:"flex",justifyContent:"space-between",paddingTop:6}}>
                <span style={{fontWeight:700,fontSize:13}}>{totalPcs} peças no total</span>
                <span style={{fontWeight:900,fontSize:18,color:"#C84050"}}>{fmt(total)}</span>
              </div>
            </div>
            <div style={{background:"#E8F8E8",border:"1.5px solid #4CAF50",borderRadius:9,padding:"10px 14px",marginBottom:12,fontSize:13,color:"#1A6030",lineHeight:1.6}}>
              📱 <b>Celular:</b> abre direto para enviar pelo WhatsApp.<br/>
              💻 <b>Computador:</b> baixa o PDF e abre o WhatsApp.
            </div>
            {!pedidoMsg ? (
              <div style={{display:"flex",gap:10}}>
                <button style={S.bOut} onClick={()=>setStep(2)}>← Voltar</button>
                <button style={{...S.bGrn,flex:1,padding:13}} onClick={send}>
                  📲 Enviar pedido para o Comercial
                </button>
              </div>
            ) : (
              <div>
                <p style={{fontSize:12,fontWeight:700,color:"#555",marginBottom:8}}>✅ Pedido gerado! Copie e envie no WhatsApp:</p>
                <textarea readOnly value={pedidoMsg} style={{width:"100%",height:200,border:"1.5px solid #DDD8CE",borderRadius:9,padding:"10px 12px",fontFamily:"monospace",fontSize:11,color:"#333",background:"#F8F8F8",resize:"vertical",outline:"none"}}/>
                <div style={{display:"flex",gap:10,marginTop:10}}>
                  <button style={{...S.bDark,flex:1}} onClick={copiar}>
                    {copiado?"✅ Copiado!":"📋 Copiar mensagem"}
                  </button>
                  <a href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pedidoMsg)}`} target="_blank" rel="noreferrer"
                    style={{...S.bGrn,flex:1,padding:"10px 20px",textDecoration:"none",textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                    📲 Abrir WhatsApp
                  </a>
                </div>
                <button style={{...S.bOut,width:"100%",marginTop:8,fontSize:12}} onClick={()=>{onSuccess(c.name);}}>
                  ✓ Finalizar pedido
                </button>
              </div>
            )}
          </div>}
        </div>
      </div>
    </div>
  );
}

// ── ADMIN ─────────────────────────────────────────────────
const EMPTY_FORM = {ref:"",name:"",priceA:"",priceV:"",category:"",gender:"Feminino",sizes:[],imageUrl:"",bg:"#4A7A9B",active:true,colecao:""};
const BGOPTS = ["#2E3A59","#3A5940","#C47C8C","#2E5975","#8C5975","#E08080","#4A4A4A","#6A8A5A","#A05070","#5E7A9C","#8A5040","#7B5EA7"];

function compressImage(file) {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const MAX = 800;
        let w = img.width, h = img.height;
        if (w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        res(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = rej;
      img.src = ev.target.result;
    };
    reader.onerror = rej;
    reader.readAsDataURL(file);
  });
}

function Admin({ products, setProducts, onClose }) {
  const [tab,setTab]=useState("lista");
  const [form,setForm]=useState(EMPTY_FORM);
  const [editId,setEditId]=useState(null);
  const [saved,setSaved]=useState(false);
  const [saving,setSaving]=useState(false);
  const [formErr,setFormErr]=useState("");
  const [confirmId,setConfirmId]=useState(null);
  const [uploading,setUploading]=useState(false);
  const sf=(k,v)=>setForm(p=>({...p,[k]:v}));
  const toggleSz=sz=>sf("sizes",form.sizes.includes(sz)?form.sizes.filter(x=>x!==sz):[...form.sizes,sz]);
  const cats=[...new Set(products.map(p=>p.category))].filter(Boolean);

  const handleImg = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setUploading(true); setFormErr("");
    try {
      const b64 = await compressImage(file);
      sf("imageUrl", b64);
    } catch (err) {
      setFormErr("Erro ao processar imagem. Tente outro arquivo.");
    }
    setUploading(false);
  };

  const save=async()=>{
    if(!form.ref||!form.name||!form.priceA||!form.priceV||!form.category||!form.sizes.length){setFormErr("Preencha: Referência, Nome, Preço Atacado, Preço Varejo, Categoria e ao menos um Tamanho.");return;}
    setSaving(true); setFormErr("");
    const priceA=parseFloat(String(form.priceA).replace(",",".")); const priceV=parseFloat(String(form.priceV).replace(",","."));
    const data={...form,priceA,priceV};
    const updated = editId!==null ? products.map(p=>p.id===editId?{...data,id:editId}:p) : [...products,{...data,id:products.length?Math.max(...products.map(p=>p.id))+1:1}];
    setProducts(updated); await storageSave(updated);
    setForm(EMPTY_FORM); setEditId(null); setSaving(false);
    setSaved(true); setTimeout(()=>setSaved(false),2500); setTab("lista");
  };

  const doDelete=async()=>{ const u=products.filter(p=>p.id!==confirmId); setProducts(u); await storageSave(u); setConfirmId(null); };
  const doToggle=async(id,active)=>{ const u=products.map(p=>p.id===id?{...p,active}:p); setProducts(u); await storageSave(u); };

  return (
    <div style={S.modal} onClick={onClose}>
      <div style={S.adBox} onClick={e=>e.stopPropagation()}>
        <div style={{padding:"14px 20px",background:"#1C1A18",borderRadius:"14px 14px 0 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <p style={{color:"#FFB870",fontWeight:800,fontSize:16}}>⚙️ Painel Admin — Vickju Confecções</p>
            <p style={{color:"#888",fontSize:12}}>{products.length} produto(s) cadastrado(s)</p>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"#888"}}>✕</button>
        </div>
        <div style={{background:"#fff",borderBottom:"1.5px solid #E8E3D8",display:"flex",padding:"0 20px"}}>
          <button style={S.tabB(tab==="lista")} onClick={()=>setTab("lista")}>📋 Produtos</button>
          <button style={S.tabB(tab==="form")} onClick={()=>{setForm(EMPTY_FORM);setEditId(null);setFormErr("");setTab("form")}}>➕ {editId!==null?"Editar":"Novo Produto"}</button>
        </div>
        <div style={{padding:"16px 20px",overflowY:"auto",maxHeight:"calc(92vh - 110px)"}}>
          {saved&&<div style={{background:"#E8F8E8",border:"1.5px solid #4CAF50",borderRadius:9,padding:"10px 14px",marginBottom:14,fontSize:13,fontWeight:700,color:"#2A6030"}}>✅ Produto salvo!</div>}
          {tab==="lista"&&(
            !products.length
              ?<div style={{textAlign:"center",padding:"2rem",color:"#BBB"}}><p style={{fontWeight:700}}>Nenhum produto ainda.</p></div>
              :<div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead><tr>{["Ref","Produto","Categoria","Preço","Tamanhos","Status","Ações"].map(h=><th key={h} style={S.thSt}>{h}</th>)}</tr></thead>
                  <tbody>
                    {products.map(p=>(
                      <tr key={p.id}>
                        <td style={S.tdSt}><span style={{fontWeight:700,color:"#888"}}>{p.ref}</span></td>
                        <td style={S.tdSt}><div style={{display:"flex",alignItems:"center",gap:8}}>
                          <div style={{width:32,height:32,borderRadius:6,background:p.bg,overflow:"hidden",flexShrink:0}}>
                            {p.imageUrl&&<img src={p.imageUrl} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>}
                          </div>
                          <span style={{fontWeight:700,fontSize:12}}>{p.name}</span>
                        </div></td>
                        <td style={S.tdSt}><span style={{fontSize:12,color:"#666"}}>{p.category}</span></td>
                        <td style={S.tdSt}><span style={{fontWeight:800,color:"#C84050"}}>{fmt(p.price)}</span></td>
                        <td style={S.tdSt}><span style={{fontSize:11,color:"#888"}}>{p.sizes.join(", ")}</span></td>
                        <td style={S.tdSt}><button onClick={()=>doToggle(p.id,!p.active)} style={{background:p.active?"#E8F8E8":"#F8E8E8",color:p.active?"#2A6030":"#A03030",border:`1.5px solid ${p.active?"#4CAF50":"#C05050"}`,borderRadius:7,padding:"3px 9px",fontSize:11,fontWeight:700,cursor:"pointer"}}>{p.active?"Ativo":"Inativo"}</button></td>
                        <td style={S.tdSt}><div style={{display:"flex",gap:5,alignItems:"center"}}>
                          <button style={{...S.bOut,padding:"4px 10px",fontSize:12}} onClick={()=>{setForm({...p});setEditId(p.id);setFormErr("");setTab("form")}}>✏️</button>
                          {confirmId===p.id
                            ?<div style={{display:"flex",gap:4,alignItems:"center"}}>
                               <span style={{fontSize:11,color:"#C05050",fontWeight:700}}>Excluir?</span>
                               <button style={{...S.bRed,padding:"3px 9px",fontSize:11}} onClick={doDelete}>Sim</button>
                               <button style={{...S.bOut,padding:"3px 9px",fontSize:11}} onClick={()=>setConfirmId(null)}>Não</button>
                             </div>
                            :<button style={{...S.bOut,padding:"4px 10px",fontSize:12,color:"#C05050"}} onClick={()=>setConfirmId(p.id)}>🗑️</button>
                          }
                        </div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
          )}
          {tab==="form"&&(
            <div style={{display:"flex",flexWrap:"wrap",gap:14}}>
              <div style={{flex:"0 0 calc(30% - 7px)"}}><label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Referência *</label><input style={S.inp(false)} placeholder="ex: 1610" value={form.ref} onChange={e=>sf("ref",e.target.value)}/></div>
              <div style={{flex:"0 0 calc(70% - 7px)"}}><label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Nome do produto *</label><input style={S.inp(false)} placeholder="ex: Conj. Fem. Inf. Moletom Básico" value={form.name} onChange={e=>sf("name",e.target.value)}/></div>
              <div style={{flex:"0 0 calc(25% - 10px)"}}><label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Preço Atacado *</label><input style={S.inp(false)} placeholder="25,90" value={form.priceA} onChange={e=>sf("priceA",e.target.value)}/></div>
              <div style={{flex:"0 0 calc(25% - 10px)"}}><label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Preço Varejo *</label><input style={S.inp(false)} placeholder="45,90" value={form.priceV} onChange={e=>sf("priceV",e.target.value)}/></div>
              <div style={{flex:"0 0 calc(34% - 10px)"}}><label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Categoria *</label><input style={S.inp(false)} placeholder="Conjuntos, Pijamas..." value={form.category} onChange={e=>sf("category",e.target.value)} list="cats-dl"/><datalist id="cats-dl">{cats.map(c=><option key={c} value={c}/>)}</datalist></div>
              <div style={{flex:"0 0 calc(34% - 10px)"}}><label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Coleção</label><input style={S.inp(false)} placeholder="ex: Inverno 2025" value={form.colecao||""} onChange={e=>sf("colecao",e.target.value)} list="cols-dl"/><datalist id="cols-dl">{[...new Set(products.map(p=>p.colecao).filter(Boolean))].map(c=><option key={c} value={c}/>)}</datalist></div>
              <div style={{flex:"0 0 calc(33% - 10px)"}}><label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Gênero</label><select style={S.inp(false)} value={form.gender} onChange={e=>sf("gender",e.target.value)}>{["Feminino","Masculino","Unissex"].map(g=><option key={g}>{g}</option>)}</select></div>
              <div style={{flex:"1 1 100%"}}>
                <label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:8}}>Tamanhos disponíveis *</label>
                {SIZE_GROUPS.map(g=>(
                  <div key={g.label} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                    <span style={{fontSize:11,color:"#BBB",fontWeight:700,minWidth:52}}>{g.label}</span>
                    {g.sizes.map(sz=><button key={sz} style={{...S.szB(form.sizes.includes(sz)),marginRight:0}} onClick={()=>toggleSz(sz)}>{sz}</button>)}
                  </div>
                ))}
              </div>
              <div style={{flex:"1 1 100%"}}>
                <label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:8}}>Foto do produto</label>
                <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
                  <label style={{display:"inline-flex",alignItems:"center",gap:8,background:"#1C1A18",color:"#fff",borderRadius:9,padding:"9px 16px",fontSize:13,fontWeight:700,cursor:uploading?"not-allowed":"pointer",opacity:uploading?.6:1}}>
                    {uploading?"⏳ Processando...":"📷 Escolher foto"}
                    <input type="file" accept="image/*" style={{display:"none"}} disabled={uploading} onChange={handleImg}/>
                  </label>
                  {form.imageUrl&&(
                    <div style={{position:"relative",display:"inline-block"}}>
                      <img src={form.imageUrl} alt="preview" style={{width:80,height:80,objectFit:"cover",borderRadius:8,border:"1.5px solid #DDD",display:"block"}}/>
                      <button onClick={()=>sf("imageUrl","")} style={{position:"absolute",top:-6,right:-6,width:20,height:20,borderRadius:"50%",background:"#C84050",color:"#fff",border:"none",cursor:"pointer",fontSize:11,fontWeight:800,lineHeight:"20px",textAlign:"center"}}>✕</button>
                    </div>
                  )}
                </div>
              </div>
              <div style={{flex:"1 1 100%"}}>
                <label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:6}}>Cor de fundo</label>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {BGOPTS.map(c=><div key={c} onClick={()=>sf("bg",c)} style={{width:30,height:30,background:c,borderRadius:6,cursor:"pointer",border:form.bg===c?"3px solid #1C1A18":"2px solid transparent"}}/>)}
                  <input type="color" value={form.bg} onChange={e=>sf("bg",e.target.value)} style={{width:30,height:30,padding:2,border:"1.5px solid #DDD",borderRadius:6,cursor:"pointer"}}/>
                </div>
              </div>
              <div style={{flex:"1 1 100%",display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:13,fontWeight:700}}>Visível na loja:</span>
                <button onClick={()=>sf("active",!form.active)} style={{background:form.active?"#E8F8E8":"#F8E8E8",color:form.active?"#2A6030":"#A03030",border:`1.5px solid ${form.active?"#4CAF50":"#C05050"}`,borderRadius:8,padding:"5px 14px",fontWeight:700,fontSize:13,cursor:"pointer"}}>{form.active?"✅ Sim (ativo)":"❌ Não (inativo)"}</button>
              </div>
              {formErr&&<div style={{flex:"1 1 100%",background:"#FEE",border:"1.5px solid #C84050",borderRadius:8,padding:"9px 14px",fontSize:13,color:"#C84050",fontWeight:700}}>⚠️ {formErr}</div>}
              <div style={{flex:"1 1 100%",display:"flex",gap:10,justifyContent:"flex-end",borderTop:"1.5px solid #E8E3D8",paddingTop:14}}>
                <button style={S.bOut} onClick={()=>{setForm(EMPTY_FORM);setEditId(null);setTab("lista");}}>Cancelar</button>
                <button style={{...S.bRed,opacity:saving?.6:1}} onClick={save} disabled={saving}>{saving?"⏳ Salvando...":editId!==null?"💾 Salvar":"➕ Cadastrar"}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────
export default function App() {
  const [tipo, setTipo]         = useState(null); // null | 'atacado' | 'varejo'
  const [products, setProducts] = useState(DEFAULT);
  const [cart, setCart]         = useState([]);
  const [showCart, setShowCart]       = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showCO, setShowCO]           = useState(false);
  const [success, setSuccess]   = useState(null);
  const [cat, setCat]           = useState("Todos");
  const [colecao, setColecao]   = useState("Todas");
  const [gender, setGender]     = useState("Todos");
  const [search, setSearch]     = useState("");
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminInput, setAdminInput] = useState("");
  const [adminErr, setAdminErr] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    storageLoad().then(saved => { if(saved&&saved.length) setProducts(saved); }).catch(()=>{});
    const s1 = document.createElement("script");
    s1.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    s1.onload = () => {
      const s2 = document.createElement("script");
      s2.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.31/jspdf.plugin.autotable.min.js";
      document.head.appendChild(s2);
    };
    document.head.appendChild(s1);
  }, []);

  // Cart: cada item é { cartKey, productId, ref, name, price, bg, imageUrl, groupLabel, sizes[], qty }
  const addToCart = (product, group, qty, price) => {
    const cartKey = `${product.id}_${group.label}`;
    setCart(prev => {
      const ex = prev.find(i => i.cartKey===cartKey);
      if (ex) return prev.map(i => i.cartKey===cartKey ? {...i, qty:i.qty+qty} : i);
      return [...prev, { cartKey, productId:product.id, ref:product.ref, name:product.name, price:price||product.priceA, bg:product.bg, imageUrl:product.imageUrl||"", groupLabel:group.label, sizes:group.sizes, qty }];
    });
  };
  const updateQty = (cartKey, delta) => setCart(prev => prev.map(i=>i.cartKey===cartKey?{...i,qty:Math.max(1,i.qty+delta)}:i));
  const removeItem = (cartKey) => setCart(prev => prev.filter(i => i.cartKey!==cartKey));

  const total = cart.reduce((s,i) => s + i.price * i.sizes.length * i.qty, 0);
  const cartCount = cart.reduce((s,i) => s + i.sizes.length * i.qty, 0);
  const active = products.filter(p=>p.active);
  const cats = ["Todos",...new Set(active.map(p=>p.category))];
  const filtered = active.filter(p =>
    (cat==="Todos"||p.category===cat) &&
    (gender==="Todos"||p.gender===gender) &&
    (colecao==="Todas"||(p.colecao||"Outros")===colecao) &&
    (p.name.toLowerCase().includes(search.toLowerCase())||p.ref.includes(search))
  );
  const doLogin = () => {
    if(adminInput===ADMIN_PASS){setShowAdmin(true);setShowLogin(false);setAdminInput("");setAdminErr(false);}
    else setAdminErr(true);
  };

  if (!tipo) return <TelaEscolha onEscolha={setTipo} />;

  return (
    <div style={S.page}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet"/>
      <header style={S.hdr}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div><p style={{fontSize:20,fontWeight:900,letterSpacing:3,color:"#FFB870",lineHeight:1}}>VICKJU</p><p style={{fontSize:9,color:"#888",letterSpacing:4,textTransform:"uppercase"}}>Confecções</p></div>
          <button onClick={()=>{setTipo(null);setCart([]);}} style={{background:"rgba(255,255,255,.12)",color:"#fff",border:"1.5px solid rgba(255,255,255,.25)",borderRadius:8,padding:"5px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",display:"flex",alignItems:"center",gap:6}}>
            <span>{tipo==="atacado"?"🏭 Atacado":"🛍️ Varejo"}</span>
            <span style={{fontSize:10,opacity:.7}}>← trocar</span>
          </button>
        </div>
        <input style={S.srch} placeholder="Buscar nome ou ref..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <button style={S.cbtn} onClick={()=>setShowCart(true)}>
          🛍️
          {cartCount>0 && (
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",lineHeight:1}}>
              <span style={S.badge}>{cartCount}</span>
              <span style={{fontSize:9,color:"#AAA",marginTop:2}}>peças</span>
            </div>
          )}
        </button>
      </header>

      <div style={{maxWidth:1240,margin:"0 auto",padding:"0 1.5rem 4rem"}}>
        <div style={{textAlign:"center",padding:"2rem 0 1.5rem"}}>
          <h1 style={{fontSize:28,fontWeight:900,marginBottom:4}}>Vickju Confecções</h1>
          <p style={{color:"#888",fontSize:14}}>Moda Infantil & Juvenil — {tipo==="atacado"?"🏭 Atacado — Preço de Fábrica":"🛍️ Varejo — Preço Varejo"}</p>
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:8,justifyContent:"center"}}>
          {cats.map(c=><button key={c} style={S.pill(cat===c)} onClick={()=>setCat(c)}>{c}</button>)}
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:12,justifyContent:"center"}}>
          {["Todos","Feminino","Masculino","Unissex"].map(g=><button key={g} style={S.pillR(gender===g)} onClick={()=>setGender(g)}>{g}</button>)}
        </div>
        {/* Filtro por coleção */}
        {(() => {
          const cols = ["Todas", ...new Set(active.map(p=>p.colecao||"Outros"))];
          if(cols.length<=2) return null;
          return (
            <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center",marginBottom:20,padding:"10px 12px",background:"#fff",borderRadius:12,border:"1.5px solid #E8E3D8"}}>
              <span style={{fontSize:11,color:"#AAA",fontWeight:700,alignSelf:"center",marginRight:4}}>COLEÇÃO:</span>
              {cols.map(col=>(
                <button key={col} onClick={()=>setColecao(col)} style={{
                  background:colecao===col?"#1C1A18":"#F6F3EF",
                  color:colecao===col?"#FFB870":"#1C1A18",
                  border:`1.5px solid ${colecao===col?"#1C1A18":"#DDD8CE"}`,
                  borderRadius:20, padding:"5px 16px", fontSize:12, fontWeight:700,
                  cursor:"pointer", fontFamily:"'Nunito',sans-serif"
                }}>
                  {col}
                </button>
              ))}
            </div>
          );
        })()}
        {!filtered.length
          ?<div style={{textAlign:"center",padding:"4rem 0",color:"#CCC"}}><p style={{fontSize:44}}>🔍</p><p style={{fontWeight:700,marginTop:8}}>Nenhuma peça encontrada</p></div>
          :<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
             <div style={{gridColumn:"1/-1",background:tipo==="atacado"?"#FFF8E8":"#EEF8FF",border:`1.5px solid ${tipo==="atacado"?"#FFB830":"#60A5FA"}`,borderRadius:10,padding:"10px 16px",fontSize:13,color:tipo==="atacado"?"#8A5A00":"#1E40AF",fontWeight:700}}>
               {tipo==="atacado" ? "🏭 Atacado" : "🛍️ Varejo"} — grade palito · mínimo de {tipo==="atacado"?MIN_ATACADO:MIN_VAREJO} peças.
               {" "}Você tem <b>{cart.reduce((s,i)=>s+i.sizes.length*i.qty,0)} peças</b> no carrinho.
             </div>
             {filtered.map(p=><ProductCard key={p.id} product={p} onAdd={addToCart} cart={cart} tipo={tipo}/>)}
           </div>
        }
      </div>

      <footer style={{borderTop:"1.5px solid #E8E3D8",padding:"12px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",background:"#fff"}}>
        <p style={{fontSize:12,color:"#CCC"}}>© 2025 Vickju Confecções</p>
        <button onClick={()=>setShowLogin(true)} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontSize:13,color:"#888",padding:"4px 8px"}}>⚙️ Admin</button>
      </footer>

      {showLogin&&!showAdmin&&(
        <div style={S.modal} onClick={()=>{setShowLogin(false);setAdminInput("");setAdminErr(false);}}>
          <div style={{background:"#F6F3EF",borderRadius:14,padding:"28px 30px",width:300}} onClick={e=>e.stopPropagation()}>
            <p style={{fontSize:18,fontWeight:800,marginBottom:16}}>🔐 Acesso Admin</p>
            <label style={{fontSize:12,color:"#666",fontWeight:700,display:"block",marginBottom:4}}>Senha</label>
            <input type="password" style={S.inp(adminErr)} placeholder="Digite a senha" value={adminInput} autoFocus
              onChange={e=>{setAdminInput(e.target.value);setAdminErr(false);}}
              onKeyDown={e=>{if(e.key==="Enter")doLogin();}}/>
            {adminErr&&<p style={{fontSize:12,color:"#C05050",marginTop:4,fontWeight:700}}>Senha incorreta</p>}
            <div style={{display:"flex",gap:10,marginTop:14}}>
              <button style={{...S.bOut,flex:1}} onClick={()=>{setShowLogin(false);setAdminInput("");}}>Cancelar</button>
              <button style={{...S.bRed,flex:1}} onClick={doLogin}>Entrar</button>
            </div>
          </div>
        </div>
      )}

      {showCart&&<Cart cart={cart} total={total} tipo={tipo} onClose={()=>setShowCart(false)} onQty={updateQty} onRemove={removeItem} onCheckout={()=>{setShowCart(false);setShowSummary(true);}}/>}
      {showSummary&&<OrderSummary cart={cart} total={total} tipo={tipo} onClose={()=>{setShowSummary(false);setShowCart(true);}} onContinue={()=>{setShowSummary(false);setShowCO(true);}}/>}
      {showCO&&<Checkout cart={cart} total={total} tipo={tipo} onClose={()=>setShowCO(false)} onSuccess={name=>{setSuccess(name);setCart([]);setShowCO(false);}}/>}
      {showAdmin&&<Admin products={products} setProducts={setProducts} onClose={()=>setShowAdmin(false)}/>}

      {success&&(
        <div style={S.modal} onClick={()=>setSuccess(null)}>
          <div style={S.mdBox} onClick={e=>e.stopPropagation()}>
            <div style={{textAlign:"center",padding:"3rem 2rem"}}>
              <p style={{fontSize:56,marginBottom:12}}>🎉</p>
              <p style={{fontSize:24,fontWeight:900,marginBottom:8}}>Pedido enviado!</p>
              <p style={{color:"#666",marginBottom:6}}>Obrigado, <b>{success}</b>!</p>
              <p style={{color:"#999",fontSize:13,marginBottom:24,lineHeight:1.6}}>PDF gerado e WhatsApp aberto.<br/>Confirme o envio para <b>(47) 9 9705-0479</b>.</p>
              <button style={S.bDark} onClick={()=>setSuccess(null)}>Continuar comprando</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
