# Release River plan for Mon Dec 21 (submit by Tue Dec 22, 12 PM PT)

Updated Mon Dec 21 morning (earlier versions Dec 12, 14, 16, 18 and 20).
Devpost closes Tue Dec 22 at 12 PM PT and says you can keep editing after
you submit, until the close (Devpost's Dec 15 mail). Your calendar has a
submit slot Tue at 10 AM.

Done already:
- ✓ Private repo chaehwankm/release-river holds this folder (Dec 20).
- ✓ New Atlassian API token made Dec 20 at 2:56 PM PT (Atlassian's mail).

Not seen yet: Confluence on the site and a first deploy.

## Today

Times are a guide, starting at 9 AM. Run Forge commands from the app folder.

| Time | Step | Minutes |
| --- | --- | --- |
| 9:00 | `forge logout`, `forge login` with your email and the new token, then `forge whoami` | 5 |
| 9:05 | Add Confluence on the free plan, make one space and one page (SETUP-FIXES.md, part 1). If it can't add the app, use `forge install --demo-site` at 9:40 instead | 10 |
| 9:15 | `forge create --template confluence-macro-ui-kit`, copy the repo's files over it, keep the `app.id` line it wrote, `npm install`, `npm run build:ui`. Commit the `app.id` change to the repo | 15 |
| 9:30 | `forge lint`, then `forge deploy` | 10 |
| 9:40 | `forge install` for Confluence, then `forge install -p jira` | 5 |
| 9:45 | On your page, type /Release River and check the river draws | 5 |
| 9:50 | In KAN, make a fix version with about 20 work items, some done, and pick it in the macro's settings | 20 |
| 10:10 | `forge deploy -e production`, then `forge install -e production` | 10 |
| 10:20 | Developer Console > your app > **Distribution** > **Edit**, set **Sharing**, pick Confluence and Jira, copy the installation link | 5 |
| 10:25 | Copy the App ID (the `app.id` value in manifest.yml) | 2 |
| 10:30 | Open the installation link from a second account and check the river shows | 15 |
| 11:00 | Record the short video (90-second script in DEVPOST-DRAFT.md), upload to YouTube as Public, check it plays signed out | 60 |
| 1:30 PM | Fill the Devpost form from DEVPOST-DRAFT.md: paste the link, App ID and video, answer your own questions, save | 45 |
| Evening | Submit on Devpost. You can still edit until Tue at noon | 10 |

**Tue Dec 22:** in your 10 AM slot, take a last look and make any edits.
Everything is final at 12 PM PT.

## If the deploy runs late

- **Past 12 PM today:** skip the second-account test and check the install
  link on your own site. Record shots 4 to 6 only (about 60 seconds).
- **Past 6 PM today:** fill and submit the form tonight with the link and
  App ID, then record and add the video Tue morning before 11 AM.
- **Still no deploy by Tue 9 AM:** Devpost needs a working app, an install
  link and a video, so the entry can't go in without them. Paste the error
  in the Release River task as soon as you hit it.

Never cut: real Jira data, the installation link with testing steps, the
App ID, a video that shows the app working, the Devpost form.

Already cut: dark mode, animation polish, version suggestions, hover beyond
the tooltip, the long video, the code shot. The AI release story stays off.
