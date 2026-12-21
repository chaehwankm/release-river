# Release River (Codegeist 2026)

A Forge Custom UI macro for Confluence that draws a release as a river.
Each Jira issue in the fix version is a stream: done issues reach the river
and widen it, open ones are dashed and still on their way. The lake at the
right end is the release.

Starter code, Dec 10; config screen added Dec 12; plain release story added Dec 14.
Both frontends build with Vite 8 / React 19. Not yet deployed to Forge.

## Layout
- manifest.yml: macro module, Custom UI resource, read:jira-work scope, Jira optional
- src/index.js: resolver with a 'story' call that returns the plain release story
- src/story.js: plain release story built from the issue counts (free, no AI)
- src/story-llm.js: optional AI story with Forge LLMs, NOT wired in (billed per token, see PLAN.md)
- static/river: React + Vite frontend (npm run build -> static/river/build)
  - src/River.jsx draws the river, src/sampleRelease.js is placeholder data
  - src/jira.js reads one fix version through /rest/api/3/search/jql
- static/config: macro settings screen (project key + fix version, suggests versions from Jira)
- PLAN.md: day-by-day plan to Dec 22, with a cut list
- SETUP-FIXES.md: adding Confluence to your Jira site, and fixes for first-deploy errors
- DEVPOST-DRAFT.md: Devpost description, category note, testing steps for judges, demo video script

## Run it
0. Make sure your site has Confluence as well as Jira (SETUP-FIXES.md, part 1)
1. forge create --template confluence-macro-ui-kit (gets you an app id)
2. Copy these files over the generated ones, keep your app.id line, delete src/frontend
3. npm install; npm run build:ui (builds static/river and static/config)
4. forge lint, forge deploy, forge install
5. In a Confluence page type /Release River
