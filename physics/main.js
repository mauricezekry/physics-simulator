// Core simulator
const chapters = [
  { id: 'kinematics', name: 'Kinematics' },
  { id: 'force-translational-dynamics', name: 'Force and Translational Dynamics' },
  { id: 'work-energy-power', name: 'Work, Energy, and Power' },
  { id: 'linear-momentum', name: 'Linear Momentum' },
  { id: 'torque-rotational-dynamics', name: 'Torque and Rotational Dynamics' },
  { id: 'rotating-systems', name: 'Energy and Momentum of Rotating Systems' },
  { id: 'oscillations', name: 'Oscillations' },
  { id: 'fluids', name: 'Fluids' }
];

const quantitySections = [
  { title: 'Kinematics', keys: ['position','displacement','distance','initialVelocity','finalVelocity','speed','acceleration','time'] },
  { title: 'Force and Translational Dynamics', keys: ['mass','netForce','appliedForce','normalForce','weight','frictionStatic','frictionKinetic','tension','springForce','muS','muK','g'] },
  { title: 'Work, Energy, and Power', keys: ['ke','gpe','epe','totalEnergy','work','power','heat','k'] },
  { title: 'Linear Momentum', keys: ['momentum','impulse'] },
  { title: 'Torque and Rotational Dynamics', keys: ['torque','inertia','radius','theta','omega','alpha'] },
  { title: 'Energy and Momentum of Rotating Systems', keys: ['rke','angularMomentum'] },
  { title: 'Oscillations', keys: ['amplitude','period','frequency'] },
  { title: 'Fluids', keys: ['fluidDensity','buoyantForce','pressure','volume'] }
];

const quantityMeta = {
  position:{ label:'Position', unit:'m', fields:['x','y'], editable:true },
  displacement:{ label:'Displacement', unit:'m', fields:['dx','dy'], editable:false },
  distance:{ label:'Distance', unit:'m', editable:false },
  initialVelocity:{ label:'Initial Velocity', unit:'m/s', fields:['mag','vx','vy'], editable:true },
  finalVelocity:{ label:'Final Velocity', unit:'m/s', fields:['mag','vx','vy'], editable:false },
  speed:{ label:'Speed', unit:'m/s', editable:false },
  acceleration:{ label:'Acceleration', unit:'m/s^2', fields:['mag','ax','ay'], editable:true },
  time:{ label:'Time', unit:'s', editable:false },
  mass:{ label:'Mass', unit:'kg', editable:true },
  netForce:{ label:'Net Force', unit:'N', fields:['mag','fx','fy'], editable:false },
  appliedForce:{ label:'Applied Force', unit:'N', fields:['mag','angle'], editable:true },
  normalForce:{ label:'Normal Force', unit:'N', editable:false },
  weight:{ label:'Gravitational Force (Weight)', unit:'N', editable:false },
  frictionStatic:{ label:'Friction Force (static max)', unit:'N', editable:false },
  frictionKinetic:{ label:'Friction Force (kinetic)', unit:'N', editable:false },
  tension:{ label:'Tension', unit:'N', editable:false },
  springForce:{ label:'Spring Force', unit:'N', editable:false },
  muS:{ label:'Coefficient of Static Friction (mu_s)', unit:'unitless', editable:true },
  muK:{ label:'Coefficient of Kinetic Friction (mu_k)', unit:'unitless', editable:true },
  g:{ label:'Gravitational Acceleration (g)', unit:'m/s^2', editable:true },
  ke:{ label:'Kinetic Energy (KE)', unit:'J', editable:false },
  gpe:{ label:'Gravitational Potential Energy (GPE)', unit:'J', editable:false },
  epe:{ label:'Elastic / Spring Potential Energy (EPE)', unit:'J', editable:false },
  totalEnergy:{ label:'Total Mechanical Energy', unit:'J', editable:false },
  work:{ label:'Work', unit:'J', editable:false },
  power:{ label:'Power', unit:'W', editable:false },
  heat:{ label:'Heat Lost to Friction', unit:'J', editable:false },
  k:{ label:'Spring Constant (k)', unit:'N/m', editable:true },
  momentum:{ label:'Linear Momentum', unit:'kg*m/s', editable:false },
  impulse:{ label:'Impulse', unit:'N*s', editable:false },
  torque:{ label:'Torque (tau)', unit:'N*m', editable:false },
  inertia:{ label:'Moment of Inertia (I)', unit:'kg*m^2', editable:true },
  radius:{ label:'Radius / Lever Arm (r)', unit:'m', editable:true },
  theta:{ label:'Angular Displacement (theta)', unit:'rad', editable:false },
  omega:{ label:'Angular Velocity (omega)', unit:'rad/s', editable:true },
  alpha:{ label:'Angular Acceleration (alpha)', unit:'rad/s^2', editable:true },
  rke:{ label:'Rotational Kinetic Energy (RKE)', unit:'J', editable:false },
  angularMomentum:{ label:'Angular Momentum (L)', unit:'kg*m^2/s', editable:false },
  amplitude:{ label:'Amplitude', unit:'m', editable:true },
  period:{ label:'Period', unit:'s', editable:false },
  frequency:{ label:'Frequency', unit:'Hz', editable:false },
  fluidDensity:{ label:'Fluid Density', unit:'kg/m^3', editable:true },
  buoyantForce:{ label:'Buoyant Force', unit:'N', editable:false },
  pressure:{ label:'Pressure', unit:'Pa', editable:false },
  volume:{ label:'Volume', unit:'m^3', editable:true }
};

