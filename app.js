
const articles=[{"id": "sinais", "icon": "☁", "title": "Sinais de estresse", "desc": "Aprenda a reconhecer mudanças físicas e comportamentais.", "bullets": ["Esconder-se mais do que o habitual", "Lamber-se de forma excessiva", "Agressividade repentina", "Miados diferentes ou frequentes", "Alterações no apetite ou na caixa de areia"], "steps": ["Observe quando o comportamento começou.", "Anote mudanças recentes na casa.", "Compare frequência e intensidade.", "Procure orientação veterinária se persistir."], "attention": "Mudanças súbitas podem indicar dor ou doença, não apenas estresse.", "summary": "Observar o contexto é essencial para entender o que o gato está comunicando."}, {"id": "ambiente", "icon": "⌂", "title": "Ambiente ideal", "desc": "Como tornar a casa mais previsível e segura.", "bullets": ["Recursos distribuídos pela casa", "Locais altos e baixos", "Água longe da caixa de areia", "Rotas de fuga", "Pouco ruído em áreas de descanso"], "steps": ["Separe alimentação, água e caixa de areia.", "Crie ao menos um ponto alto seguro.", "Evite bloquear passagens.", "Mantenha objetos familiares após mudanças."], "attention": "Ambientes muito vazios ou imprevisíveis podem aumentar a insegurança.", "summary": "Segurança para o gato significa ter escolhas e controle sobre o espaço."}, {"id": "esconderijos", "icon": "▣", "title": "Esconderijos seguros", "desc": "Refúgios ajudam o gato a regular o próprio estresse.", "bullets": ["Caixas de papelão", "Camas fechadas", "Espaços sob móveis seguros", "Prateleiras altas", "Áreas silenciosas"], "steps": ["Escolha um local tranquilo.", "Garanta entrada e saída fáceis.", "Evite retirar o gato à força.", "Mantenha o esconderijo disponível."], "attention": "Nunca feche o gato em um esconderijo ou use o local como castigo.", "summary": "Um bom esconderijo funciona como espaço de recuperação."}, {"id": "rotina", "icon": "◫", "title": "Rotina previsível", "desc": "Pequenos padrões ajudam a reduzir ansiedade.", "bullets": ["Horários aproximados para alimentação", "Brincadeiras em momentos semelhantes", "Mudanças graduais", "Momentos de descanso respeitados", "Interações sem insistência"], "steps": ["Escolha dois horários-chave do dia.", "Repita pequenas atividades nesses períodos.", "Avise mudanças com antecedência quando possível.", "Mantenha objetos familiares por perto."], "attention": "Rotina não precisa ser rígida, apenas reconhecível.", "summary": "Previsibilidade reduz a sensação de ameaça."}, {"id": "sons", "icon": "♫", "title": "Sons relaxantes", "desc": "Quando o ambiente sonoro pode ajudar.", "bullets": ["Volume baixo", "Sons contínuos e suaves", "Ruído branco leve", "Música calma", "Evitar mudanças bruscas"], "steps": ["Teste por poucos minutos.", "Observe linguagem corporal.", "Reduza o volume se houver alerta.", "Desligue se o gato se afastar."], "attention": "Nenhum som deve substituir um ambiente seguro.", "summary": "O silêncio também pode ser a melhor opção para alguns gatos."}, {"id": "feromonios", "icon": "✦", "title": "Feromônios", "desc": "Entenda para que servem e quando considerar.", "bullets": ["Podem auxiliar em adaptação", "Não funcionam da mesma forma para todos", "Devem complementar outras medidas", "Existem versões em difusor e spray", "Resultados podem levar tempo"], "steps": ["Identifique primeiro a fonte de estresse.", "Use conforme orientação do fabricante.", "Associe com rotina e enriquecimento.", "Avalie a resposta ao longo de alguns dias."], "attention": "Feromônios não substituem avaliação veterinária em casos persistentes.", "summary": "São um apoio, não uma solução isolada."}, {"id": "ajuda", "icon": "✚", "title": "Quando procurar ajuda", "desc": "Sinais de que é hora de buscar avaliação profissional.", "bullets": ["Recusa alimentar", "Agressividade intensa", "Urinar fora da caixa de forma repetida", "Automutilação ou lambedura excessiva", "Mudança súbita de comportamento"], "steps": ["Registre os sinais observados.", "Anote quando começaram.", "Evite punições.", "Procure um médico-veterinário."], "attention": "Em situações graves ou repentinas, não espere o comportamento melhorar sozinho.", "summary": "Pedir ajuda cedo pode evitar piora e acelerar a recuperação."}];
const state={
 route:localStorage.getItem("gt_route")||"home",
 favorites:JSON.parse(localStorage.getItem("gt_favorites")||"[]"),
 completed:JSON.parse(localStorage.getItem("gt_completed")||"[]"),
 mood:localStorage.getItem("gt_mood")||"",
 note:localStorage.getItem("gt_note")||"",
 deferredPrompt:null
};
const app=document.getElementById("app"),backBtn=document.getElementById("backBtn"),installBtn=document.getElementById("installBtn"),toast=document.getElementById("toast");
function save(){localStorage.setItem("gt_favorites",JSON.stringify(state.favorites));localStorage.setItem("gt_completed",JSON.stringify(state.completed));localStorage.setItem("gt_mood",state.mood);localStorage.setItem("gt_note",state.note)}
function showToast(m){toast.textContent=m;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800)}
function nav(r){state.route=r;localStorage.setItem("gt_route",r);render()}
function activeNav(r){document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.route===r))}
function catScene(){return `<svg class="cat-svg" viewBox="0 0 520 280" aria-label="Gato descansando tranquilamente">
<ellipse cx="260" cy="245" rx="190" ry="20" fill="rgba(60,60,60,.10)"/>
<path d="M142 208c12-74 73-118 151-101 78 17 112 74 88 130H142z" fill="#DDA078"/>
<path d="M208 125l-22-53 45 38M302 115l48-39-23 60" fill="#DDA078" stroke="#C48762" stroke-width="7" stroke-linejoin="round"/>
<ellipse cx="273" cy="145" rx="58" ry="49" fill="#E8B18A"/>
<path d="M244 140q12 10 24 0M289 140q12 10 24 0" fill="none" stroke="#3C3C3C" stroke-width="5" stroke-linecap="round"/>
<path d="M270 158l7 5 7-5M277 164q0 12-11 14M277 164q0 12 11 14" fill="none" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/>
<path d="M166 211c-34 4-57 17-73 34" fill="none" stroke="#DDA078" stroke-width="22" stroke-linecap="round"/>
<path d="M353 212c33 3 54 16 70 31" fill="none" stroke="#DDA078" stroke-width="22" stroke-linecap="round"/>
<path d="M112 218c30-31 53-39 82-42" fill="none" stroke="#F6C9D2" stroke-width="18" stroke-linecap="round"/>
</svg>`}
function coverSvg(icon){return `<svg viewBox="0 0 500 250"><rect width="500" height="250" fill="#F8DDE3"/><circle cx="410" cy="55" r="90" fill="rgba(244,177,131,.55)"/><circle cx="70" cy="230" r="100" fill="rgba(255,252,250,.75)"/><text x="250" y="150" text-anchor="middle" font-size="86">${icon}</text></svg>`}
function articleCard(a){let done=state.completed.includes(a.id);return `<button class="article-card" onclick="nav('article:${a.id}')"><div class="circle-icon">${a.icon}</div><div class="article-meta"><h3>${a.title}</h3><p>${a.desc}</p>${done?'<span class="badge">Concluído</span>':''}</div><div class="chev">›</div></button>`}
function render(){
 let article=state.route.startsWith("article:");
 backBtn.classList.toggle("hidden",!article);
 activeNav(article?"home":state.route);
 if(state.route==="home")home();else if(state.route==="checkin")checkin();else if(state.route==="favorites")favorites();else if(state.route==="settings")settings();else if(article)articlePage(state.route.split(":")[1]);else home();
 window.scrollTo({top:0,behavior:"smooth"});
}
function home(){
 let pct=Math.round(state.completed.length/articles.length*100);
 app.innerHTML=`<section class="hero"><div class="hero-visual"><div class="cat-scene">${catScene()}</div></div><div class="hero-copy"><div class="eyebrow">Bem-estar emocional</div><h1>Gato Tranquilo</h1><p>Ajude seu gato a se sentir mais seguro, calmo e confortável em casa.</p></div></section>
 <section class="section"><div class="progress-card"><div class="row"><strong>Seu progresso</strong><span>${state.completed.length} de ${articles.length}</span></div><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div></div></section>
 <section class="section"><div class="tip-card"><div class="tip-content"><div class="circle-icon">💡</div><div><h3>Dica do dia</h3><p>Um esconderijo acessível pode ajudar o gato a se regular sem precisar de intervenção.</p></div></div></div></section>
 <section class="section"><div class="feature-card"><div class="eyebrow">Observação diária</div><h2>Check-in emocional</h2><p>Registre como seu gato parece estar hoje e acompanhe mudanças.</p><div style="height:14px"></div><button class="primary-btn" onclick="nav('checkin')">Fazer check-in</button></div></section>
 <section class="section"><div class="section-head"><div><h2>Conteúdos</h2><p>Orientações práticas e acolhedoras</p></div></div><div class="cards">${articles.map(articleCard).join("")}</div></section>`}
