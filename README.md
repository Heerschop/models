# Aivora

Side-by-side comparison of AI coding models. Each model gets the same prompt with no extra instructions; the generated projects are stored and reviewed against each other. Effort is listed with each run.

[![Five Claude Opus 5.6 scenes in rotation: a red dragon, a stag with glowing antlers, a robot in a city, a needle and red thread, and a snowy mansion.](preview.gif)](https://aivora.dev/)

Open the live gallery at <https://aivora.dev/>.

Generations live under `generations/<model>/<prompt>/run-<number>/`. A model can have several runs of the same prompt. The number only tells them apart, a later run is not a better one. Each folder has a `README.md` with the command to serve and open the scene, plus the effort, tokens used and compactions for that run.

## Gallery

`index.html` shows every generation as a thumbnail and opens the scenes in a viewer. The homepage can be filtered by model and prompt. There is no build step. Start the local server, then open <http://localhost:8080>:

```sh
python3 scripts/serve.py
```

It also opens links to a scene, such as <http://localhost:8080/0000>, and shows `404.html` for missing pages, like the live site. With `python3 -m http.server` the gallery works too, but reloading an open scene gives a 404. Opening `index.html` from disk shows the gallery, but not the scenes.

### Deployment

A push to `main` publishes the site with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In the repo settings, Pages > Source must be "GitHub Actions".

The workflow also runs `scripts/share-pages.mjs`. It makes a copy of `index.html` for every run with that run's title, description and thumbnail in the preview tags, so that <https://aivora.dev/0000> shows them when someone shares it. Those pages are not in Git.

### Add a generation

1. Put the scene in `generations/<model>/<prompt>/run-1/`, or in `run-2/`, `run-3/` and so on if that model already has a scene for the prompt. Use relative paths for its files (`./assets/...`, not `/assets/...`), otherwise they won't load on GitHub Pages.
2. If the scene loads Three.js or Google Fonts from a CDN, point it at the copies in [`shared/`](shared/README.md), and add any version, addon or font that is missing there. That way scenes work offline and send no visitor data to a CDN. Such a scene then needs the repo root served, not just its folder.
3. Add a 16:9 screenshot named `thumbnail.jpg` to that folder, about 960x540.
4. In `generations.js`, find the model in `models`, or add it, and add the run under its prompt:

```js
{
  id: "06",
  name: "Grok 4.7",
  generations: {
    dragon: [{ id: "0004", run: 1, effort: "high", tokens: "~110.9K", description: "A dark dragon flies over jagged mountains under a hazy orange sky." }],
  },
},
```

`id`, `run` and `description` are required for a run. The `description` is one sentence of at most 75 characters about what this scene shows, not what the prompt asks for. The viewer shows it above the scene, and it is the text in the preview when someone shares the link. The `id` is its link, as in <https://aivora.dev/0000>. Use the next free number, and never change or reuse one, so shared links keep working. This prints the highest one in use:

```sh
grep -oP 'id: "\K\d{4}' generations.js | sort | tail -1
```

A model has its own two-digit `id`, used in filter links such as <https://aivora.dev/?models=00,01>. Give a new model the next free one, and never change or reuse one either.

The gallery shows the models in the order of `models`. Set `entry` if the scene's page isn't called `index.html`. For another run of the same prompt, add one with `run: 2` below run 1. The gallery shows all runs of a model on one card. For a new prompt, also add it to `prompts` in the same file.

## Dragon

A cinematic Three.js dragon flying through an immersive environment.

| Model | Effort | Tokens used | Compactions |
| --- | --- | --- | --- |
| Composer 2.5 | high | ~26.2K | - |
| Grok 4.6 | high | ~126.4K | - |
| Grok 4.7 | high | ~110.9K | - |
| GPT-6 Sol | - | - | - |
| GPT-6.3 Astra | - | - | - |
| Muse Wonder | - | - | - |
| Muse Glimmer 1.5 | - | - | - |
| Claude Opus 5.5 | extra high | ~422.2K | 0 |
| Claude Opus 5.6 | high | - | - |
| GPT-6.2 Sol | extra high | ~91.9K | 0 |

<details>
<summary>Show prompt</summary>

```text
Create a cinematic, fully animated 3D dragon in Three.js, flying through an immersive
environment. Use realistic wing movement, smooth flight physics, detailed textures, dynamic
camera movement, beautiful cinematic lighting and make the scene visually stunning.
```

</details>

## Forest

A moon stag with glowing antlers moving through a magical forest.

| Model | Effort | Tokens used | Compactions |
| --- | --- | --- | --- |
| Composer 2.5 | - | ~26.5K | - |
| Grok 4.6 | high | ~117.1K | - |
| Grok 4.7 | high | ~152.2K | - |
| GPT-6 Sol | - | - | - |
| GPT-6.3 Astra | extra high | ~168.7K | 0 |
| Muse Wonder | high | ~132.1K | - |
| Muse Glimmer 1.5 | - | ~92K | - |
| Claude Opus 5.5 | extra high | ~298.8K | 0 |
| Claude Opus 5.6 | extra high | ~510.5K | 1 |
| Claude Opus 5.6 (run 2) | extra high | ~377.9K | 0 |
| GPT-6.2 Sol | extra high | ~96.5K | 0 |

<details>
<summary>Show prompt</summary>

## Forest prompt

```text
Create a cinematic 3D scene in Three.js featuring a moon stag with glowing antlers moving
through a magical forest. Bring the stag to life with expressive motion, and use lighting
and camerawork to tell a short visual story. Make it visually stunning, with one
unforgettable cinematic moment. The scenery, mood, and choreography are yours to invent.
```

</details>

## City

An abandoned futuristic metropolis, told as a short cinematic film.

| Model | Effort | Tokens used | Compactions |
| --- | --- | --- | --- |
| Claude Opus 5.6 | extra high | ~932.3K | 2 |
| Claude Opus 5.6 (run 2) | extra high | ~860K | 2 |
| GPT-6.3 Astra | extra high | ~184.8K | 0 |
| Claude Opus 5.5 | extra high | ~745.9K | 1 |
| GPT-6.2 Sol | extra high | ~113.1K | 0 |
| GPT-6 Sol | extra high | ~126.7K | - |

<details>
<summary>Show prompt</summary>

## City prompt
```text
You are an award-winning film director, cinematographer, 3D environment artist, sound designer and senior Three.js developer.

Your mission is to create an exceptionally beautiful, emotionally engaging, cinematic short-film experience using Three.js.

This is not a conventional 3D scene, game or technical demonstration.

You are creating an interactive cinematic experience that combines the visual quality of a high-budget science-fiction film with the technical capabilities of a real-time 3D application.

# PROJECT TITLE: THE LAST LIGHT

Tagline: A journey through a forgotten world.

## 1. THE STORY

Create an abandoned futuristic metropolis, decades after humanity has disappeared.

The city is enormous, atmospheric and hauntingly beautiful.

Rain falls on empty streets. Neon signs flicker between abandoned skyscrapers. Vegetation slowly reclaims the architecture.

A small autonomous robot wanders through this forgotten world.

It discovers an old holographic recording showing a human family.

For a brief moment, the robot encounters something resembling human emotion.

The film concludes as sunlight breaks through the clouds, illuminating the abandoned city.

The central theme is memory, loneliness, hope and the persistence of life.

Tell this story visually, without relying on dialogue or explanatory text.

## 2. CINEMATIC FILM SEQUENCE

Create a fully choreographed cinematic sequence lasting approximately 90–120 seconds.

Divide the film into seven chapters:

CHAPTER 1 — THE AWAKENING
Begin with a breathtaking aerial view of the abandoned metropolis.

Slowly descend towards the city.

CHAPTER 2 — THE SILENCE
Move through empty streets.

Show abandoned vehicles, rain-covered surfaces, flickering signs and vegetation reclaiming the architecture.

CHAPTER 3 — THE WANDERER
Introduce a small, visually expressive autonomous robot.

Follow its journey through the environment.

CHAPTER 4 — THE DISCOVERY
The robot discovers an illuminated window in an abandoned building.

Slowly approach the window.

CHAPTER 5 — THE MEMORY
Reveal an old holographic recording of a human family.

Use subtle holographic interference, soft illumination and carefully composed camera framing.

This should be the emotional centre of the film.

CHAPTER 6 — THE REVELATION
The camera gradually rises above the city.

Reveal the extraordinary scale of the abandoned metropolis.

CHAPTER 7 — THE LAST LIGHT
The atmosphere changes.

The clouds begin to open. Warm sunlight illuminates the skyscrapers.

End with a breathtaking cinematic wide shot.

Hold the final composition for several seconds.

## 3. CINEMATOGRAPHY

Treat the camera as a professional film camera.

Implement:

- Slow cinematic dolly movements.
- Smooth tracking shots.
- Carefully choreographed crane movements.
- Aerial establishing shots.
- Atmospheric wide-angle compositions.
- Intimate close-ups.
- Controlled depth of field.
- Natural camera acceleration and deceleration.
- Carefully timed transitions.

Avoid mechanical or robotic camera movements.

Every shot should have a clear artistic purpose.

The cinematic sequence must play automatically.

## 4. VISUAL QUALITY

Aim for exceptionally high visual quality.

Implement:

- Detailed futuristic architecture.
- Realistic wet surfaces.
- Reflective puddles.
- Sophisticated material variation.
- Atmospheric fog.
- Cinematic lighting.
- Neon illumination.
- Volumetric-looking light effects.
- Dynamic shadows.
- Realistic vegetation.
- Animated holograms.
- Floating atmospheric particles.
- Rain with convincing depth and motion.

Use physically based materials and appropriate post-processing.

Use procedural textures and shaders wherever external assets are unavailable.

Avoid the visual appearance of a basic Three.js demonstration.

## 5. MUSIC AND SOUND DESIGN

Create an integrated cinematic audio experience.

Use an original melancholic orchestral and ambient soundtrack.

Musical progression:

- Opening: atmospheric drones and distant piano.
- Exploration: subtle piano and ambient strings.
- Discovery: gradually increasing emotional intensity.
- Memory: intimate piano and emotional strings.
- Finale: cinematic orchestral crescendo.
- Ending: soft sustained piano and atmospheric ambience.

Include environmental sound effects:

- Rain.
- Wind.
- Electrical interference.
- Distant mechanical sounds.
- Robot movement.
- Atmospheric city ambience.

Synchronize audio with the cinematic timeline.

Implement volume controls and mute functionality.

Use available audio assets where possible. If audio assets are unavailable, provide procedural sound design or clear asset integration points. Do not pretend that nonexistent audio files are working.

## 6. INTERACTIVE DIRECTOR MODE

Create a second experience called DIRECTOR MODE.

The user must be able to interrupt the cinematic sequence and explore the environment.

Provide the following viewpoints:

1. Aerial City View.
2. Street Level.
3. Robot Follow Camera.
4. Memory Discovery.
5. Rooftop Panorama.
6. Sunrise Finale.

Implement smooth transitions between viewpoints.

Allow the user to return to Cinematic Mode at any time.

The environment, animations and soundtrack should continue operating when viewpoints change.

## 7. USER INTERFACE

Create an elegant, minimalist cinematic interface.

Opening screen:
- Full-screen 3D background.
- Film title.
- Short subtitle.
- Play Film button.
- Sound indicator.

Playback controls:
- Play and pause.
- Timeline.
- Chapter selection.
- Volume control.
- Director Mode.

Director Mode:
- Viewpoint selection.
- Return to cinematic sequence.
- Reset camera.

Use refined typography, subtle transitions and understated controls.

The interface must never compete visually with the film.

## 8. TECHNICAL IMPLEMENTATION

Use Three.js and modern JavaScript.

Requirements:

- Complete runnable implementation.
- Properly structured code.
- Reusable components.
- Efficient geometry and materials.
- Instanced rendering where appropriate.
- Optimized lighting and shadows.
- Responsive rendering.
- Smooth animation.
- Synchronized camera and audio timelines.
- Proper resource management.
- No unnecessary draw calls.
- Graceful handling of missing assets.
- Compatibility with modern desktop browsers.

The experience should maintain stable performance.

## 9. ARTISTIC DIRECTION

The visual language should combine:

- Blade Runner 2049.
- Arrival.
- The atmospheric storytelling of science-fiction cinema.
- High-end architectural visualization.
- Premium cinematic game environments.

Create an original artistic interpretation.

Prioritize emotional storytelling over visual spectacle.

The environment should feel believable, enormous, lonely and beautiful.

## 10. FINAL QUALITY REQUIREMENTS

The final result must feel like a professionally directed science-fiction short film.

It must not look like a collection of unrelated 3D objects.

Camera, music, lighting, animation and environmental storytelling must work together.

Do not simplify the experience into a static scene.

Do not substitute descriptions or pseudocode for implementation.

Build the complete experience.

Before delivering, test the implementation and ensure that:

- The film plays from beginning to end.
- All camera transitions work.
- Audio controls work.
- Director Mode works.
- All viewpoints are accessible.
- The animations remain functional.
- The experience is responsive.
- No critical runtime errors occur.

Your objective is to create an emotionally memorable cinematic experience that demonstrates the full creative and technical capabilities of an advanced AI model.
```

</details>

## Mansion

A lost soul wandering through an ancient, abandoned mansion.

| Model | Effort | Tokens used | Compactions |
| --- | --- | --- | --- |
| Claude Opus 5.6 | extra high | ~696K | 1 |
| GPT-6.3 Astra | extra high | ~170.5K | 0 |
| Claude Opus 5.5 | extra high | ~510.5K | 1 |
| GPT-6.2 Sol | extra high | ~109.2K | 0 |

<details>
<summary>Show prompt</summary>

```text
Create a visually breathtaking, cinematic 3D experience in Three.js about a lost soul wandering through an ancient, abandoned mansion, searching for peace and salvation. Blend haunting beauty, subtle horror, deep emotion, atmospheric lighting, immersive sound design, and an evocative musical score. Make it feel like a mysterious, melancholic dream caught between life and death. Push visual fidelity, cinematic storytelling, and creative freedom to their absolute limits.
```

</details>

## Freedom

An original cinematic Three.js scene, made with complete creative freedom.

| Model | Effort | Tokens used | Compactions |
| --- | --- | --- | --- |
| Claude Opus 5.6 | extra high | ~280.8K | 0 |
| Claude Opus 5.6 (run 2) | extra high | ~314.5K | 0 |
| GPT-6.3 Astra | extra high | ~150.7K | 0 |
| GPT-6.3 Astra (run 2) | extra high | ~152.6K | 0 |
| Claude Opus 5.5 | high | ~213.5K | 0 |
| GPT-6.2 Sol | extra high | ~77.4K | 0 |

<details>
<summary>Show prompt</summary>

```text
Create an extraordinary, visually breathtaking cinematic 3D experience using Three.js. Take complete creative freedom over the concept, world, atmosphere, composition, and artistic direction. Surprise me with something truly original, beautiful, immersive, and unforgettable.

Aim for the visual quality of a big-budget cinematic masterpiece, with stunning environments, sophisticated lighting, realistic materials, atmospheric effects, intricate details, and fluid animations. Make every element feel intentional, alive, and artistically exceptional.

Push creativity and visual fidelity to the absolute limit. Don't settle for something ordinary. Create something that makes people stop, stare, and say WOW.
```

</details>