const appState = {
  chapter: null,
  model: null,
  modelsCache: {},
  quantityState: {},
  lockedQuantities: [],
  conflicts: new Set(),
  conflictReasons: {},
  playing: false,
  speed: 1,
  time: 0,
  duration: 5,
  p5Instance: null,
  vectorsToggle: {},
};

const viewHome = document.getElementById('home-view');
const viewModel = document.getElementById('model-view');
const viewSim = document.getElementById('sim-view');
const chapterGrid = document.getElementById('chapter-grid');
const modelGrid = document.getElementById('model-grid');
const modelViewTitle = document.getElementById('model-view-title');
const simTitle = document.getElementById('sim-title');
const quantityPanel = document.getElementById('quantity-panel');
const vectorToggles = document.getElementById('vector-toggles');
const playBtn = document.getElementById('play-button');
const resetBtn = document.getElementById('reset-button');
const speedSelect = document.getElementById('speed-select');
const conflictBanner = document.getElementById('conflict-banner');
const scrubber = document.getElementById('scrubber');
const scrubFill = scrubber.querySelector('.scrubber-fill');
const scrubHover = scrubber.querySelector('.scrubber-hover');
const scrubThumb = scrubber.querySelector('.scrubber-thumb');
const scrubTooltip = scrubber.querySelector('.scrubber-tooltip');
const xAxisSelect = document.getElementById('x-axis-select');
const yAxisSelect = document.getElementById('y-axis-select');
const graphModeSelect = document.getElementById('graph-mode');
const shareBtn = document.getElementById('share-button');
const canvasHolder = document.getElementById('canvas-holder');

let lineChart; let energyChart;

function showView(view){
  [viewHome, viewModel, viewSim].forEach(v=>v.classList.remove('active'));
  view.classList.add('active');
}

function renderChapters(){
  chapterGrid.innerHTML='';
  chapters.forEach(ch=>{
    const div=document.createElement('div');
    div.className='card';
    div.innerHTML='<h3>'+ch.name+'</h3><p>Simulations for '+ch.name+'</p>';
    div.onclick=()=>openChapter(ch.id);
    chapterGrid.appendChild(div);
  });
}

async function openChapter(chapterId){
  appState.chapter=chapterId;
  modelViewTitle.textContent=chapters.find(c=>c.id===chapterId)?.name||'Models';
  modelGrid.innerHTML='<p>Loading models...</p>';
  showView(viewModel);
  const models=await discoverModels(chapterId);
  modelGrid.innerHTML='';
  models.forEach(m=>{
    const card=document.createElement('div');
    card.className='card';
    card.innerHTML='<h3>'+m.name+'</h3><p>'+m.id+'</p>';
    card.onclick=()=>loadModel(chapterId,m);
    modelGrid.appendChild(card);
  });
}

