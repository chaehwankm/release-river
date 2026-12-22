# Release River plan for Tue Dec 22 (Devpost closes at 12 PM PT)

Updated Mon Dec 21, 7:30 PM PT. Devpost closes Tue Dec 22 at 12 PM PT, and
you can keep editing after you submit until then (Devpost's Dec 15 mail).
Your calendar has a submit slot Tue at 10 AM.

Done:
- ✓ Private repo chaehwankm/release-river (Dec 20)
- ✓ New API token (Dec 20) and Forge signed in (step 1, Dec 21, 1:07 PM)
- ✓ Confluence added to your site (step 2, Dec 21, 1:25 PM)

Not seen yet: the app ID in the repo (manifest.yml still has the
placeholder), and a deploy.

## Tonight, if you can (about 40 minutes)

Steps 3 to 5 below. Finishing them tonight leaves Tuesday morning for the
video and the form.

## Tuesday morning

Run Forge commands inside the release-river folder.

| Time | Step | Minutes |
| --- | --- | --- |
| 7:30 | **Step 3:** `forge register` (name it Release River), `npm install`, `npm run build:ui`, then commit and push manifest.yml | 15 |
| 7:45 | **Step 4:** `forge lint`, then `forge deploy` | 10 |
| 7:55 | **Step 5:** `forge install` for Confluence, then `forge install -p jira` | 5 |
| 8:00 | In KAN, create the version v1.0 AI Assist and import sample-data/kan-ai-assist.csv (20 work items). Fix any statuses the import missed: 11 Done, 4 In progress | 20 |
| 8:20 | Insert /Release River on your page, open its settings, type KAN, pick v1.0 AI Assist, check the river and story | 10 |
| 8:30 | `forge deploy -e production`, `forge install -e production`, then Developer Console > your app > **Distribution** > **Edit** > **Sharing**, copy the installation link. Copy the App ID from manifest.yml | 15 |
| 8:45 | Film the five shots from the Release River video storyboard, upload to YouTube as Public, check it plays signed out | 45 |
| 9:30 | Fill the Devpost form from DEVPOST-DRAFT.md and paste the link, App ID and video | 30 |
| 10:00 | Submit in your calendar slot | 10 |
| 10:10 to 12:00 | Buffer: open the entry signed out, check the video and link, fix anything | |

## If the deploy fails

- **Still failing at 9:00:** paste the error in the Release River task. Skip
  the CSV import and make 5 work items by hand in v1.0 AI Assist instead.
- **Working by 9:30 but late:** film shots B to D only (about 60 seconds),
  skip the second-account check, and submit by 11:00.
- **Still no deploy at 10:30:** Devpost needs a working app, an install link
  and a video. Whether to submit without them is your call. Submit by 11:30
  either way, so a slow form doesn't miss noon.

Never cut: real Jira data read live by the macro, the installation link
with testing steps, the App ID, a video that shows the app working, the
Devpost form.
