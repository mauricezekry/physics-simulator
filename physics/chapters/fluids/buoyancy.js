const buoyancyModel = {
  id:'buoyant-object',
  name:'Object in Fluid',
  chapter:'fluids',
  quantities:{
    mass:1,
    volume:0.001,
    fluidDensity:1000,
    g:9.8,
    buoyantForce:0,
    weight:0,
    position:{x:0,y:0.5},
    velocity:{y:0},
    ke:0,
    gpe:0,
    totalEnergy:0
  },
  lockedQuantities:[
    'displacement','distance','initialVelocity','finalVelocity','speed','acceleration','netForce','appliedForce','normalForce','frictionStatic','frictionKinetic','tension','springForce','muS','muK','k','work','power','momentum','impulse','torque','inertia','radius','theta','omega','alpha','rke','angularMomentum','amplitude','period','frequency'
  ],
  dependencies:{
    fluidDensity:[(s)=>{ s.buoyantForce = s.fluidDensity*s.volume*s.g; }],
    mass:[(s)=>{ s.weight = s.mass*s.g; }],
    g:[(s)=>{ s.weight=s.mass*s.g; s.buoyantForce=s.fluidDensity*s.volume*s.g; }]
  },
  update(state, dt){
    state.weight = state.mass*state.g;
    state.buoyantForce = state.fluidDensity*state.volume*state.g;
    const net = state.buoyantForce - state.weight;
    const a = net/state.mass;
    state.velocity.y += a*dt;
    state.position.y += state.velocity.y*dt;
    state.position.y = Math.max(0, Math.min(1, state.position.y));
    state.ke = 0.5*state.mass*Math.pow(state.velocity.y,2);
    state.gpe = state.mass*state.g*state.position.y;
    state.totalEnergy = state.ke + state.gpe;
  },
  draw(p,state){
    p.push(); p.background('#e0f4ff');
    const top = 80, bottom = p.height-60;
    p.fill('#9bd3ff'); p.noStroke(); p.rect(60, top, p.width-120, bottom-top);
    const objY = top + (1-state.position.y)*(bottom-top);
    const objX = p.width/2;
    p.fill('#1a3a6b'); p.rect(objX-25, objY-20, 50, 40, 6);
    p.fill('#111'); p.text('F_b='+state.buoyantForce.toFixed(1)+' N', objX-40, objY-30);
    p.text('Weight='+state.weight.toFixed(1)+' N', objX-40, objY+40);
    p.pop();
  },
  vectors(state){
    const top = 80, bottom = (typeof window!=='undefined'? window.innerHeight-60:420);
    const objY = top + (1-state.position.y)*(bottom-top);
    const objX = (typeof window!=='undefined'? window.innerWidth/2:400);
    return [
      {type:'buoyant', x:objX, y:objY, dx:0, dy:state.buoyantForce*0.05, label:'F_b', unit:'N'},
      {type:'weight', x:objX, y:objY, dx:0, dy:-state.weight*0.05, label:'mg', unit:'N'}
    ];
  },
  duration(){ return 8; }
};

export default buoyancyModel;