async function discoverModels(chapterId){
  if(appState.modelsCache[chapterId]) return appState.modelsCache[chapterId];
  let parsed=[];
  try{
    const resp=await fetch('./chapters/'+chapterId+'/');
    const html=await resp.text();
    const matches=[...html.matchAll(/href="([^"]+\.js)"/g)].map(m=>m[1]).filter(n=>!n.includes('index.js'));
    const unique=[...new Set(matches)];
    const imports=await Promise.all(unique.map(name=>import('./chapters/'+chapterId+'/'+name)));
    parsed=imports.map(m=>m.default).filter(Boolean);
  }catch(e){ parsed=[]; }
  if(parsed.length===0){
    try{ const fallback=await import('./chapters/'+chapterId+'/index.js'); parsed=fallback.default||[]; }catch(e2){ parsed=[]; }
  }
  appState.modelsCache[chapterId]=parsed;
  return parsed;
}

function loadModel(chapterId, modelObj){
  appState.model=modelObj;
  appState.quantityState=JSON.parse(JSON.stringify(modelObj.quantities));
  appState.lockedQuantities=modelObj.lockedQuantities||[];
  appState.conflicts.clear();
  appState.conflictReasons={};
  appState.time=0;
  appState.duration=modelObj.duration(appState.quantityState)||5;
  const chapterName=chapters.find(c=>c.id===chapterId)?.name||'';
  simTitle.textContent=chapterName+' — '+modelObj.name;
  buildQuantityPanel();
  buildModelControls(modelObj);
  buildVectorToggles();
  setupGraphs();
  setupP5(modelObj);
  showView(viewSim);
  applyURLStateIfPresent();
  recalcAll();
}

function buildModelControls(modelObj){
  let ctrlHost=document.getElementById('model-controls');
  if(!ctrlHost){
    ctrlHost=document.createElement('div');
    ctrlHost.id='model-controls';
    ctrlHost.className='panel';
    ctrlHost.style.marginBottom='8px';
    vectorToggles.parentNode.insertBefore(ctrlHost, vectorToggles);
  }
  ctrlHost.innerHTML='';
  if(modelObj.renderControls){
    ctrlHost.style.display='block';
    modelObj.renderControls(ctrlHost, appState.quantityState, ()=>{ recalcAll(); });
  } else {
    ctrlHost.style.display='none';
  }
}

function buildQuantityPanel(){
  quantityPanel.innerHTML='';
  quantitySections.forEach(section=>{
    const wrap=document.createElement('div'); wrap.className='quantity-section';
    const h=document.createElement('h4'); h.textContent='Section — '+section.title; wrap.appendChild(h);
    section.keys.forEach(key=>{
      const meta=quantityMeta[key];
      const row=document.createElement('div'); row.className='quantity-row'; row.dataset.key=key;
      if(appState.lockedQuantities.includes(key)) row.classList.add('locked');
      const label=document.createElement('label'); label.textContent=meta.label; const sub=document.createElement('small'); sub.textContent=meta.unit; label.appendChild(document.createElement('br')); label.appendChild(sub); row.appendChild(label);
      const val=document.createElement('div');
      if(meta.fields){
        meta.fields.forEach(f=>{ const input=document.createElement('input'); input.type='number'; input.step='any'; input.value=appState.quantityState[key]?.[f] ?? appState.quantityState[key] ?? 0; input.dataset.key=key; input.dataset.field=f; input.disabled=!meta.editable || appState.lockedQuantities.includes(key); input.oninput=(e)=>handleQuantityChange(e.target); val.appendChild(input); });
      } else {
        const input=document.createElement('input'); input.type='number'; input.step='any'; input.value=appState.quantityState[key]?.value ?? appState.quantityState[key] ?? 0; input.dataset.key=key; input.disabled=!meta.editable || appState.lockedQuantities.includes(key); input.oninput=(e)=>handleQuantityChange(e.target); val.appendChild(input);
      }
      row.appendChild(val);
      const unit=document.createElement('div'); unit.className='unit'; unit.textContent=meta.unit; row.appendChild(unit);
      const controls=document.createElement('div');
      controls.className='controls-cell';
      if(appState.lockedQuantities.includes(key)) controls.textContent='LOCK';
      row.appendChild(controls);
      wrap.appendChild(row);
    });
    quantityPanel.appendChild(wrap);
  });
  applyConflictClasses();
}

