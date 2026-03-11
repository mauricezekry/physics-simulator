const rampModel = {
  id:'ramp-energy',
  name:'Block on Ramp (Energy)',
  chapter:'work-energy-power',
  quantities:{
    mass:1.5,
    g:9.8,
    angle:30,
    position:{x:0,y:5},
    initialVelocity:{vx:0,vy:0,mag:0},
    acceleration:{ax:0,ay:0,mag:0},
    muK:0.05,
    ke:0,
    gpe:0,
    epe:0,
    totalEnergy:0,
    heat:0
  },
  lockedQuantities:[
    'displacement','distance','finalVelocity','speed','netForce','appliedForce','normalForce','weight','frictionStatic','tension','springForce','muS','k','work','power','momentum','impulse','torque','inertia','radius','theta','omega','alpha','rke','angularMomentum','amplitude','period','frequency','fluidDensity','buoyantForce','pressure','volume'
  ],
  dependencies:{
    angle:[(s)=>{ const rad=(s.angle||0)*Math.PI/180; s.ramp={sin:Math.sin(rad), cos:Math.cos(rad)}; }],
    g:[(s)=>{ s.weight=s.mass*s.g; }]
  },
  update(state, dt){
    const rad=(state.angle||0)*Math.PI/180;
    const gParallel = state.g*Math.sin(rad);
    const gNormal = state.g*Math.cos(rad);
    const friction = state.muK*state.mass*gNormal;
    const netAlong = state.mass*gParallel - friction;
    const a = netAlong/state.mass;
    state.acceleration.ax = a*Math.cos(rad);
    state.acceleration.ay = -a*Math.sin(rad);
    state.acceleration.mag = Math.abs(a);
    state.initialVelocity.vx += state.acceleration.ax*dt;
    state.initialVelocity.vy += state.acceleration.ay*dt;
    state.position.x += state.initialVelocity.vx*dt;
    state.position.y += state.initialVelocity.vy*dt;
    state.ke = 0.5*state.mass*(Math.pow(state.initialVelocity.vx,2)+Math.pow(state.initialVelocity.vy,2));
    state.gpe = state.mass*state.g*Math.max(state.position.y,0);
    state.totalEnergy = state.ke + state.gpe + state.epe - state.heat;
  },
  draw(p,state){
    p.push(); p.background(255);
    const baseX=80, baseY=p.height-60, len=220;
    const rad=(state.angle||0)*Math.PI/180;
    const topX = baseX + len*Math.cos(rad);
    const topY = baseY - len*Math.sin(rad);
    p.stroke(200); p.line(baseX,baseY, topX, topY); p.line(baseX-20, baseY, baseX+len+30, baseY);
    const scale = 20;
    const bx = baseX + state.position.x*scale;
    const by = baseY - state.position.y*scale;
    p.fill('#1a3a6b'); p.rect(bx-18, by-14, 36, 28, 6);
    p.pop();
  },
  vectors(state){
    const baseX=80, baseY=(typeof window!=='undefined' ? window.innerHeight-120 : 360), len=220;
    const rad=(state.angle||0)*Math.PI/180;
    const bx = baseX + state.position.x*20;
    const by = baseY - state.position.y*20;
    const n = state.mass*state.g*Math.cos(rad);
    const w = state.mass*state.g;
    const ffr = state.muK*n;
    return [
      {type:'acceleration', x:bx, y:by, dx:state.acceleration.ax*40, dy:state.acceleration.ay*40, label:'a', unit:'m/s^2'},
      {type:'weight', x:bx, y:by, dx:0, dy:-w*0.1, label:'mg', unit:'N'},
      {type:'normal', x:bx, y:by, dx: n*(-Math.sin(rad))*0.1, dy: n*(Math.cos(rad))*0.1, label:'N', unit:'N'},
      {type:'friction', x:bx, y:by, dx:-ffr*Math.cos(rad)*0.1, dy: ffr*Math.sin(rad)*0.1, label:'F_f', unit:'N'}
    ];
  },
  duration(){ return 10; }
};

export default rampModel;
