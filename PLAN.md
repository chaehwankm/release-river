# Release River plan, Sun Dec 20 to Tue Dec 22 noon PT

Updated Sun Dec 20 (earlier versions Dec 12, 14, 16 and 18). Codegeist
closes Tue Dec 22 at 12 PM PT (Devpost's Dec 15 and Dec 19 mails). Your
calendar has a submit slot on Dec 22 at 10 AM.

Where things stand on Dec 20: your old API token ended Sat Dec 19 at
11:41 AM PT (Atlassian's Dec 17 mail), and there is no sign yet of a new
token, Confluence on the site, or a first deploy. Everything below starts
from that.

## Today in one sitting (about 1 hour 50 minutes)

Run every Forge command from inside the app folder.

| # | Step | Minutes |
| --- | --- | --- |
| 0 | Before any deploy: switch GitHub to busnowforver-png at Connect GitHub and add the Claude GitHub App there, then tell me in the Release River task. I'll make the private Release River repo and push this folder, so the code is saved before it goes to Atlassian | 5 |
| 1 | Make a new API token: open your Jira site yourself, profile picture > **Manage account** > **Security** > **Create and manage API tokens** > **Create API token with scopes**, app **Forge**, expiry 30 days or more. Copy it (SETUP-FIXES.md, part 3) | 5 |
| 2 | `forge logout`, then `forge login` with your email and the new token, then `forge whoami` to check | 3 |
| 3 | Add Confluence on the free plan, then make one space and one page (SETUP-FIXES.md, part 1). If it says it can't add the app, use `forge install --demo-site` in step 6 instead | 10 |
| 4 | `forge create --template confluence-macro-ui-kit`, copy this folder's files over it, keep the `app.id` line it wrote, then `npm install` and `npm run build:ui` (README, steps 1 to 3) | 15 |
| 5 | `forge lint`, then `forge deploy` | 10 |
| 6 | `forge install` for Confluence, then `forge install -p jira` on the same site | 5 |
| 7 | On your page, type /Release River and check that the river draws | 5 |
| 8 | In KAN, make a fix version with about 20 work items, some done, then pick it in the macro's settings | 20 |
| 9 | `forge deploy -e production`, then `forge install -e production` | 10 |
| 10 | Developer Console > your app > **Distribution** > **Edit**, set **Sharing**, pick Confluence and Jira, copy the installation link | 5 |
| 11 | Note the App ID: it's the `app.id` value in manifest.yml | 2 |
| 12 | Open the installation link from a second account and check the river shows | 15 |

If a step errors, SETUP-FIXES.md part 2 has the common fixes. Paste the
error in the Release River task if it isn't there.

## The two days after

| Day | Do | Done when |
| --- | --- | --- |
| Mon Dec 21 | Record the short video (shots 3 to 7 of the script in DEVPOST-DRAFT.md, about 90 seconds), upload to YouTube as Public. Then fill in the Devpost form from DEVPOST-DRAFT.md and save a draft | Video plays signed out; every required field saved |
| Tue Dec 22 | Last look, then submit in your 10 AM slot | Submitted before 12 PM PT |

## Already cut

Dark mode, animation polish, version suggestions in settings, hover details
beyond the tooltip, the second-site test (a second account instead), the
long video and its code shot.

Never cut: real Jira data, the installation link with testing steps, the
App ID, a video that shows the app working, the Devpost form.

If the app isn't deployed by the end of today, Monday morning goes to the
sitting above, Monday afternoon to the short video, and the form moves to
Tuesday morning before your 10 AM slot.

The AI release story stays off: Forge bills every AI token and Codegeist
gives no credits for it. The plain story covers the same need.