function handleQuantityChange(input){
  const key=input.dataset.key; const field=input.dataset.field; const val=parseFloat(input.value); if(!Number.isFinite(val)) return;
  if(field){ if(!appState.quantityState[key]) appState.quantityState[key]={}; appState.quantityState[key][field]=val; }
  else { appState.quantityState[key]=val; }
  recalcFrom(key); recalcAll();
}

function recalcFrom(key){ const deps=appState.model.dependencies?.[key]; if(!deps) return; deps.forEach(fn=>fn(appState.quantityState)); }

function validateConflicts(){
  appState.conflicts.clear(); appState.conflictReasons={};
  function add(key,msg){ appState.conflicts.add(key); appState.conflictReasons[key]=msg; }
  const s=appState.quantityState;
  if(s.mass!==undefined && (!Number.isFinite(s.mass) || s.mass<=0)) add('mass','Mass must be positive');
  if(s.volume!==undefined && (!Number.isFinite(s.volume) || s.volume<=0)) add('volume','Volume must be positive');
  if(s.inertia!==undefined && (!Number.isFinite(s.inertia) || s.inertia<=0)) add('inertia','Moment of inertia must be positive');
  if(s.k!==undefined && !Number.isFinite(s.k)) add('k','Spring constant must be a number');
  if(s.g!==undefined && !Number.isFinite(s.g)) add('g','g must be a number');
  Object.entries(s).forEach(([k,v])=>{ if(typeof v==='number' && !Number.isFinite(v)) add(k,'Value must be a number'); if(typeof v==='object'){ Object.values(v).forEach(n=>{ if(typeof n==='number' && !Number.isFinite(n)) add(k,'Value must be a number'); }); } });
}

function applyConflictClasses(){
  quantityPanel.querySelectorAll('.quantity-row').forEach(row=>{
    const key=row.dataset.key;
    if(appState.conflicts.has(key)){
      row.classList.add('conflict');
      row.title=appState.conflictReasons[key]||'Conflict';
      let ctl=row.querySelector('.controls-cell');
      if(ctl){ ctl.innerHTML=''; const btn=document.createElement('button'); btn.className='unlock-btn'; btn.textContent='UNLOCK'; btn.onclick=()=>{ appState.quantityState[key]=appState.model.quantities[key]; recalcAll(); buildQuantityPanel(); }; ctl.appendChild(btn);}    
    } else {
      row.classList.remove('conflict'); row.title='';
      const ctl=row.querySelector('.controls-cell'); if(ctl && ctl.textContent==='') ctl.textContent='';
    }
  });
  conflictBanner.classList.toggle('hidden', appState.conflicts.size===0);
  playBtn.disabled = appState.conflicts.size>0;
}

function recalcAll(){
  if(appState.quantityState.initialVelocity && appState.quantityState.initialVelocity.vx!==undefined){ const vx=appState.quantityState.initialVelocity.vx; const vy=appState.quantityState.initialVelocity.vy||0; appState.quantityState.initialVelocity.mag=Math.hypot(vx,vy); }
  if(appState.quantityState.mass!==undefined && appState.quantityState.g!==undefined){ appState.quantityState.weight=appState.quantityState.mass*appState.quantityState.g; }
  validateConflicts();
  applyConflictClasses();
  updateChartsInstant();
}

function buildVectorToggles(){
  const names=['Velocity','Acceleration','Net Force','Gravity / Weight','Normal Force','Friction Force','Applied Force','Tension','Spring Force','Buoyant Force','Torque','Momentum','Show x/y Components'];
  vectorToggles.innerHTML='';
  names.forEach((name)=>{ const row=document.createElement('div'); row.className='toggle-row'; const span=document.createElement('span'); span.textContent=name; const input=document.createElement('input'); input.type='checkbox'; input.checked=true; input.onchange=()=> appState.vectorsToggle=getVectorToggles(); row.appendChild(span); row.appendChild(input); vectorToggles.appendChild(row); });
  appState.vectorsToggle=getVectorToggles();
}

