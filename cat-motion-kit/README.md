# Cat Motion Kit

17 states, 82 PNG frames, 256 × 256 RGBA. Frames extracted from the illustrated reference poster; transparency is estimated, not hand-retouched. Original sprite resolution is low; upscaling does not restore detail. Some frames may contain motion marks, pale background remnants or cropped edges. Alert and run have 5 and 7 visible frames respectively, rather than the printed counts.

## Quick start
Unzip, upload the entire folder to your coding tool. Serve with `python -m http.server 8000` from this folder and open http://localhost:8000. Demo uses vanilla JS modules.

## Animation guide
Use manifest.json as source of truth. Render one frame at a time, fixed 256px canvas, preload all frames, cancel previous timer on state change. Non-loop states return to idle (or tail while hovered). Click overrides hover. For production, prioritize application events over idle timers. Reduced motion: show first frame only.

| State | Suggested trigger | Frames | FPS | Loop |
|---|---|---:|---:|---|
| idle | Default | 4 | 5 | True |
| blink | Idle timer | 4 | 5 | False |
| wink | Hover greeting | 4 | 5 | False |
| happy | Success | 4 | 5 | False |
| excited | Milestone | 6 | 5 | False |
| surprised | Unexpected event | 4 | 5 | False |
| curious | Hover | 4 | 5 | False |
| alert | Notification | 5 | 5 | False |
| thinking | Loading | 4 | 5 | False |
| stretch | After inactivity | 4 | 5 | False |
| yawn | Inactivity | 4 | 5 | False |
| sleep | Long inactivity | 4 | 5 | True |
| walk | Navigation | 8 | 8 | True |
| run | Fast navigation | 7 | 8 | True |
| jump | Click | 6 | 8 | False |
| roll | Double click | 6 | 8 | False |
| tail | Hover | 4 | 5 | True |

## Prompt for vibe coding tool
Integrate this cat asset kit into my website. Read manifest.json and use the PNG frames, not reference.png. Create a reusable CatMascot component with play(state), preload, cleanup on unmount, and reduced-motion support. Default idle; blink periodically; hover tail; click jump; success happy; milestone excited; loading thinking; notification alert. Return to idle after one-shot animations. For walk/run, animate position separately using CSS transforms. Use the provided demo as a starting point; adapt other suggested triggers to the application.

Custom trigger in demo: `window.dispatchEvent(new CustomEvent('cat:motion', {detail:'happy'}))`.
