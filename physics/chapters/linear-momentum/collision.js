const collisionModel = {
  id:'one-d-collision',
  name:'1D Collision (Elastic / Inelastic)',
  chapter:'linear-momentum',
  collisionType:'elastic',
  quantities:{
    mass:1,
    massB:1.5,
    velocityA:2,
    velocityB:-1,
    positionA:-3,
    positionB:3,
    momentum:0,
    impulse:0,
    ke:0,
    totalEnergy:0,
    g:9.8
  },
  lockedQuantities:[
    'position','displacement','distance','initialVelocity','finalVelocity','speed','acceleration','netForce','appliedForce','normalForce','weight','frictionStatic','frictionKinetic','tension','springForce','muS','muK','g','gpe','epe','k','work','power','torque','inertia','radius','theta','omega','alpha','rke','angularMomentum','amplitude','period','frequency','fluidDensity','buoyantForce','pressure','volume'
  ],
  renderControls(container, state, onChange){
    const label=document.createElement('label'); label.textContent='Collision type:'; label.style.marginRight='10px';
    const select=document.createElement('select');
    ['elastic','inelastic'].forEach(t=>{ const opt=document.createElement('option'); opt.value=t; opt.textContent=t; select.appendChild(opt); });
    select.value=this.collisionType;
    select.onchange=()=>{ this.collisionType=select.value; this.resetState(state); onChange(); };
    container.innerHTML=''; container.appendChild(label); container.appendChild(select);
  },
  resetState(state){ state.positionA=-3; state.positionB=3; state.velocityA=2; state.velocityB=-1; state.collided=false; },
  update(state, dt){
    if(!state.collided && state.positionA >= state.positionB-1){
      const m1=state.mass; const m2=state.massB; const u1=state.velocityA; const u2=state.velocityB;
      if(this.collisionType==='elastic'){
        state.velocityA = ((m1-m2)/(m1+m2))*u1 + ((2*m2)/(m1+m2))*u2;
        state.velocityB = ((2*m1)/(m1+m2))*u1 + ((m2-m1)/(m1+m2))*u2;
      } else {
        const vf = (m1*u1 + m2*u2)/(m1+m2);
        state.velocityA = vf; state.velocityB = vf;
      }
      state.collided=true;
    }
    state.positionA += state.velocityA*dt;
    state.positionB += state.velocityB*dt;
    state.momentum = state.mass*state.velocityA + state.massB*state.velocityB;
    state.ke = 0.5*state.mass*Math.pow(state.velocityA,2) + 0.5*state.massB*Math.pow(state.velocityB,2);
    state.totalEnergy = state.ke;
  },
  draw(p,state){
    p.push(); p.background(255);
    const baseY = p.height/2+30;
    p.stroke(210); p.line(20, baseY+25, p.width-20, baseY+25);
    const scale=40;
    const ax = p.width/2 + state.positionA*scale;
    const bx = p.width/2 + state.positionB*scale;
    p.fill('#1a3a6b'); p.rect(ax-25, baseY-30, 50, 40, 6);
    p.fill('#6b8fd6'); p.rect(bx-25, baseY-30, 50, 40, 6);
    p.noStroke(); p.fill('#111'); p.text('vA='+state.velocityA.toFixed(2)+' m/s', ax-30, baseY-40);
    p.text('vB='+state.velocityB.toFixed(2)+' m/s', bx-30, baseY+40);
    p.pop();
  },
  vectors(state){
    const baseY = (typeof window!=='undefined'? window.innerHeight/2+30:200);
    const scale=40; const ax = (typeof window!=='undefined'? window.innerWidth/2:400) + state.positionA*scale;
    const bx = (typeof window!=='undefined'? window.innerWidth/2:400) + state.positionB*scale;
    return [
      {type:'momentum', x:ax, y:baseY, dx:state.mass*state.velocityA*4, dy:0, label:'p_A', unit:'kg*m/s'},
      {type:'momentum', x:bx, y:baseY, dx:state.massB*state.velocityB*4, dy:0, label:'p_B', unit:'kg*m/s'}
    ];
  },
  duration(){ return 6; }
};

export default collisionModel;