function getVectorToggles(){ const toggles={}; const keys=['velocity','acceleration','net','weight','normal','friction','applied','tension','spring','buoyant','torque','momentum','components']; [...vectorToggles.querySelectorAll('input')].forEach((input,idx)=>{ toggles[keys[idx]]=input.checked; }); return toggles; }

function setupP5(model){
  if(appState.p5Instance){ appState.p5Instance.remove(); appState.p5Instance=null; }
  const colors={ velocity:'#d4a017', acceleration:'#f97316', net:'#ef4444', weight:'#8b1a1a', normal:'#06b6d4', friction:'#a97142', applied:'#d946ef', tension:'#ffffff', spring:'#84cc16', buoyant:'#14b8a6', torque:'#22c55e', momentum:'#7c3aed' };
  const sketch=function(p){ let last=0; p.setup=function(){ const canvas=p.createCanvas(canvasHolder.clientWidth, Math.max(420, canvasHolder.clientHeight)); canvas.parent(canvasHolder); p.textFont('Playfair Display'); };
    p.windowResized=function(){ p.resizeCanvas(canvasHolder.clientWidth, Math.max(420, canvasHolder.clientHeight)); };
    p.draw=function(){ const now=p.millis(); const dt=last? (now-last)/1000:0; last=now; if(appState.playing){ stepSimulation(dt*appState.speed); }
      p.clear();
      model.draw(p, appState.quantityState, appState.vectorsToggle);
      if(model.vectors){ const vecs=model.vectors(appState.quantityState); renderVectors(p, vecs); }
    };

    function renderVectors(p, vectors){
      if(!vectors || !vectors.length) return;
      const active=vectors.filter(v=>appState.vectorsToggle[v.type]!==false);
      if(!active.length) return;
      const mags=active.map(v=>Math.hypot(v.dx,v.dy)).filter(m=>m>0);
      const minMag=Math.min(...mags,1);
      const maxMag=Math.max(...mags,1);
      const baseLen=80;
      const scale= baseLen/Math.max(maxMag,1e-6);
      active.forEach(v=>{
        const mag=Math.hypot(v.dx,v.dy);
        const clamped = (maxMag/minMag)>4 && mag>minMag*4;
        const effMag = clamped? minMag*4 : mag;
        const len = effMag*scale;
        const ux = (v.dx||0)/(mag||1); const uy=(v.dy||0)/(mag||1);
        const x2 = v.x + ux*len; const y2 = v.y - uy*len;
        p.push();
        p.stroke(colors[v.type]||'#000'); p.fill(colors[v.type]||'#000');
        p.line(v.x, v.y, x2, y2);
        p.triangle(x2, y2, x2-6*ux+4*uy, y2-6*uy-4*ux, x2-6*ux-4*uy, y2-6*uy+4*ux);
        if(clamped){ p.text('//', (v.x+x2)/2, (v.y+y2)/2); }
        const label = (v.label||v.type)+': '+effMag.toFixed(2)+(v.unit?(' '+v.unit):'');
        p.noStroke(); p.fill('#111'); p.text(label, x2+6, y2-4);
        if(appState.vectorsToggle.components){
          p.stroke(colors[v.type]||'#000'); p.drawingContext.setLineDash([6,4]);
          const cx=v.x+ux*len; const cy=v.y-uy*len;
          p.line(v.x, v.y, v.x+ux*len, v.y);
          p.line(v.x, v.y, v.x, v.y-uy*len);
          p.drawingContext.setLineDash([]);
        }
        p.pop();
      });
    }
  };
  appState.p5Instance=new p5(sketch);
}

function stepSimulation(dt){ appState.time+=dt; if(appState.time>appState.duration){ appState.time=appState.duration; appState.playing=false; } appState.model.update(appState.quantityState, dt); updateScrubber(); pushGraphData(); }

