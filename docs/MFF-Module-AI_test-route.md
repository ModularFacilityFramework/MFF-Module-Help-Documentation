# AI module: the test route (asking the live AI from the server)

AI module 0.1.173 and later. Code: `backend/routes/testRoutes.js`.

For the coordinating session and developers: ask the live AI one question as an administrator or developer, and read the answer with everything it used, without a browser.

## Token

The route takes only core's service token for the service `ai-test` and the module `ai`, issued for the server itself (`--from local`). Run this once, from core's repository root, after the AI module 0.1.173 is installed (manifest `serviceRoutes` entry `/test`):

    node App_backend/install/service-token.js issue --service ai-test --module ai --out <token file> --from local

The token is written only to that new file, readable by its owner alone, and never printed. Revoke it with `service-token.js revoke --id N` (`list` shows the id). Nucleo's token (service `nucleo`) does not open this route, and this token opens no other route.

## Call

`POST http://127.0.0.1:<BACKEND_PORT><API_BASE_PATH>/ai/test/ask`, straight to the backend port (a web server proxy in between is refused), with `Authorization: Bearer <token>` and the JSON body:

| Field | |
|---|---|
| `question` | the question, as typed in the chat (a `/command` starts that skill) |
| `asUser` | the MFF username of an existing administrator or developer account; anyone else is refused (403) |
| `think` | optional, `false` to answer without thinking (as the chat's switch) |
| `chatId` | optional, a test chat from an earlier answer: the question is a follow-up in it |

The question goes through the normal chat path for that person: the same model, tools, skills, Setup switches, guard, scope check, output scan and per-person access, the same limits and queue. The chat is saved in that person's chat list, titled "Test: ..." and marked `"test": true` in its `chat.json`.

The answer comes when the AI has finished, up to 20 minutes later:

    { chatId, asUser, level, status, error, answer, notices, ask, skills,
      tools: [{ tool, args, ok, result, toolResultCutFrom?, modelGotFirst?, refusedBeforeTool? }],
      model, keyword, usage, timings: { totalMs, answerMs, queueMs, firstTokenMs, reasoningMs, safetyMs },
      versions: { ai, cryoem } }

- `tools`: every tool use in order, with the arguments, ok or error, and the tool's full result. `toolResultCutFrom` is the result's length when the tool's own limit cut it. `modelGotFirst` is the number of characters the model was given when the answer had no more room. `refusedBeforeTool` marks a use refused before the tool ran (for example a skill to read first, or the limit of tool uses).
- `skills`: the skills the answer loaded or was started with.
- Errors: `{ error: { code, message } }` with 400 (no question, bad asUser, not a test chat), 401 (not the ai-test token), 403 (not an administrator or developer, or not from the server itself), 409 (that chat is still answering), 413 (question too long), 429 (that person's limits), 503 (the AI is not ready, or the queue is full).

## Live session check

`POST <api>/ai/test/live` `{ asUser, skill?, mode? }` (ai 0.1.178), same ai-test service token, from the server
itself: opens a live session of `skill` (default `trackball-calibration`) as `asUser`, exactly as an instrument opens
one, and closes it at once: no turn, no frame, no instrument action. `asUser` must be an existing administrator or
developer. Answer: `{ ok: true, asUser, level, skill, mode, model, actions, deadline_s, thinking, opened_and_closed }`,
or `{ ok: false, asUser, level, skill, mode, status, code, message }` with the code the instrument would get (for
example `no_skill`, `model_unavailable`, `busy`). `mode` is only echoed (live sessions have no mode).
