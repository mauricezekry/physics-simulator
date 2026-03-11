const diskModel = {
  id:'rotating-disk',
  name:'Rotating Disk',
  chapter:'rotating-systems',
  quantities:{
    inertia:0.5,
    omega:4,
    torque:0,
    rke:0,
    angularMomentum:0,
    mass:1,
    radius:0.6,
    g:9.8,
    theta:0
  },
  lockedQuantities:[
    'position','displacement','distance','initialVelocity','finalVelocity','speed','acceleration','netForce','appliedForce','normalForce','weight','frictionStatic','frictionKinetic','tension','springForce','muS','muK','g','gpe','epe','k','work','power','ke','totalEnergy','momentum','impulse','theta','alpha','amplitude','period','frequency','fluidDensity','buoyantForce','pressure','volume'
  ],
  update(state, dt){
    state.theta = (state.theta||0) + state.omega*dt;
    state.rke = 0.5*(state.inertia||0.5)*Math.pow(state.omega,2);
    state.angularMomentum = (state.inertia||0.5)*state.omega;
  },
  draw(p,state){
    p.push(); p.background(255);
    const cx=p.width/2, cy=p.height/2;
    p.fill('#6b8fd6'); p.circle(cx, cy, state.radius*200);
    p.stroke('#1a3a6b'); p.line(cx, cy, cx + Math.cos(state.theta||0)*state.radius*100, cy + Math.sin(state.theta||0)*state.radius*100);
    p.noStroke(); p.fill('#111'); p.text('?='+state.omega.toFixed(2)+' rad/s', cx-50, cy+state.radius*120);
    p.text('RKE='+state.rke.toFixed(2)+' J', cx-50, cy+state.radius*140);
    p.pop();
  },
  vectors(state){
    const cx=(typeof window!=='undefined'? window.innerWidth/2:400), cy=(typeof window!=='undefined'? window.innerHeight/2:240);
    return [
      {type:'torque', x:cx, y:cy, dx:0, dy:-state.torque*0.2, label:'t', unit:'N*m'},
      {type:'momentum', x:cx, y:cy, dx:0, dy:state.angularMomentum*0.1, label:'L', unit:'kg*m^2/s'}
    ];
  },
  duration(){ return 6; }
};

export default diskModel;
