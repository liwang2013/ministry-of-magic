# Ministry of Magic

Build a web app called "Procedural 3D Theme World Generator: Ministry of Magic Edition". Its product quality, interaction design and visual polish should match the Procedural City Generator in OpenAI's official Showcase.

## Tasks and requirements

### 1. Research before designing
- Research OpenAI's Procedural City Generator online: full-screen 3D viewport, floating editor panel on the right, dropdown settings, icon-style view switchers, a dedicated lighting section, and the feel of a game-engine editor.
- Research "The Wizarding World of Harry Potter – Ministry of Magic" at Universal Epic Universe in Orlando: guest flow, architectural language, color and lighting.
- If you cannot go online, design from your own knowledge of professional procedural editors and of this land, and flag unverified details.

### 2. Spatial and visual identity
The world has two sharply contrasting scenes joined by a transition:
- **A hidden wizarding quarter in 1920s Paris (outdoor):** an arched entrance, cobbled streets and a small square, Haussmann-style facades (stone walls, iron balconies, mansard roofs, dormers, chimneys), sidewalk cafés, lit shop windows, a circus theatre, Parisian domes on the skyline, warm gas lamps and light mist.
- **Transition: a magical metro station:** an Art Nouveau station with fireplaces; green flame particles engulf the camera and reveal the next scene.
- **The British Ministry atrium in the 1990s (indoor):** a tall, long hall, dark green glazed tiles, rows of gilded fireplaces, stacked office windows (at least five storeys), a large golden fountain with original abstract sculpture, reflective dark floor, and flying paper-plane memos.
- Recognition test: without reading any title, a viewer can tell the "magical Paris street" from the "underground ministry hall".

### 3. Procedural generation and real-time interaction
- Use Three.js / WebGL. Generate all geometry, materials, textures (Canvas is fine) and particles in code, with no external models or online textures.
- Floating control panel, every change applied live:
  - Scene: Paris quarter / Ministry atrium / cutaway overview (both side by side)
  - Quarter: street density, storey count, height variance, roof style, shop-to-café ratio
  - Atrium: floor count, hall length, number of fireplaces, tile tone, number of paper planes
  - Atmosphere: dawn / dusk / rainy night, fog density, magic particle intensity
  - Lighting: exposure, ambient fill, key light power, key light height
  - Camera: overhead, orbit, street walk, atrium look-up, auto tour
  - Random seed and one-click regenerate
- Interaction: clicking a shop window or fireplace triggers an original "spell" effect (glow, levitation, flame color change).
- The camera must not snap back after manual control, and the scene must fill the viewport instead of sitting as a small cluster in the middle.

### 4. Self-verification and iteration
Start a local server and check in a browser: the page renders, the console has no errors, all three scene views switch correctly, the features above are present, every parameter responds live, the same seed reproduces the same result, and interaction is smooth on an ordinary laptop (target 45+ FPS). Fix problems yourself, with at most 2–3 iteration rounds.

## Execution constraints and delivery
Decide the tech stack and project structure yourself. Do not stop to ask questions or wait for confirmation. Finish with a short report: design decisions, implemented features and parameters, issues found in self-testing and remaining limitations, and how to run and access the app locally.
