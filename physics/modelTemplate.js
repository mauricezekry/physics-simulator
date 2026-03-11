// Drop this template into a chapter folder and rename it.
const templateModel = {
  id:'example-model',
  name:'Example Model',
  chapter:'kinematics',
  quantities:{
    mass:1,
    g:9.8,
    position:{x:0,y:0},
    initialVelocity:{vx:0,vy:0,mag:0},
    acceleration:{ax:0,ay:0,mag:0}
  },
  lockedQuantities:['momentum','impulse','torque','inertia','radius','theta','omega','alpha','rke','angularMomentum','amplitude','period','frequency','fluidDensity','buoyantForce','pressure','volume'],
  dependencies:{
    initialVelocity:[(state)=>{ state.initialVelocity.mag=Math.hypot(state.initialVelocity.vx||0,state.initialVelocity.vy||0); }],
    g:[(state)=>{ state.weight = state.mass*(state.g||9.8); }]
  },
  update(state, dt){
    // advance physics dt seconds
  },
  draw(p, state, toggles){
    // render with p5 instance
  },
  duration(){ return 5; },
  renderControls(container,state,onChange){
    // optional per-model UI controls
  }
};

export default templateModel;
