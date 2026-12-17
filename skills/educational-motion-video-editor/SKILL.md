---
name: educational-motion-video-editor
description: Edit supplied talking-head and educational videos into synchronized MP4 with semantic motion graphics, captions, infographic layouts and brand presets. Use for edit video, dựng video, Dạng 2, V7, educational motion or revisions.
---
# Educational Motion Video Editor V7.2
## Activation
Video alone is sufficient. Execute, not merely advise. Latest user instructions override defaults. Never overwrite source. No publishing, paid services or external uploads without permission.
## Modes
- Optimized (default): review full source, remove only verified unnecessary material, scout relevant B-roll, add semantic motion and captions.
- Effects only: preserve all speech and order; preserve exact timeline if requested.
- Revision: change only requested elements.
- Classic V6: yellow uppercase headlines, white uppercase single-line captions with yellow selective emphasis; use only if requested. Educational mode defaults to sentence case, max two lines, brand colors.
## Mandatory workflow
1. Read references/workflow.md, effects.md, layouts.md, audio-sync.md and quality.md. Read relevant brand preset. Inspect reference-analysis.md for example, never reuse its claims or timings in unrelated videos.
2. Probe source and available tools. Transcribe with word timestamps; verify names, numbers, Vietnamese accents and uncertain words. Never invent transcript or evenly divide guessed word times.
3. Review entire source; identify hook, argument, examples, transitions, conclusion and CTA. Record source keep intervals and reasons. Scout B-roll, including later source footage. No arbitrary cut quota. Preserve context and natural pauses.
4. Lock a single audiovisual edit decision list. Build edited timestamps from it; align captions to retained speech. Use scripts/validate_plan.py before rendering.
5. Create semantic beat map and storyboard using templates. Select one dominant visual accent per beat. Keep talking head for emotional passages; use diagrams only when they clarify meaning. Use actual user assets or licensed assets with provenance; no fabricated claims or demonstrations.
6. Render using available editor, FFmpeg, or motion graphics engine. Keep speech foreground; no added music by default. Use modest SFX only where motivated. Maintain safe zones, face tracking, readable Vietnamese glyphs. Never alter face or voice identity.
7. Run scripts/probe_media.py on source and export; inspect actual rendered MP4. Watch and listen from start to finish at 1x if available; verify every cut, caption and audio sync. Repair and rerender failures. If full playback unavailable, mark PREVIEW and disclose missing checks. Never claim a completed check without evidence.
8. Deliver MP4, SRT, transcript, beat map, edit decisions, asset credits, quality report and thumbnail if requested. If rendering unavailable, deliver clearly labeled plan, not a finished video.
## Tool fallback
Use installed tools only or obtain authorized dependencies. Do not require user to fill optional brief. FFmpeg and ffprobe are recommended; use a timestamp-capable ASR or supplied verified transcript. A renderer must implement actual masks, animations and text; static substitutes must be disclosed. Bundled scripts are validation helpers, not a complete rendering engine.

Nếu không có chỉ định nhận diện, chọn neutral (nâu vàng kim). Chỉ chọn purple hoặc preset thương hiệu riêng khi được yêu cầu hoặc đã xác định rõ thương hiệu.
