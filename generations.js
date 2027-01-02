// The gallery's content. To add a generation:
//
//   1. Put the scene in generations/<model>/<prompt>/run-1/
//   2. Add a 16:9 screenshot there named thumbnail.jpg (about 960x540)
//   3. Find the model in `models` below, or add it, and add the run to the list under its prompt.
//      A second run of the same prompt goes below run 1
//   4. Give the run the next free `id`. This prints the highest one in use:
//      grep -oP 'id: "\K\d{4}' generations.js | sort | tail -1
//   5. Give the run a `description`: one short sentence about what this scene shows, not what the prompt asks for.
//      The viewer shows it above the scene, and it is the text in the preview when someone shares the run's link
//
// The `id` is the run's link (https://aivora.dev/0000), so never change or reuse one.
// The same goes for a model's two-digit `id`, which filter links use (https://aivora.dev/?models=00,01).
// A new model gets the next free one, wherever it goes in the list.
// The model's `name`, the prompt id and `run` match the folder names (`run: 1` is the folder run-1).
// Optional for a run: effort, tokens, compactions, date,
//                     entry (default "index.html"), thumbnail (default "thumbnail.jpg").
//
// The gallery shows the models in the order of `models`, best to worst by LMArena WebDev score (23 Dec 2026).
// GPT-6 Sol, Muse Glimmer 1.5 and Composer 2.5 have no score there, so their places are estimates.
// A prompt's optional `description` is the short line next to its title. A prompt without generations stays hidden.

