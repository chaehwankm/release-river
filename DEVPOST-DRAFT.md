# Release River: Devpost submission draft

Drafted Dec 16, 2026, from Devpost's Dec 15 checklist mail and the
Codegeist 2026 rules page. Nothing here has been submitted. Fill the
[brackets] once the app is deployed. Only claim what you have seen working.

## What Devpost asks for, and where it comes from

| Item | Status on Dec 16 | Comes from |
| --- | --- | --- |
| Forge app that uses an Atlassian product | Code ready, not deployed | Your first `forge deploy` |
| Demo video under 5 minutes, public on YouTube | Script below | Needs the app running |
| Installation link with testing steps | Testing steps below | Production deploy + Distribution page |
| App ID from the Developer Console | Not yet | Made by `forge create` |
| Description and how it meets the Forge requirement | Draft below | |
| Category with a short explanation | Draft below | |
| Project start date, Forge feedback, AI tools questions, survey, eligibility boxes | Yours to answer on the form | |

Judging is 20% each: technical implementation, design, potential impact,
innovation, presentation (rules page). The rules ask for a working app,
"not a shallow wrapper or single hardcoded demo path", so the video and the
testing steps should show real Jira data, not only the sample river.

---

## Project name

Release River

## Tagline (one line)

See a release at a glance: every Jira issue in a fix version is a stream
flowing into the river, right on your Confluence page.

## Description

**The problem.** Release pages in Confluence go stale the moment they are
written. Anyone who wants to know how close a release is has to open Jira,
build a filter and count. Product managers, support and leadership mostly
just want to know: how far along is it, what landed, and what is still open?

**What it does.** Release River is a Confluence macro. Add it to any page,
pick a Jira project and a fix version, and it draws that release as a river:

- Each issue in the fix version is a stream, coloured by type (story, bug,
  task).
- Done issues have reached the river and widen it; open issues are dashed
  and still flowing in.
- The lake at the end shows the version and how many issues are in.
- A short release story under the river says how far along it is, what
  landed most recently and what is still open.
- It reads Jira as the person viewing the page, so people only see issues
  they are allowed to see in Jira.

**How it's built.**

- Forge Custom UI macro for Confluence (React + Vite), drawn as an SVG.
- Jira is an optional second product on the same site: the macro reads the
  fix version with `requestJira` through the Jira search API
  (`/rest/api/3/search/jql`) with the `read:jira-work` scope.
- A macro settings screen (Forge macro config) lets you type a project key
  and suggests that project's fix versions from Jira.
- A Forge resolver function builds the release story from the issue counts.

**How it meets the Forge requirement.** Release River is a Forge app that
runs inside Confluence as a macro and integrates with Jira on the same site
through Forge's cross-product support.

**What's next.** [Only keep what you plan: a story written with Forge LLMs,
several fix versions side by side, a timeline mode.]

## Category

**Apps for Software Teams.** Release River gives everyone around a software
team release awareness without leaving Confluence: the state of a fix
version, live from Jira, on the page where the release is discussed.

Bonus prizes: none. [The Rovo agent, MCP, Teamwork Graph and Marketplace
prizes each need extra modules or a listing that Release River doesn't have.]

## Built during the submission period?

Yes. All code was written from Dec 10, 2026. [Change if you started earlier.]

---

## Testing instructions (for judges)

**Installation link:** [paste the link from Developer Console > your app >
Distribution]
**App ID:** [paste from Developer Console]

You need an Atlassian cloud site where you are a site admin, with
**Confluence** and **Jira** (both free plans work).

1. Open the installation link, choose your site and **Confluence**, and
   approve the permissions.
2. Install the app on **Jira** on the same site too, so it can read issues.
   [Confirm after your own install test how the link offers the second
   product, and reword this step to match.]
3. In Jira, open any project and make sure it has a fix version with a few
   work items in it, some done and some not. To make one: project
   **Releases** > **Create version**, then set **Fix versions** on a few work
   items and move some to Done.
4. In Confluence, edit any page, type `/Release River` and insert the macro.
   You'll see a sample release first.
5. Select the macro in the editor and open its settings (the edit option on the macro), type the Jira
   project key, pick the fix version from the list, and save.
6. Publish the page. The river now shows that fix version: one stream per
   work item, done ones joining the river, open ones dashed, with a short
   release story underneath.
7. Move another work item to Done in Jira and reload the page: its stream
   joins the river and the count in the lake goes up.

If Jira can't be read, the macro keeps the sample river and shows the error
under it, so the page never breaks.

---

## Demo video script (target 2:30, limit 5:00)

Record at 1080p with your own Confluence and Jira site. Speak over each shot.

| # | Time | Screen | Say |
| --- | --- | --- | --- |
| 1 | 0:00-0:15 | A plain Confluence release page with a bullet list | "Release pages go stale the moment they're written. To know how close a release is, you open Jira and count." |
| 2 | 0:15-0:30 | Title card: Release River | "Release River puts the live state of a release right on the page, as a river." |
| 3 | 0:30-0:55 | Edit the page, type /Release River, insert it; the sample river appears | "It's a Forge macro for Confluence. Insert it and you get a sample right away." |
| 4 | 0:55-1:20 | Open the settings, type the project key, pick a fix version from the list, save | "Point it at a Jira project and a fix version. It suggests versions straight from Jira." |
| 5 | 1:20-1:50 | The real river; hover a stream to show its key and summary; zoom on the lake count | "Each work item is a stream. Done ones have reached the river and widen it. Open ones are still flowing in. The lake shows how many are in." |
| 6 | 1:50-2:05 | The release story under the river | "Underneath, a short release story: how far along, what landed last, what's still open." |
| 7 | 2:05-2:25 | Split screen: move a work item to Done in Jira, reload Confluence, the stream joins | "It's live. Finish an issue in Jira and it joins the river." |
| 8 | 2:25-2:40 | Quick look at the code: manifest with the macro and Jira scope | "Built on Forge Custom UI, reading Jira as the viewer, so people only see what they're allowed to see." |
| 9 | 2:40-2:50 | End card: Release River, Apps for Software Teams | "Release River. See your release at a glance." |

Before uploading: check it plays signed out, set it to Public, and keep it
under 5 minutes.
