# AP Physics 1 Interactive Simulator

Pure HTML/CSS/JS single-page simulator with p5.js for motion rendering and Chart.js for graphs. Drop new model files into the appropriate chapter folder and they will auto-appear via directory parsing or the chapter `index.js` manifest.

## File map
- `index.html` – entry page, fonts, layout
- `style.css` – styling (Playfair Display, navy/gray palette)
- `main.js` – navigation, quantity panel, playback, scrubber, graphs, share-state
- `modelTemplate.js` – starter template for new models
- `chapters/<chapter>/` – chapter-specific model modules and `index.js` manifest

## Model schema
Every model module must `export default` an object with the fields below:

```
{
  id: 'projectile-motion',          // unique string
  name: 'Projectile Motion',         // display name
  chapter: 'kinematics',             // folder name
  quantities: { ... },               // initial physics state (numbers or nested objects)
  lockedQuantities: [],              // quantity keys to show as locked in the panel
  dependencies: {                    // map of quantity key -> array of functions(state)
    g: [ (state)=>{ ... } ],
    initialVelocity: [ (state)=>{ ... } ]
  },
  update(state, dt) { ... },         // advance physics by dt seconds (already scaled by speed)
  draw(p, state, toggles) { ... },   // render with p5.js instance mode
  duration(state) { ... },           // total animation length in seconds
  renderControls?(container,state,onChange) { ... } // optional per-model UI (e.g., collision toggle)
}
```

### Quantities
The left-side panel always lists the canonical AP Physics 1 quantities (see `quantitySections` in `main.js`). Models set relevant values inside `quantities`; unused items go into `lockedQuantities` to show as gray/locked. Negative inputs are allowed and propagated.

### Dependencies
Use `dependencies` to keep derived fields in sync when a quantity changes. Each entry is an array of functions receiving the shared `state` object. Example: recompute velocity magnitude when components change.

### Vectors and drawing
Implement vector arrows inside the model `draw` using the provided `toggles` flags (`velocity`, `acceleration`, `net`, `weight`, `normal`, `friction`, `applied`, `tension`, `spring`, `buoyant`, `torque`, `momentum`, `components`). Keep arrow colors consistent with the spec and clamp lengths if desired.

### Duration rule
Return the moment primary motion ends (object stops or reaches floor) plus ~10% padding. Oscillatory / rotating models can return 3 cycles worth of time.

## Adding a new model
1. Copy `modelTemplate.js` into the target chapter folder and rename it.
2. Fill out `id`, `name`, `chapter`, and implement `quantities`, `lockedQuantities`, `dependencies`, `update`, `draw`, and `duration`.
3. Export the object as default.
4. Update (or auto-generate) the chapter `index.js` to import and include the new model in the default export array. When served with directory listing enabled, the simulator will also try to parse the folder and import any `.js` file automatically.

## Serving
Use any static server (e.g., `python -m http.server 8000`) from the project root. The directory-listing discovery works on servers that expose folder listings; otherwise the `index.js` manifests are used.