function checkin(){
 const moods=[["calmo","😌","Calmo"],["alerta","👀","Alerta"],["escondido","📦","Escondido"],["agitado","⚡","Agitado"]];
 app.innerHTML=`<div class="eyebrow">Check-in diário</div><h1>Como ele está hoje?</h1><p>Escolha a opção que mais combina com o comportamento observado.</p><div class="mood-grid">${moods.map(m=>`<button class="mood-card ${state.mood===m[0]?'selected':''}" onclick="setMood('${m[0]}')"><span>${m[1]}</span><strong>${m[2]}</strong></button>`).join("")}</div>
 <section class="section"><h3>Observação rápida</h3><textarea id="note" class="note" placeholder="Ex.: ficou escondido depois da visita...">${state.note}</textarea><div style="height:12px"></div><button class="primary-btn" onclick="saveCheckin()">Salvar check-in</button></section>
 <section class="section"><div class="info-card soft"><h3>Como usar</h3><p>Registre padrões, não apenas um dia isolado. Mudanças persistentes merecem atenção.</p></div></section>`}
function setMood(m){state.mood=m;save();checkin()}
function saveCheckin(){state.note=document.getElementById("note").value.trim();save();showToast("Check-in salvo")}
function favorites(){let f=articles.filter(a=>state.favorites.includes(a.id));app.innerHTML=`<div class="eyebrow">Sua coleção</div><h1>Favoritos</h1><p>Conteúdos salvos para consultar depois.</p><section class="section"><div class="cards">${f.length?f.map(articleCard).join(""):'<div class="empty">Você ainda não salvou nenhum conteúdo.</div>'}</div></section>`}
function settings(){app.innerHTML=`<div class="eyebrow">Aplicativo</div><h1>Ajustes</h1>
<div class="settings-card"><div class="row"><div><h3>Instalar aplicativo</h3><p>Adicione à tela inicial.</p></div><button class="top-action" onclick="triggerInstall()">＋</button></div></div>
<div class="settings-card"><div class="row"><div><h3>Funcionamento offline</h3><p>Disponível após o primeiro acesso.</p></div><span class="badge">Ativo</span></div></div>
<div class="settings-card"><div class="row"><div><h3>Limpar dados</h3><p>Reinicia leituras, favoritos e check-in.</p></div><button class="top-action" onclick="resetApp()">↻</button></div></div>
<div class="settings-card"><h3>Sobre</h3><p>Versão 1.0.0 · PWA mobile-first</p></div>`}
function articlePage(id){let a=articles.find(x=>x.id===id);if(!a)return nav("home");let fav=state.favorites.includes(id),done=state.completed.includes(id);
app.innerHTML=`<div class="article-cover">${coverSvg(a.icon)}</div><div class="article-header"><span class="badge">Leitura prática</span><h1>${a.title}</h1><p>${a.desc}</p><div class="article-actions"><button class="favorite-btn ${fav?'active':''}" onclick="toggleFavorite('${id}')">${fav?'♥ Salvo':'♡ Favoritar'}</button><button class="secondary-btn" onclick="shareArticle('${id}')">Compartilhar</button></div></div>
<div class="info-card"><h2>O que observar</h2><ul class="list">${a.bullets.map(x=>`<li>✓ ${x}</li>`).join("")}</ul></div>
<div class="info-card"><h2>Como aplicar</h2>${a.steps.map((x,i)=>`<div class="step"><div class="step-num">${i+1}</div><p>${x}</p></div>`).join("")}</div>
<div class="info-card attention"><h3>⚠ Atenção</h3><p>${a.attention}</p></div>
<div class="info-card soft"><h3>Resumo</h3><p>${a.summary}</p></div>
<button class="primary-btn" onclick="completeArticle('${id}')">${done?'✓ Conteúdo concluído':'Marcar como concluído'}</button>`}
function toggleFavorite(id){state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();render();showToast(state.favorites.includes(id)?"Adicionado aos favoritos":"Removido dos favoritos")}
function completeArticle(id){if(!state.completed.includes(id))state.completed.push(id);save();render();showToast("Conteúdo concluído")}
function shareArticle(id){let a=articles.find(x=>x.id===id);if(navigator.share)navigator.share({title:a.title,text:a.desc,url:location.href});else navigator.clipboard.writeText(location.href).then(()=>showToast("Link copiado"))}
function resetApp(){if(confirm("Deseja limpar seu progresso, favoritos e check-in?")){state.favorites=[];state.completed=[];state.mood="";state.note="";save();home();showToast("Dados reiniciados")}}
backBtn.onclick=()=>nav("home");
document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>nav(b.dataset.route));
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();state.deferredPrompt=e});
async function triggerInstall(){if(state.deferredPrompt){state.deferredPrompt.prompt();await state.deferredPrompt.userChoice;state.deferredPrompt=null}else showToast('Use “Adicionar à Tela de Início” no navegador.')}
installBtn.onclick=triggerInstall;
if("serviceWorker" in navigator)navigator.serviceWorker.register("service-worker.js");
render();
