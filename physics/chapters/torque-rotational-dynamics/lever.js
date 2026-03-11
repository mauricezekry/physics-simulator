const leverModel = {
  id:'lever-torque',
  name:'Lever Arm with Mass',
  chapter:'torque-rotational-dynamics',
  quantities:{
    mass:1,
    radius:1.2,
    torque:0,
    force:8,
    angle:0,
    g:9.8,
    inertia:1.44,
    alpha:0,
    omega:0,
    theta:0,
    rke:0
  },
  lockedQuantities:[
    'position','displacement','distance','initialVelocity','finalVelocity','speed','acceleration','netForce','appliedForce','normalForce','weight','frictionStatic','frictionKinetic','tension','springForce','muS','muK','k','work','power','ke','gpe','epe','totalEnergy','momentum','impulse','angularMomentum','amplitude','period','frequency','fluidDensity','buoyantForce','pressure','volume'
  ],
  dependencies:{
    radius:[(s)=>{ s.inertia = s.mass*Math.pow(s.radius,2); }],
    mass:[(s)=>{ s.inertia = s.mass*Math.pow(s.radius,2); }]
  },
  update(state, dt){
    state.torque = state.force*state.radius;
    state.alpha = state.torque/(state.inertia||1e-6);
    state.omega += state.alpha*dt;
    state.theta += state.omega*dt;
    state.rke = 0.5*state.inertia*Math.pow(state.omega,2);
  },
  draw(p,state){
    p.push(); p.background(255);
    const pivotX = p.width/2, pivotY=p.height/2+60;
    const armLen = state.radius*120;
    p.stroke('#1a3a6b'); p.strokeWeight(6); p.line(pivotX, pivotY, pivotX+armLen, pivotY);
    p.fill('#1a3a6b'); p.circle(pivotX, pivotY, 12);
    const massX = pivotX+armLen; const massY = pivotY+6;
    p.fill('#6b8fd6'); p.rect(massX-16, massY, 32, 32, 6);
    p.noStroke(); p.fill('#111'); p.text('t='+state.torque.toFixed(2)+' N*m', pivotX-60, pivotY-40);
    p.pop();
  },
  vectors(state){
    const pivotX = (typeof window!=='undefined'? window.innerWidth/2:400), pivotY=(typeof window!=='undefined'? window.innerHeight/2+60:260);
    const armLen = state.radius*120;
    const massX = pivotX+armLen; const massY = pivotY+6;
    return [
      {type:'torque', x:pivotX, y:pivotY, dx:0, dy:-state.torque*0.2, label:'t', unit:'N*m'},
      {type:'momentum', x:massX, y:massY, dx:state.omega*50, dy:0, label:'?', unit:'rad/s'}
    ];
  },
  duration(){ return 8; }
};

export default leverModel;
