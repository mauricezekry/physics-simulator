const projectileModel = {
  id:'projectile-motion',
  name:'Projectile Motion',
  chapter:'kinematics',
  quantities:{
    position:{x:0,y:20},
    initialVelocity:{vx:22, vy:18, mag:Math.hypot(22,18)},
    acceleration:{ax:0, ay:-9.8, mag:9.8},
    mass:1,
    g:9.8,
    time:0,
    ke:0,
    gpe:0,
    totalEnergy:0
  },
  lockedQuantities:[
    'displacement','distance','finalVelocity','speed','netForce','appliedForce','normalForce','weight','frictionStatic','frictionKinetic','tension','springForce','muS','muK','k','work','power','heat','momentum','impulse','torque','inertia','radius','theta','omega','alpha','rke','angularMomentum','amplitude','period','frequency','fluidDensity','buoyantForce','pressure','volume'
  ],
  dependencies:{
    initialVelocity:[(s)=>{ s.initialVelocity.mag=Math.hypot(s.initialVelocity.vx||0,s.initialVelocity.vy||0);} ],
    g:[(s)=>{ s.acceleration.ay=-Math.abs(s.g||0); s.acceleration.mag=Math.abs(s.g||0);}]
  },
  update(state, dt){
    state.time += dt;
    state.initialVelocity.vy += state.acceleration.ay*dt;
    state.position.x += state.initialVelocity.vx*dt;
    state.position.y += state.initialVelocity.vy*dt;
    if(state.position.y<=0){ state.position.y=0; state.initialVelocity.vy=0; }
    const speed2 = Math.pow(state.initialVelocity.vx,2)+Math.pow(state.initialVelocity.vy,2);
    state.ke = 0.5*state.mass*speed2;
    state.gpe = state.mass*state.g*Math.max(state.position.y,0);
    state.totalEnergy = state.ke + state.gpe;
  },
  draw(p,state){
    p.push();
    p.background(255);
    const scale = 12; // px per meter
    const baseY = p.height-40;
    p.stroke(200); p.line(0, baseY, p.width, baseY);
    const px = 60 + state.position.x*scale;
    const py = baseY - state.position.y*scale;
    p.fill('#1a3a6b'); p.noStroke(); p.circle(px, py, 16);
    p.pop();
  },
  vectors(state){
    const scale=1; const baseX=60; const baseY=420-40; // approximate
    const x = baseX + state.position.x*12;
    const y = (typeof window!=='undefined' && window.innerHeight)? window.innerHeight-120 - state.position.y*12 : baseY - state.position.y*12;
    return [
      {type:'velocity', x, y, dx:state.initialVelocity.vx*scale, dy:state.initialVelocity.vy*scale, label:'v', unit:'m/s'},
      {type:'acceleration', x, y, dx:0, dy:state.acceleration.ay*scale, label:'a', unit:'m/s^2'},
      {type:'weight', x, y, dx:0, dy:-state.mass*state.g*0.2, label:'mg', unit:'N'}
    ];
  },
  duration(state){
    const vy = state.initialVelocity.vy;
    const y0 = state.position.y;
    const g = Math.abs(state.g||9.8);
    const tFlight = (vy + Math.sqrt(Math.max(vy*vy + 2*g*y0,0)))/g;
    return (tFlight||2)*1.1;
  }
};

export default projectileModel;
