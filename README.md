# Odin & Solaire

[Watch the series](https://ryanbow230.com/odin-and-solaire/) · [Episode data](series.json) · [Cat Benchmarks](https://ryanbow230.com/cat-benchmarks/)

Two real cats, one sleeping human and an increasingly unreliable sense of scale. This is Ryan Bowen’s production diary for an AI-assisted anime series. Each episode records the tools, decisions and retakes behind the finished film.

[![Odin and Solaire](episodes/01/poster.jpg)](https://ryanbow230.com/odin-and-solaire/)

| Episode | Date | Length | Models | Final cut |
| --- | --- | --- | --- | --- |
| [01 · What are cats up to whilst you're sleeping.](episodes/01/) | 2026-12-18 | 1:35 | Kling Image 4.0 · Kling Video 4.5 Preview | v12 |

## Character sheets

Each sheet combines a portrait, two action or scale references and continuity notes from the approved film.

- [Odin](characters/odin.jpg) — Tuxedo coat, black nose, white paws. Compare the wink with the leap out of his pod.
- [Solaire](characters/solaire.jpg) — Black coat and round golden eyes. The lower door panel gives a reference for his size.
- [Pigeon](characters/pigeon.jpg) — Slate wings, iridescent neck and an orange eye. Keep the stare deadpan.
- [Ryan](characters/ryan.jpg) — Long chestnut hair, full beard and a black hoodie. Keep the face free of glasses.

## Keeping the record

The version numbers describe edits made during production. The archive keeps one frame and one note per cut, plus the final film. The model names document what was used. The edits are not independent model tests.

To add an episode, create a numbered folder under episodes, prepend an entry to series.json and run `node build.js`. The build checks the chapter times and episode assets and regenerates the site and readmes. Commit the outputs with the new episode. GitHub Pages serves the root of main, with shared styles from ryanbow230.com.

Only the finished animation, selected animated frames, captions, production notes, timeline and selected prompt are published. Original photos, reference videos and service logs stay private.
