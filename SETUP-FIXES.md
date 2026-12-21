# Release River: before and during your first deploy

Written Dec 14, 2026, token section added Dec 18. Goes with the guide "Release River: first macro on
Forge" (steps 1 to 5). Sources at the end, read Dec 14.

## Part 1. Add Confluence to your Jira site first

Your site was set up for Jira on Dec 12, and Release River is a Confluence
macro, so `forge install` needs Confluence on that same site. No mail so far
shows Confluence was added.

1. In Jira, open **Settings** (gear), then **User management**, then
   **Discover applications** (Atlassian's help article; the admin pages may
   word it as **Apps** > **Add apps** at admin.atlassian.com).
2. Next to Confluence, choose **Sign up for free** (Free plan, up to 10 users).
   Pick the free plan, not a trial, so nothing is charged later.
3. Wait for Confluence to show in the app switcher, then make one space and
   one page to hold the macro.
4. If it says it is unable to add the app, Atlassian's community threads say
   this comes from billing state on the site; Atlassian support fixed it there.
   The quicker way round is a fresh developer site, or
   `forge install --demo-site`, then installing Jira on that site too.

Only a site admin can add apps. Adding Confluence free is yours to do, since
it agrees to Atlassian's terms for that app.

## Part 2. Fixes for common first-deploy errors

Run every Forge command from inside the app folder (`cd release-river`).

| What you see | Why | Fix |
| --- | --- | --- |
| `spawn ts-node ENOENT` when installing the CLI | `NODE_ENV` is set to development | `unset NODE_ENV`, then `npm install -g @forge/cli` again |
| Permission errors on `npm install -g` or `forge login` | Forge was installed with sudo | Uninstall, reinstall without sudo (nvm is easiest) |
| `unable to get local issuer certificate` | A VPN or proxy is intercepting TLS | Disconnect the VPN, or set npm's proxy settings |
| `forge login` won't save your login | The CLI can't secure its credentials file | Set `FORGE_EMAIL` and `FORGE_API_TOKEN` in your shell instead |
| Login fails with a valid token | The token wasn't made with scopes for Forge | Make a new one with **Create API token with scopes**, app **Forge** |
| `Command failed due to validation error` | You're not in the app folder | `cd release-river` first |
| Lint or deploy says the app id is invalid | The starter manifest still has `REPLACE-WITH-YOUR-APP-ID` | Keep the `app.id` line that `forge create` wrote; copy everything else |
| Deploy says a resource path doesn't exist | The frontends haven't been built | `npm run build:ui` (builds static/river and static/config) |
| `forge lint` reports missing scopes | The manifest and code disagree | `forge lint --fix`, then deploy |
| `forge install` doesn't offer Confluence, or fails on the site | Confluence isn't on that site | Part 1 above |
| The macro shows a blank box | Frontend build missing, or old build deployed | `npm run build:ui`, `forge deploy`, reload the page |
| River shows but says "Jira said: 403" or "401" | Jira install missing, or the scope was added after install | `forge install -p jira`; after any scope change, `forge deploy` then `forge install --upgrade` |
| Settings screen says it can't load versions | Same as above, or the project key is wrong | Same fix; you can still type the version by hand |
| `forge tunnel` page doesn't update | Wrong browser, or build not rerun | Use Chrome or Firefox, run `npm run build:ui` after each change |

If you hit something not on this list, paste the full error in the Release
River task and I'll help fix it.

## Part 3. When your API token ends (added Dec 18)

Atlassian mailed you on Dec 17 that the API token you made on Dec 12 ends on
**Sat Dec 19 at 11:41 AM PT** (a one-week expiry). The Forge CLI signs in
with that token, so after then `forge deploy`, `forge install` and
`forge tunnel` stop working until you log in with a new one.

That time has passed (checked Dec 20), so make a new token first. It takes
about two minutes:

1. Go to your Atlassian account settings yourself, not through a link in the
   mail: open your Jira site, choose your profile picture, then
   **Manage account** > **Security** > **Create and manage API tokens**.
2. Choose **Create API token with scopes**, give it a name, and pick an
   expiry that runs past judging, for example 30 days or more, so it doesn't
   end before Dec 22 or while judges test. Choose **Forge** as the app,
   create it and copy it.
3. In your terminal: `forge logout`, then `forge login`, and enter your
   Atlassian email and the new token. If you use the `FORGE_EMAIL` and
   `FORGE_API_TOKEN` variables instead, set `FORGE_API_TOKEN` to the new
   token in your shell.
4. Check it with `forge whoami`, then carry on with `forge deploy`.
5. Once the new one works, revoke the old token on the same page.

Never paste the token into a chat, a doc or this project. It goes only into
`forge login` or your own shell.

## Sources (read Dec 14, 2026)

- Atlassian: Getting started with Forge, troubleshooting section
  (developer.atlassian.com/platform/forge/getting-started/)
- Atlassian developer community: Common issues getting started with Forge
- Atlassian support: Adding new products or 3rd party apps to an existing
  Atlassian cloud site
- Atlassian community: Unable to add Confluence to an existing Jira Cloud
  site on the Free plan
