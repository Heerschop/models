# models

Side-by-side comparison of AI coding models. Each model gets the same prompt with no extra instructions; the generated projects are stored and reviewed against each other. Every dragon run used high effort.

Generations live under `generations/<model>/<prompt>/`. Each folder has a `README.md` with the command to serve and open the scene. When a `usage-report.png` is present, it is a context-window snapshot for that run (context size, tokens used, and window fill), not billed cost.

## Dragon usage

| Model | Effort | Context size | Tokens used | Window fill | Conversation |
| --- | --- | --- | --- | --- | --- |
| composer-2.5 | high | 200K | ~26.2K | 13% | 42 messages, ~12.3K |
| grok-4.6 | high | 256K | ~126.4K | 49% | 388 messages, ~110.2K |
| grok-4.7 | high | 500K | ~110.9K | 22% | 403 messages, ~95.1K |
| opus-5.6 | high | - | - | - | - |

## Dragon prompt

```text
Create a cinematic, fully animated 3D dragon in Three.js, flying through an immersive environment. Use realistic wing movement, smooth flight physics, detailed textures, dynamic camera movement, beautiful cinematic lighting and make the scene visually stunning.
```

## Forest prompt

```text
Create a cinematic 3D scene in Three.js featuring a moon stag with glowing antlers moving through a magical forest. Bring the stag to life with expressive motion, and use lighting and camerawork to tell a short visual story. Make it visually stunning, with one unforgettable cinematic moment. The scenery, mood, and choreography are yours to invent.
```
