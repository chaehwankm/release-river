# Sample data: v1.0 AI Assist (made up)

A 20-item fix version for KAN, themed on AI integrations, for demoing
Release River with data that models a future release. It is not from any
real Jira site.

- kan-ai-assist.csv: Summary, Issue Type, Status, Fix Version, ready for a
  Jira CSV import into KAN. Jira assigns the real keys.
- Expected result: 11 of 20 done (55%), 4 in progress, 5 to do. Release
  story: "v1.0 AI Assist is 55% of the way there: 11 of 20 issues are done.
  ... Still flowing in: 4 stories, 3 bugs and 2 tasks."

Create these as real work items so the macro reads them live from Jira.
The macro has no hardcoded data path, and the Codegeist rules ask for a
working app, not a single hardcoded demo path.