scrubber.addEventListener('mouseleave', function(){ scrubHover.style.width='0%'; scrubTooltip.style.opacity=0; });
let scrubbing=false;
function ratioFromEvent(e){ const rect=scrubber.getBoundingClientRect(); return Math.min(Math.max((e.clientX-rect.left)/rect.width,0),1); }
function performScrub(e){ const ratio=ratioFromEvent(e); scrubHover.style.width=(ratio*100)+'%'; scrubTooltip.style.left=(ratio*100)+'%'; const yLabel=quantityMeta[yAxisSelect.value]?.label||'Y'; const yVal=readQuantityValue(yAxisSelect.value); scrubTooltip.textContent='t='+ (ratio*appState.duration).toFixed(2)+'s | '+yLabel+'='+ (yVal??0).toFixed(2); scrubTooltip.style.opacity=1; seekTo(ratio*appState.duration); }
scrubber.addEventListener('mousemove', function(e){ if(scrubbing) { performScrub(e); return; } const ratio=ratioFromEvent(e); scrubHover.style.width=(ratio*100)+'%'; scrubTooltip.style.left=(ratio*100)+'%'; const yLabel=quantityMeta[yAxisSelect.value]?.label||'Y'; const yVal=readQuantityValue(yAxisSelect.value); scrubTooltip.textContent='t='+ (ratio*appState.duration).toFixed(2)+'s | '+yLabel+'='+ (yVal??0).toFixed(2); scrubTooltip.style.opacity=1; });
scrubber.addEventListener('mousedown', function(e){ scrubbing=true; performScrub(e); });
window.addEventListener('mouseup', ()=>{ scrubbing=false; });
window.addEventListener('mousemove', function(e){ if(scrubbing) performScrub(e); });
scrubber.addEventListener('click', function(e){ const ratio=ratioFromEvent(e); seekTo(ratio*appState.duration); });

function updateScrubber(){ const ratio=appState.time/appState.duration; scrubFill.style.width=(ratio*100)+'%'; scrubThumb.style.left=(ratio*100)+'%'; }

function seekTo(targetTime){
  appState.playing=false; playBtn.textContent='Play';
  appState.quantityState = JSON.parse(JSON.stringify(appState.model.quantities));
  appState.time = 0;
  const step = 0.02;
  while(appState.time < targetTime){
    const dt = Math.min(step, targetTime - appState.time);
    appState.model.update(appState.quantityState, dt);
    appState.time += dt;
  }
  updateScrubber();
  resetGraphData();
  pushGraphData();
}

playBtn.onclick=function(){ appState.playing=!appState.playing; playBtn.textContent=appState.playing?'Pause':'Play'; };
resetBtn.onclick=function(){ appState.playing=false; playBtn.textContent='Play'; appState.time=0; appState.quantityState=JSON.parse(JSON.stringify(appState.model.quantities)); recalcAll(); resetGraphData(); };
speedSelect.onchange=function(){ appState.speed=parseFloat(speedSelect.value); };

function setupGraphs(){
  xAxisSelect.innerHTML=''; yAxisSelect.innerHTML=''; Object.keys(quantityMeta).forEach(k=>{ const ox=document.createElement('option'); ox.value=k; ox.textContent=quantityMeta[k].label; xAxisSelect.appendChild(ox); const oy=document.createElement('option'); oy.value=k; oy.textContent=quantityMeta[k].label; yAxisSelect.appendChild(oy); });
  xAxisSelect.value='time'; yAxisSelect.value='position';
  const ctxLine=document.getElementById('line-graph'); const ctxEnergy=document.getElementById('energy-graph'); const hasEnergy = ['ke','gpe','epe','rke','work','heat','totalEnergy'].some(k=> appState.quantityState.hasOwnProperty(k)); ctxEnergy.parentElement.style.display = hasEnergy ? 'block' : 'none';
  lineChart=new Chart(ctxLine,{ type:'line', data:{ datasets:[{ label:'Trace', data:[], borderColor:'#1a3a6b', pointRadius:0, tension:0.1, parsing:true, normalized:true, showLine:true }]}, options:{ animation:false, plugins:{legend:{display:false}}, scales:{ x:{type:'linear', title:{display:true,text:quantityMeta[xAxisSelect.value]?.label||'X'}}, y:{title:{display:true,text:quantityMeta[yAxisSelect.value]?.label||'Y'}} } } });
  energyChart=new Chart(ctxEnergy,{ type:'bar', data:{ labels:['KE','GPE','EPE','RKE','Work','Heat','Total'], datasets:[{ label:'Energy', data:[0,0,0,0,0,0,0], backgroundColor:['#1d66c2','#6b8fd6','#9cc9ff','#4bb3fd','#7e57c2','#f5a623','#1a3a6b'] }]}, options:{ animation:false, plugins:{legend:{display:false}}, scales:{ y:{title:{display:true,text:'J'}} } } });
  resetGraphData();
  xAxisSelect.onchange = ()=>{ resetGraphData(); updateAxisTitles(); };
  yAxisSelect.onchange = ()=>{ resetGraphData(); updateAxisTitles(); };
}

