const blockModel = {
  id:'friction-block',
  name:'Block with Applied Force and Friction',
  chapter:'force-translational-dynamics',
  quantities:{
    mass:2,
    appliedForce:{mag:8, angle:0, fx:8, fy:0},
    acceleration:{ax:0, ay:0, mag:0},
    initialVelocity:{vx:0, vy:0, mag:0},
    position:{x:0,y:0},
    muK:0.2,
    muS:0.35,
    g:9.8,
    normalForce:0,
    frictionKinetic:0,
    netForce:{fx:0, fy:0, mag:0},
    ke:0,
    heat:0,
    totalEnergy:0
  },
  lockedQuantities:[
    'distance','displacement','finalVelocity','speed','gpe','epe','k','work','power','momentum','impulse','torque','inertia','radius','theta','omega','alpha','rke','angularMomentum','amplitude','period','frequency','fluidDensity','buoyantForce','pressure','volume'
  ],
  dependencies:{
    appliedForce:[(s)=>{ const angleRad=(s.appliedForce.angle||0)*Math.PI/180; s.appliedForce.fx=s.appliedForce.mag*Math.cos(angleRad); s.appliedForce.fy=s.appliedForce.mag*Math.sin(angleRad);}],
    mass:[(s)=>{ s.weight=(s.mass||0)*(s.g||0); s.normalForce = s.weight; }],
    g:[(s)=>{ s.weight=(s.mass||0)*(s.g||0); s.normalForce=s.weight; }]
  },
  update(state, dt){
    state.normalForce = state.mass*state.g;
    const fkMax = state.muK*state.normalForce;
    const fx = state.appliedForce.fx ?? state.appliedForce.mag;
    const friction = Math.sign(fx)*Math.min(Math.abs(fx), fkMax);
    const netFx = fx - friction;
    state.frictionKinetic = friction;
    state.netForce.fx = netFx;
    state.netForce.fy = 0;
    state.netForce.mag = Math.abs(netFx);
    state.acceleration.ax = netFx/state.mass;
    state.acceleration.ay = 0;
    state.acceleration.mag = Math.abs(state.acceleration.ax);
    state.initialVelocity.vx += state.acceleration.ax*dt;
    state.position.x += state.initialVelocity.vx*dt;
    state.ke = 0.5*state.mass*Math.pow(state.initialVelocity.vx,2);
    state.heat += Math.abs(friction*state.initialVelocity.vx*dt*0.01);
    state.totalEnergy = state.ke;
  },
  draw(p,state){
    p.push(); p.background(255);
    const baseY = p.height-80; const scale=20;
    p.stroke(210); p.line(0, baseY, p.width, baseY);
    const bx = 60 + state.position.x*scale;
    const by = baseY-20;
    p.fill('#1a3a6b'); p.rect(bx-25, by-20, 50, 40, 6);
    p.pop();
  },
  vectors(state){
    const baseY = (typeof window!=='undefined' ? window.innerHeight-140 : 360);
    const bx = 60 + state.position.x*20;
    const by = baseY;
    return [
      {type:'applied', x:bx, y:by, dx:state.appliedForce.fx, dy:-state.appliedForce.fy, label:'F_applied', unit:'N'},
      {type:'friction', x:bx, y:by, dx:-state.frictionKinetic, dy:0, label:'F_friction', unit:'N'},
      {type:'normal', x:bx, y:by, dx:0, dy:-state.normalForce*0.1, label:'N', unit:'N'},
      {type:'weight', x:bx, y:by, dx:0, dy:state.mass*state.g*0.1*-1, label:'mg', unit:'N'},
      {type:'acceleration', x:bx, y:by, dx:state.acceleration.ax*40, dy:0, label:'a', unit:'m/s^2'},
      {type:'net', x:bx, y:by, dx:state.netForce.fx*0.5, dy:0, label:'F_net', unit:'N'}
    ];
  },
  duration(){ return 8; }
};

export default blockModel;