window.GALLERY = {
  prompts: [
    {
      id: "dragon",
      title: "Dragon",
      description: "A dragon flies through an immersive 3D world.",
      text: "Create a cinematic, fully animated 3D dragon in Three.js, flying through an immersive environment. Use realistic wing movement, smooth flight physics, detailed textures, dynamic camera movement, beautiful cinematic lighting and make the scene visually stunning.",
    },
    {
      id: "forest",
      title: "Forest",
      description: "A moon stag with glowing antlers moves through a magical forest.",
      text: "Create a cinematic 3D scene in Three.js featuring a moon stag with glowing antlers moving through a magical forest. Bring the stag to life with expressive motion, and use lighting and camerawork to tell a short visual story. Make it visually stunning, with one unforgettable cinematic moment. The scenery, mood, and choreography are yours to invent.",
    },
    {
      id: "city",
      title: "City",
      description: "A small robot wanders through an abandoned city of the future.",
      text: `You are an award-winning film director, cinematographer, 3D environment artist, sound designer and senior Three.js developer.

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

Your objective is to create an emotionally memorable cinematic experience that demonstrates the full creative and technical capabilities of an advanced AI model.`,
    },
    {
      id: "mantion",
      title: "Mansion",
      description: "A lost soul searches for peace in an ancient, abandoned mansion.",
      text: "Create a visually breathtaking, cinematic 3D experience in Three.js about a lost soul wandering through an ancient, abandoned mansion, searching for peace and salvation. Blend haunting beauty, subtle horror, deep emotion, atmospheric lighting, immersive sound design, and an evocative musical score. Make it feel like a mysterious, melancholic dream caught between life and death. Push visual fidelity, cinematic storytelling, and creative freedom to their absolute limits.",
    },
    {
      id: "freedom",
      title: "Freedom",
      description: "No set subject: each model invents its own world.",
      text: `Create an extraordinary, visually breathtaking cinematic 3D experience using Three.js. Take complete creative freedom over the concept, world, atmosphere, composition, and artistic direction. Surprise me with something truly original, beautiful, immersive, and unforgettable.

Aim for the visual quality of a big-budget cinematic masterpiece, with stunning environments, sophisticated lighting, realistic materials, atmospheric effects, intricate details, and fluid animations. Make every element feel intentional, alive, and artistically exceptional.

Push creativity and visual fidelity to the absolute limit. Don't settle for something ordinary. Create something that makes people stop, stare, and say WOW.`,
    },
  ],

  models: [
    {
      id: "00",
      name: "Claude Opus 5.6",
      generations: {
        dragon: [{ id: "0000", run: 1, effort: "high", entry: "Dragon flight.html", date: "2026-12-22", description: "A red dragon flies low over misty water, through rock arches and past steep cliffs." }],
        forest: [
          { id: "0001", run: 1, effort: "extra high", tokens: "~510.5K", compactions: 1, date: "2026-12-22", description: "On a night without a moon, a stag gives up the light in his antlers to bring it back." },
          { id: "0028", run: 2, effort: "extra high", tokens: "~377.9K", compactions: 0, date: "2026-12-30", description: "The moon has fallen into a lake, and a stag crosses the forest to lift it out again." },
        ],
        city: [
          { id: "0017", run: 1, effort: "extra high", tokens: "~932.3K", compactions: 2, date: "2026-12-27", description: "A small robot in a red scarf wanders an overgrown city and finds the hologram of a family." },
          { id: "0029", run: 2, effort: "extra high", tokens: "~860K", compactions: 2, date: "2026-12-30", description: "A small robot walks through a drowned, neon-lit city toward the last lit window." },
        ],
        mantion: [{ id: "0021", run: 1, effort: "extra high", tokens: "~696K", compactions: 1, date: "2026-12-28", description: "A ghost returns home through the snow and lights the candles of a dark, empty mansion." }],
        freedom: [
          { id: "0022", run: 1, effort: "extra high", tokens: "~280.8K", compactions: 0, date: "2026-12-28", description: "A giant needle sews a torn sea of silk back together with red thread." },
          { id: "0030", run: 2, effort: "extra high", tokens: "~314.5K", compactions: 0, date: "2026-12-30", description: "A journey inside a cello, where a forest grows in the light that falls through its openings." },
        ],
      },
    },
    {
      id: "01",
      name: "GPT-6.3 Astra",
      generations: {
        dragon: [{ id: "0008", run: 1, date: "2026-12-23", description: "A dark dragon with ember-red wings soars over mountain ridges in front of a low sun." }],
        forest: [{ id: "0009", run: 1, effort: "extra high", tokens: "~168.7K", compactions: 0, date: "2026-12-23", description: "A luminous white stag follows a golden light through a moonlit forest pool." }],
        city: [{ id: "0026", run: 1, effort: "extra high", tokens: "~184.8K", compactions: 0, date: "2026-12-29", description: "A small robot with a screen for a face walks the rainy, overgrown streets of an empty city." }],
        mantion: [{ id: "0023", run: 1, effort: "extra high", tokens: "~170.5K", compactions: 0, date: "2026-12-28", description: "A mother's ghost climbs the stairs of her old house every midnight, searching for her child." }],
        freedom: [
          { id: "0024", run: 1, effort: "extra high", tokens: "~150.7K", compactions: 0, date: "2026-12-28", description: "A small ship with an orange sail crosses the ocean beneath a total eclipse." },
          { id: "0031", run: 2, effort: "extra high", tokens: "~152.6K", compactions: 0, date: "2026-12-30", description: "Glowing jellyfish drift through the deep sea and light up when you send them a pulse." },
        ],
      },
    },
    {
      id: "02",
      name: "Claude Opus 5.5",
      generations: {
        dragon: [{ id: "0002", run: 1, effort: "extra high", tokens: "~422.2K", compactions: 0, date: "2026-12-22", description: "A red dragon flies over green valleys and a river toward sunlit mountains." }],
        forest: [{ id: "0003", run: 1, effort: "extra high", tokens: "~298.8K", compactions: 0, date: "2026-12-22", description: "A stag's light falters in a dark clearing, until he rears up and brings the forest into bloom." }],
        city: [{ id: "0036", run: 1, effort: "extra high", tokens: "~745.9K", compactions: 1, date: "2026-12-31", description: "In a dark room of an abandoned city, a robot finds the glowing hologram of a family." }],
        mantion: [{ id: "0032", run: 1, effort: "extra high", tokens: "~510.5K", compactions: 1, date: "2026-12-30", description: "A wandering soul drifts through six rooms of a snowbound mansion to find its way home." }],
        freedom: [{ id: "0033", run: 1, effort: "high", tokens: "~213.5K", compactions: 0, date: "2026-12-30", description: "Giant jellyfish float over a twilight sea, past a drowned gate and beneath green auroras." }],
      },
    },
    {
      id: "03",
      name: "GPT-6.2 Sol",
      generations: {
        dragon: [{ id: "0014", run: 1, effort: "extra high", tokens: "~91.9K", compactions: 0, date: "2026-12-24", description: "A fireborn dragon crosses the cold, cloud-wrapped peaks of the Frostfang Range." }],
        forest: [{ id: "0010", run: 1, effort: "extra high", tokens: "~96.5K", compactions: 0, date: "2026-12-23", description: "A pale stag with golden antlers carries the moon's light through a flooded forest." }],
        city: [{ id: "0027", run: 1, effort: "extra high", tokens: "~113.1K", compactions: 0, date: "2026-12-29", description: "A small robot on tracks rolls through the rain in an empty city at night." }],
        mantion: [{ id: "0034", run: 1, effort: "extra high", tokens: "~109.2K", compactions: 0, date: "2026-12-30", description: "A lost soul follows the candles through a Gothic mansion to a bell, a portrait and a white rose." }],
        freedom: [{ id: "0025", run: 1, effort: "extra high", tokens: "~77.4K", compactions: 0, date: "2026-12-28", description: "A solar eclipse hangs over a dark volcanic sea, until the first light returns to the coast." }],
      },
    },
    {
      id: "04",
      name: "GPT-6 Sol",
      generations: {
        dragon: [{ id: "0011", run: 1, entry: "wyrm_dragon_threejs.html", date: "2026-12-23", description: "A jade-green dragon with bronze wings glides over snowy peaks and banks of cloud." }],
        forest: [{ id: "0012", run: 1, entry: "moon_stag_threejs.html", date: "2026-12-23", description: "A stag walks into a clearing of standing stones, where its antlers light up the forest." }],
        city: [{ id: "0035", run: 1, effort: "extra high", tokens: "~126.7K", date: "2026-12-30", description: "In a dark, rainy city, a round robot comes across the hologram of a family." }],
      },
    },
    {
      id: "05",
      name: "Muse Wonder",
      generations: {
        dragon: [{ id: "0013", run: 1, entry: "dragonflight.html", date: "2026-12-23", description: "A green dragon with red wings flies over a lake and pine forest at golden hour." }],
        forest: [{ id: "0018", run: 1, effort: "high", tokens: "~132.1K", date: "2026-12-27", description: "A stag with shining antlers stands among drifting lights in a pale night forest." }],
      },
    },
    {
      id: "06",
      name: "Grok 4.7",
      generations: {
        dragon: [{ id: "0004", run: 1, effort: "high", tokens: "~110.9K", date: "2026-12-22", description: "A dark dragon flies over jagged mountains under a hazy orange sky." }],
        forest: [{ id: "0019", run: 1, effort: "high", tokens: "~152.2K", date: "2026-12-27", description: "A blue stag with glowing antlers walks through a dark forest under the stars." }],
      },
    },
    {
      id: "07",
      name: "Grok 4.6",
      generations: {
        dragon: [{ id: "0005", run: 1, effort: "high", tokens: "~126.4K", date: "2026-12-22", description: "A pale dragon with crimson wings glides past the moon, trailing sparks through the night." }],
        forest: [{ id: "0020", run: 1, effort: "high", tokens: "~117.1K", date: "2026-12-27", description: "A stag's antlers light up beneath a full moon, like a crown above the dark forest." }],
      },
    },
    {
      id: "08",
      name: "Muse Glimmer 1.5",
      generations: {
        dragon: [{ id: "0015", run: 1, date: "2026-12-24", description: "A dark-scaled dragon flies between floating islands in the last light of the day." }],
        forest: [{ id: "0016", run: 1, tokens: "~92K", date: "2026-12-24", description: "A stag follows an old path past glowing mushrooms, until moonlight touches its antlers." }],
      },
    },
    {
      id: "09",
      name: "Composer 2.5",
      generations: {
        dragon: [{ id: "0006", run: 1, effort: "high", tokens: "~26.2K", date: "2026-12-22", description: "A red dragon flies through heavy clouds between dark mountains." }],
        forest: [{ id: "0007", run: 1, tokens: "~26.5K", date: "2026-12-22", description: "A stag with bright, glowing antlers moves through a dark, misty grove." }],
      },
    },
  ],
};
