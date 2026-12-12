# Feature map

Shared vocabulary between whoever asks for a change and the agent that makes it.
Update the row in the same change that alters the behavior. Run the app with
`npm run dev` and check at `http://localhost:3000` (or the port in use).

| Feature | User entry point | Observable behavior | Code | Verification |
| :--- | :--- | :--- | :--- | :--- |
| Lesson board | Open `/` | The selected lesson renders as hand-drawn nodes and edges; the board is not draggable | `src/components/board.tsx`, `src/components/rough/` | `npm run typecheck`; open `/` and screenshot the board |
| Step-by-step reveal | `ArrowRight`/`Space` next, `ArrowLeft` back, `Home` first, `End` last; step buttons | Nodes and edges with `step` ≤ current step are visible; keys are ignored while typing in a field | `src/components/chrome/step-controls.tsx`, `data.step` in `src/lessons/` | Press each key in the browser; compare visible nodes with the lesson's `step` values |
| Lesson menu | Menu button; `Escape` closes | Lists lessons from the registry and switches the board | `src/components/chrome/aulas-menu.tsx`, `src/lessons/index.ts` | Switch between both lessons and screenshot each |
| Themes | Theme choice in the lesson menu | `giz`, `estudio`, `readme`; the choice survives reload through `localStorage["lousa-tema"]` | `src/app/layout.tsx` (init script), `src/components/board.tsx`, `src/app/globals.css` | Pick each theme, reload, confirm it persists |
| Freehand drawing | Toolbar or keys `V` navigate, `P` pencil, `R` rectangle, `T` text, `E` eraser | Strokes drawn with `perfect-freehand`; text commits on `Enter`, cancels on `Escape`. Known limit: drawings use screen coordinates and do not follow pan/zoom | `src/components/draw/` | Draw one item with each tool, then erase it |
| Lesson content | Files in `src/lessons/` | Each lesson is typed by `src/types/lesson.ts` | `src/lessons/*.ts` | `npm run typecheck && npm run build` |