function updateAxisTitles(){ if(!lineChart) return; lineChart.options.scales.x.title.text = quantityMeta[xAxisSelect.value]?.label||'X'; lineChart.options.scales.y.title.text = quantityMeta[yAxisSelect.value]?.label||'Y'; lineChart.update('none'); }

function pushGraphData(){ const xKey=xAxisSelect.value; const yKey=yAxisSelect.value; const xVal = xKey==='time'? appState.time : readQuantityValue(xKey); const yVal=readQuantityValue(yKey); if(!lineChart?.data?.datasets?.[0]) return; lineChart.data.datasets[0].data.push({x:xVal,y:yVal||0}); lineChart.update('none'); updateEnergyGraph(); }
function updateEnergyGraph(){ const s=appState.quantityState; const arr=[s.ke||0, s.gpe||0, s.epe||0, s.rke||0, s.work||0, s.heat||0, s.totalEnergy||0]; if(energyChart){ energyChart.data.datasets[0].data=arr; energyChart.update('none'); } }
function updateChartsInstant(){ if(lineChart) lineChart.update('none'); updateEnergyGraph(); }
function resetGraphData(){ if(!lineChart) return; lineChart.data.datasets[0].data=[]; lineChart.update('none'); updateEnergyGraph(); }
function resetGraphDataFromTime(){ resetGraphData(); }

function readQuantityValue(key){ const val=appState.quantityState[key]; if(val==null) return 0; if(typeof val==='number') return val; if(val.mag!==undefined) return val.mag; if(val.value!==undefined) return val.value; if(val.x!==undefined) return val.x; return 0; }

shareBtn.onclick=function(){ const params=new URLSearchParams(); params.set('chapter', appState.chapter||''); params.set('model', appState.model?.id||''); Object.entries(appState.quantityState).forEach(([k,v])=>{ if(typeof v==='number') params.set(k,v); else if(typeof v==='object') Object.entries(v).forEach(([sub,val])=> params.set(k+'.'+sub,val)); }); const url=location.origin+location.pathname+'?'+params.toString(); navigator.clipboard?.writeText(url); shareBtn.textContent='Copied!'; setTimeout(()=>shareBtn.textContent='Share Setup',1200); };

function applyURLStateIfPresent(){ const params=new URLSearchParams(location.search); if(!params.has('chapter')||!params.has('model')) return; if(params.get('chapter')!==appState.chapter || params.get('model')!==appState.model.id) return; params.forEach((val,key)=>{ if(key==='chapter'||key==='model') return; const num=parseFloat(val); if(!Number.isFinite(num)) return; if(key.includes('.')){ const [k,sub]=key.split('.'); if(!appState.quantityState[k]) appState.quantityState[k]={}; appState.quantityState[k][sub]=num; } else { appState.quantityState[key]=num; } }); }

document.getElementById('back-to-home').onclick=function(){ showView(viewHome); };
document.getElementById('back-to-models').onclick=function(){ showView(viewModel); };

renderChapters();

(async function preload(){ for(const ch of chapters){ try{ await import('./chapters/'+ch.id+'/index.js'); }catch(e){ } } })();









