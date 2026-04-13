import {MatchResponse} from "./models/responseModels.js";
import {getMirrorMatch} from "./services/api.js";

const form = document.getElementById('mirror-form') as HTMLFormElement | null;
const promptEl = document.getElementById('prompt') as HTMLTextAreaElement | null;
const loadingEl = document.getElementById('loading') as HTMLElement | null;
const revealBtn = document.getElementById('reveal-btn') as HTMLButtonElement | null;

const mentorCard = document.getElementById('mentor-card') as HTMLElement | null;
const rivalCard = document.getElementById('rival-card') as HTMLElement | null;
const houseCard = document.getElementById('house-card') as HTMLElement | null;

function showLoading(show = true){
  if(!loadingEl) return;
  loadingEl.setAttribute('aria-hidden', show ? 'false' : 'true');
}

function setButtonState(disabled: boolean){
  if(!revealBtn) return;
  revealBtn.disabled = disabled;
}

function clearResults(){
  [mentorCard, rivalCard, houseCard].forEach(c => {
    if(!c) return;
    c.setAttribute('data-state','hidden');
    const img = c.querySelector('img'); if(img) img.src = '';
    const name = c.querySelector('.name'); if(name) name.textContent = '';
    const score = c.querySelector('.score'); if(score) score.textContent = '';
    const houseName = c.querySelector('.house-name'); if(houseName) houseName.textContent = '';
  });
}

function fadeInCard(el: HTMLElement | null, delay = 50){
  if(!el) return;
  setTimeout(()=> el.setAttribute('data-state','visible'), delay);
}

function formatScore(s:number){
  return `Afinidad: ${Math.round(s * 100)}%`;
}

function fallbackAvatar(name: string){
  const initial = (name || '?').charAt(0).toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='100%' height='100%' fill='%23081113'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Cormorant Garamond, serif' font-size='96' fill='%23F7E7B0'>${initial}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

async function onSubmit(e: Event){
  e.preventDefault();
  if(!form || !promptEl) return;
  const prompt = promptEl.value.trim();
  if(!prompt) return;

  clearResults();
  showLoading(true);
  setButtonState(true);

  try{
    const res = await getMirrorMatch(prompt);
    renderResults(res);
  }catch(err){
    console.error(err);
    showError('No se pudo contactar con el Espejo. Intenta de nuevo.');
  }finally{
    showLoading(false);
    setButtonState(false);
  }
}

function showError(message:string){
  if(!mentorCard) return;
  mentorCard.setAttribute('data-state','visible');
  const nameEl = mentorCard.querySelector('.name'); if(nameEl) nameEl.textContent = message;
}

function renderResults(payload: MatchResponse){
  if(mentorCard){
    const img = mentorCard.querySelector('img') as HTMLImageElement;
    img.src = payload.mentor.image || fallbackAvatar(payload.mentor.name);
    img.alt = payload.mentor.name;
    const name = mentorCard.querySelector('.name') as HTMLElement; name.textContent = payload.mentor.name;
    const score = mentorCard.querySelector('.score') as HTMLElement; score.textContent = formatScore(payload.mentor.score);
    fadeInCard(mentorCard, 80);
  }

  if(rivalCard){
    const img = rivalCard.querySelector('img') as HTMLImageElement;
    img.src = payload.rival.image || fallbackAvatar(payload.rival.name);
    img.alt = payload.rival.name;
    const name = rivalCard.querySelector('.name') as HTMLElement; name.textContent = payload.rival.name;
    const score = rivalCard.querySelector('.score') as HTMLElement; score.textContent = formatScore(payload.rival.score);
    fadeInCard(rivalCard, 220);
  }

  if(houseCard){
    const houseName = houseCard.querySelector('.house-name') as HTMLElement; houseName.textContent = payload.house;
    // Gentle emblem tint based on house
    const shield = houseCard.querySelector('.shield') as HTMLElement | null;
    if(shield){
      const color = pickHouseColor(payload.house);
      shield.style.background = `linear-gradient(180deg, ${hexToRgba(color,0.12)}, rgba(0,0,0,0.12))`;
      shield.style.border = `1px solid ${hexToRgba(color,0.18)}`;
    }
    fadeInCard(houseCard, 360);
  }
}

function pickHouseColor(name:string){
  const n = (name||'').toLowerCase();
  if(n.includes('gryf')||n.includes('gryff')) return '#F2C66A';
  if(n.includes('sly')||n.includes('slyth')) return '#8CC0B1';
  if(n.includes('huf')||n.includes('huffle')) return '#C8D1E6';
  if(n.includes('rav')||n.includes('raven')) return '#B3A6D6';
  return '#D9C5A3';
}

function hexToRgba(hex:string, alpha:number){
  const h = hex.replace('#','');
  const r = parseInt(h.substring(0,2),16);
  const g = parseInt(h.substring(2,4),16);
  const b = parseInt(h.substring(4,6),16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

if(form){
  form.addEventListener('submit', onSubmit);
}

// small UX: enter+ctrl to submit when focused in textarea
if(promptEl){
  promptEl.addEventListener('keydown', (ev)=>{
    if((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter'){
      ev.preventDefault();
      form?.dispatchEvent(new Event('submit', {cancelable:true, bubbles:true}));
    }
  });
}

// Expose small helper for dev testing
(window as any).__mirror = { showLoading, clearResults };

