const springModel = {
  id:'spring-shm',
  name:'Mass on Spring (SHM)',
  chapter:'oscillations',
  quantities:{
    mass:1,
    k:15,
    amplitude:0.5,
    omega:0,
    phase:0,
    position:{x:0,y:0},
    time:0,
    ke:0,
    epe:0,
    totalEnergy:0,
    period:0,
    frequency:0,
    g:9.8
  },
  lockedQuantities:[
    'displacement','distance','initialVelocity','finalVelocity','speed','acceleration','netForce','appliedForce','normalForce','weight','frictionStatic','frictionKinetic','tension','springForce','muS','muK','g','gpe','work','power','momentum','impulse','torque','inertia','radius','theta','alpha','rke','angularMomentum','fluidDensity','buoyantForce','pressure','volume'
  ],
  update(state, dt){
    const omega = Math.sqrt((state.k||15)/(state.mass||1));
    state.omega = omega;
    state.period = 2*Math.PI/omega;
    state.frequency = 1/state.period;
    state.time += dt;
    const x = state.amplitude * Math.cos(omega*state.time + state.phase);
    state.position.x = x;
    const v = -state.amplitude*omega*Math.sin(omega*state.time + state.phase);
    state.ke = 0.5*state.mass*Math.pow(v,2);
    state.epe = 0.5*state.k*Math.pow(x,2);
    state.totalEnergy = state.ke + state.epe;
  },
  draw(p,state){
    p.push(); p.background(255);
    const anchorX = 80; const anchorY = p.height/2;
    const scale=120;
    const massX = anchorX + state.position.x*scale + 200;
    p.stroke('#1a3a6b'); p.strokeWeight(3);
    for(let i=0;i<20;i++){
      const t=i/20; const x1=anchorX+ t*(massX-anchorX); const y = anchorY + Math.sin(t*Math.PI*4)*6;
      p.line(x1, anchorY+y, anchorX+ (t+0.05)*(massX-anchorX), anchorY + Math.sin((t+0.05)*Math.PI*4)*6);
    }
    p.fill('#6b8fd6'); p.noStroke(); p.rect(massX-25, anchorY-20, 50, 40, 6);
    p.fill('#111'); p.text('x='+state.position.x.toFixed(2)+' m', massX-30, anchorY-30);
    p.pop();
  },
  vectors(state){
    const anchorY = (typeof window!=='undefined'? window.innerHeight/2:240);
    const massX = (typeof window!=='undefined'? 280 + state.position.x*120:280);
    const springF = -state.k*state.position.x;
    return [
      {type:'spring', x:massX, y:anchorY, dx:-springF*0.05, dy:0, label:'F_s', unit:'N'},
      {type:'acceleration', x:massX, y:anchorY, dx:0, dy:0, label:'a', unit:'m/s^2'}
    ];
  },
  duration(state){ return Math.max(3*state.period,4); }
};

export default springModel;
