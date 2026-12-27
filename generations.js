// The gallery's content. To add a generation:
//
//   1. Put the scene in generations/<model>/<prompt>/
//   2. Add a 16:9 screenshot there named thumbnail.jpg (about 960x540)
//   3. Add an entry to `generations` below
//
// Required: model, prompt (both match the folder names).
// Optional: effort, context, tokens, conversation, date,
//           entry (default "index.html"), thumbnail (default "thumbnail.jpg").
//
// Models appear in the order they are first listed here, best to worst by LMArena WebDev score (23 Dec 2026).
// GPT-6, Muse Glimmer 1.5 and Composer 2.5 have no score there, so their places are estimates.
// A prompt without generations stays hidden.

window.GALLERY = {
  prompts: [
    {
      id: "dragon",
      title: "Dragon",
      text: "Create a cinematic, fully animated 3D dragon in Three.js, flying through an immersive environment. Use realistic wing movement, smooth flight physics, detailed textures, dynamic camera movement, beautiful cinematic lighting and make the scene visually stunning.",
    },
    {
      id: "forest",
      title: "Forest",
      text: "Create a cinematic 3D scene in Three.js featuring a moon stag with glowing antlers moving through a magical forest. Bring the stag to life with expressive motion, and use lighting and camerawork to tell a short visual story. Make it visually stunning, with one unforgettable cinematic moment. The scenery, mood, and choreography are yours to invent.",
    },
  ],

  generations: [
    { model: "Claude Opus 5.6", prompt: "dragon", effort: "high", entry: "Dragon flight.html", date: "2026-12-22" },
    { model: "GPT-6.3 Astra", prompt: "dragon", date: "2026-12-23" },
    { model: "Claude Opus 5.5", prompt: "dragon", effort: "extra high", context: "1.0M", tokens: "~422.2K", date: "2026-12-22" },
    { model: "GPT-6.2 Sol", prompt: "dragon", effort: "extra high", context: "475K", tokens: "~91.9K", date: "2026-12-24" },
    { model: "GPT-6", prompt: "dragon", entry: "wyrm_dragon_threejs.html", date: "2026-12-23" },
    { model: "Muse Wonder", prompt: "dragon", entry: "dragonflight.html", date: "2026-12-23" },
    { model: "Grok 4.7", prompt: "dragon", effort: "high", context: "500K", tokens: "~110.9K", conversation: "403 messages, ~95.1K", date: "2026-12-22" },
    { model: "Grok 4.6", prompt: "dragon", effort: "high", context: "256K", tokens: "~126.4K", conversation: "388 messages, ~110.2K", date: "2026-12-22" },
    { model: "Muse Glimmer 1.5", prompt: "dragon", context: "131K", date: "2026-12-24" },
    { model: "Composer 2.5", prompt: "dragon", effort: "high", context: "200K", tokens: "~26.2K", conversation: "42 messages, ~12.3K", date: "2026-12-22" },
    { model: "Claude Opus 5.6", prompt: "forest", effort: "extra high", context: "400K", tokens: "~125.2K", date: "2026-12-22" },
    { model: "GPT-6.3 Astra", prompt: "forest", effort: "extra high", context: "258K", tokens: "~168.7K", date: "2026-12-23" },
    { model: "Claude Opus 5.5", prompt: "forest", effort: "extra high", context: "1.0M", tokens: "~298.8K", date: "2026-12-22" },
    { model: "GPT-6.2 Sol", prompt: "forest", context: "475K", tokens: "~96.5K", date: "2026-12-23" },
    { model: "GPT-6", prompt: "forest", entry: "moon_stag_threejs.html", date: "2026-12-23" },
    { model: "Muse Wonder", prompt: "forest", effort: "high", context: "256K", tokens: "~132.1K", date: "2026-12-27" },
    { model: "Grok 4.7", prompt: "forest", effort: "high", context: "256K", tokens: "~152.2K", date: "2026-12-27" },
    { model: "Grok 4.6", prompt: "forest", effort: "high", context: "256K", tokens: "~117.1K", date: "2026-12-27" },
    { model: "Muse Glimmer 1.5", prompt: "forest", context: "131K", tokens: "~92K", date: "2026-12-24" },
    { model: "Composer 2.5", prompt: "forest", context: "200K", tokens: "~26.5K", date: "2026-12-22" },
  ],
};
