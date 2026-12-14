---
title: 'Job Search with Help From Claude'
summary: 'How to leverage scheduled tasks to have Claude help with hunting for job listings'
date: 2026-12-14T17:48:23Z
kind: release
tags: [AI, Job Search]
notes:
    learned:
     - Leveraging AI in helping find job listings
---

## Background

This whole adventure stemmed from trying to help someone out with their job search with some light automation for their search. It was kind of the most I could do without actually applying for jobs on their behalf. I also didn't want to fully automate the process because I feel like there should be some user agency in what they choose and choose not to apply for. The following was developed over a bunch of back and forth with them and Claude to zero in on something useful.

## Pre-requesites

These are a few things you will need to setup beforehand to get things to work as best as possible "out of the box":

- You'll need Claude Destop installed, on a computer of your choice, that would be **ON** for the time period you select for the task.
- Google Chrome with Claude Chrome Plugin Extension installed. This is how Claude will be building the list for you.
  - You will need to be signed in to LinkedIn and any other job site you want it to search through for listings.
- You will also need to upload your resume to Claude in the setup process so it can have an idea for what you are qualified for and what it should search for

> Side Note: You can upload your resume beforehand and ask Claude to grill you on everything in there to have it remake it with better answers and descriptions of the work that you did while at previous jobs. I ran this process for myself and it spit back like 30 questions drilling into my experience and projects that I worked on to add better details for what could be surfaced in the resume.

## Getting Things Setup

1. After getting things setup from above, you'll take the prompt and your resume and paste/add them to a new chat.
   1. The prompt should be setup in such a way that Claude will ask you for the required fields needed for being able to search, so just follow along with what it askes. Some of the questions it should ask to start with are:
       - From your resume, here's what I'd search for. Is this right?
            >
            > Background: Marketing coordinator, 3 years in B2B SaaS, uses HubSpot and Salesforce\
            > Target roles: Marketing Coordinator, Marketing Specialist, Marketing Associate\
            > Search center: Austin, TX (from your address)
            >
            > Anything to add, or any roles to rule out?
       - Location and job types
            > How far from Austin should I search, and should I include remote jobs? Are there any areas to leave out? Should I skip temp, contract or part-time jobs?
       - Pay and requirements
            > What's your minimum pay? Should jobs that don't list a salary be included but flagged, or left out? Do you have a security clearance or any other requirement I should filter on?
   2. You will also be asked you where you want to store the results. By default, it will leverage Claude Docs since its just a built in thing, but there are other options available that you can setup. Claude is smart enough to be able to walk you though them.
   3. You will also be asked to confirm the scheduled task and if you want to run an intial baseline at the time of setup. It should help you get a better idea of the work that it would be doing and the output that the results will come in.
      1. Note: You can always ask it to change the given results. You can ask it "Have X postings be in a different tab", or "Update the search to also include X open positions". Its a very non-rigid structure.
2. After going through those steps, just make sure that the computer you set this up on is on and awake at the specified time.

## Other Notes

I am not sure how well this would work with a free plan. I ran this for about 3 weeks with no issues on the $20 a month Claude plan (pro plan) and ran into no limit issues. I can foresee there being issues as the list of jobs gets long when it somes to checking the validity of postings, but you can change that via a message to Claude if you start running into issues.

## Prompt:

<details>
<summary>Show the full prompt (or <a href="/files/job-search-scheduled-task-prompt.md" download>download it</a>)</summary>

````markdown
# Recurring job-lead search: scheduled task template

Paste this whole file into a Claude chat and say "set this up for me." Claude will ask for the details and create the scheduled task.

## Instructions for Claude (setting this up)
This is a **template for a recurring scheduled task**. Don't do the job search now. Instead:
1. **Ask for every `{{placeholder}}`** in "Search settings" and "Output settings", a few related questions at a time. The text inside a placeholder is only an example, never the user's answer, so ask about each one even when the example looks reasonable. A field may be left as its default only when the user says so.
   - If the user attaches a resume, offer to draft "Candidate background", "Target roles" and "Search center" from it, then confirm them with the user.
   - For views, show the default set and ask whether to keep, rename, remove or add any. Each view needs a name and a rule for which jobs belong in it.
   - For columns, show the defaults and ask what to add or drop.
2. **Check the tools.** Claude in Chrome must be connected, because the task searches job boards in the browser. Check that the chosen output destination is reachable too:
   - Claude Doc → Claude Docs.
   - Claude Sheet → check that the Sheets artifact type is listed.
   - Google Sheet → a Google Drive connector.
   - Notion → a Notion connector.

   If something is missing, tell the user how to connect it, or offer a destination that works.
3. **Ask when it should run.** Use the schedule from Output settings, and confirm the time zone.
4. **Create the scheduled task.** Its prompt is everything below the line, with every setting filled in. Leave this setup section out, and drop any "If the output is…" section that doesn't match the chosen destination.
5. **Ask whether to run the baseline search now.** Recommend it: it creates the output and fills it with recent postings, so the user can check the results and adjust the settings before the scheduled runs begin. If they say yes, trigger the scheduled task you just created to run once now, rather than doing the search in this chat, so the baseline follows exactly the same instructions as later runs. If they say no, the first run happens at the first scheduled time and does the baseline then.

Remind the user that each run uses their own Chrome. Their computer needs to be on, with Chrome open and the Claude extension connected, when the task runs.

---

Recurring job-lead update for {{CANDIDATE_NAME}}.

## Search settings
- **Candidate background:** {{1–3 sentences: current title, years of experience, industry, key tools/systems, certifications. No contact details needed.}}
- **Target roles:** {{e.g. "Project Coordinator, Operations Coordinator, Program Associate"}}
- **Excluded roles:** {{e.g. "sales roles, internships, any title containing 'Director'"}}
- **Excluded job types:** {{e.g. "temp, contract, contract-to-hire, part-time"}}
- **Location:** {{e.g. "within ~30 miles of <city>, or remote (US)"}}. Exclude: {{specific cities or areas to skip, or "none"}}
- **Search center:** {{city/ZIP to search around}}
- **Pay target:** {{e.g. "$60k+" or "$30/hr+"}}. Postings with no salary: {{"include, flagged 'Not posted'" or "exclude"}}. Ranges that reach the target count.
- **Other requirements:** {{e.g. "needs visa sponsorship", "no jobs requiring a driver's license", "must allow a 4-day week"}} or "none"
- **Stretch rule:** {{e.g. "roles asking for 3+ more years of experience than I have are stretches; note them in Notes"}} or "none"
- **Job boards:** {{e.g. "LinkedIn, Indeed, Glassdoor" or a niche board for your field}}
- **Company-site check:** {{"required" (default) or "off"}}
- **Remote-job scam check:** {{"on" (default) or "off"}}

## Output settings
- **Schedule:** {{e.g. "weekdays at 7am", "daily at 6pm", "Mondays and Thursdays at noon"}}, in time zone {{e.g. America/Chicago}}
- **Search window:** postings since the previous scheduled run, plus one day of overlap. For a daily task that's the last 48 hours; for a twice-weekly one, about 5 days.
- **Baseline lookback:** {{e.g. "30 days"}}. On the first run, when the output doesn't exist yet, search this far back instead, to build the starting list.
- **Destination:** {{"Claude Doc" (default), "Claude Sheet", "Google Sheet", "Notion page", or "summary message only"}}, named {{e.g. "<Name> — Job Leads"}}
- **Views** (tabs in a doc or sheet, sections on a Notion page). Each view has a name and a rule. The defaults are:
  1. {{"All job leads": every active job (the main list)}}
  2. {{"Applications": jobs whose Status is Applied or Interviewing; Claude never edits this view}}
  3. {{"Removed listings": the log of removed jobs (Job | Company | Posted | Removed | Why)}}
  - Add any others the user wants, such as {{"Remote only", "Pay above target", "Within 15 miles"}}.
  - There must always be a main list. "Removed listings" is recommended, because it stops removed jobs from being added again.
- **Columns** (main list): {{Job (linked) | Company | Location | Mode | Posted pay | Found on | Notes | Posted | Added | Status}}. Other views use the same columns unless the view says otherwise.
- **Sort:** {{e.g. "by the top of the pay range, highest first; no-salary jobs last"}}
- **Status options:** {{To review, Applied, Interviewing, Not a fit}}. New rows start at the first option.
- **"New since last run" grouping:** {{"keep new jobs in dated sections for 7 days, then merge them into the main list" (default), or "add straight into the main list and mark them 'New <date>' in Notes"}}
- **Summary after each run:** {{"in-app message" (default), "also a push notification"}}

## What each run does
1. **Clean up:** remove dead listings from the output.
2. **Search:** find postings in the search window that match the Search settings. On the first run (when the output doesn't exist yet), use the baseline lookback instead and skip the cleanup.
3. **Add:** add the new ones, each confirmed on the employer's site if that check is required.
4. **Tidy:** update the views and counts, and do the grouping merge if it's turned on.
5. **Report:** send the summary.

Never change a Status value that someone has set.

## Rules (all must hold for a job to be added)
- It's one of the target roles, and not an excluded role or job type.
- The location matches, and isn't in an excluded area.
- It meets the pay rule and any other requirements.
- **Remote postings (if the scam check is on):** the company and the posting are real. Put "Remote check: High/Medium/Low" and a short reason in Notes.
- **Stretch roles:** apply the stretch rule and note it.

## Where to search
Use Claude in Chrome, and load the chrome-browser skill first. Search each job board in the settings for the target roles near the search center, limited to the search window. Also run a remote search on boards that support one.

Browser rules:
- Decline non-essential cookies.
- Never create accounts, enter passwords, solve CAPTCHAs or apply to anything. If a site blocks you (a bot check or a login wall), skip it and say so in the summary.
- Close your tabs when you're done.

## Company-site check (when required)
- Before adding a job found on an aggregator, open the employer's own careers site (Workday, Greenhouse, iCIMS, careers.<company>.com and so on) and confirm the same job is open there.
- If it's there, use the employer's posting as the Job link, and take pay and posted date from it when it shows them. Set Found on to "<Board>, confirmed on company site".
- If the employer's site doesn't list it, or the site can't be reached, don't add the job. Mention it in the summary instead.
- If the employer has no careers site at all, say so in Notes and rate confidence Medium at most.

## Posting dates
- Employer sites: use the page's JSON-LD "datePosted" when it has one.
- Job boards: use the visible "Posted" text. Turn relative ages ("5 days ago") into an approximate date with a "~" in front.
- If no date is shown, write "Not shown".
- Format: "Mar 4, 2027". For a repost, write "Feb 10, 2027 (reposted Mar 1)".
- **Added** is the date of this run.

## Dead-listing cleanup (every run, before adding)
Check every job in the main list and in each view that holds jobs (but not the Removed listings log). Its page should still show the job with an Apply option, not "no longer available", a 404, "expired" or a redirect to a home or search page.

If a link looks dead, search the employer's careers site for the same job before deciding:
- **Still open there:** keep it. Switch its Job link to the employer's posting, update pay and Posted if they differ, and add "Still open on <company>'s careers site (checked <date>)" to Notes.
- **Gone there too:** remove it from every view and log it in "Removed listings" (if that view exists).
- **Never remove** a job whose Status is Applied or Interviewing. Add "Listing closed <date>" to its Notes instead.

## Adding new jobs
1. **De-duplicate** against every job already in the output, including "Removed listings". Match on job IDs in the URLs and on company + title. Don't re-add a removed job unless the employer has reposted it.
2. **Add each new job to the main list**, following the "New since last run" grouping setting:
   - Dated sections: add a "New postings (searched <Mon D, YYYY>)" section with a one-line intro, the new jobs, and a "Left out from this pass: …" note if anything was skipped.
   - Otherwise: insert the job in sort order, with "New <Mon D>" at the start of Notes.
3. **Add the job to every other view whose rule it meets.** A view's rule decides membership; when unsure, leave the job out of that view and mention it in the summary.
4. **Update any counts or totals** the output shows, such as a totals line or "These N jobs…" intros.

## Grouping merge (only if dated sections are on)
Any "New postings" section dated 7 or more days before today gets merged: move its jobs into the main list in sort order, then delete the section's heading, intro, table and "Left out" note. Update the counts, and remove any leftover "see <section> below" pointers.

If nothing changed (no dead listings, no new matches and nothing to merge), don't edit the output.

## If the output is a Claude Doc
- Load the Claude Docs guide before editing, and read each tab fresh before you change it.
- **If the doc doesn't exist, create it:**
  - one tab per view;
  - a short "Search criteria" paragraph at the top of the main tab that summarizes the settings and gives the totals;
  - a "Left out, and why" section at the bottom of the main tab;
  - Status as a dropdown chip with the Status options.
- Use move operations, not retyping, so rows keep their Status chips, links and comments.
- Tables must have the same number of cells in every row at the end of each edit call. If a merge drops columns, then in a single call: drop the cells, move all the rows out, and delete the emptied table. Split big merges across calls by section, passing the revision from the previous call's ack each time.

## If the output is a Claude Sheet or a Google Sheet
- **If it doesn't exist, create it** with one sheet per view, a header row with the columns, and Status as a dropdown (data validation).
- Instead of dated sections, use the "Added" column, and sort or filter by it.
- Keep a small "Summary" sheet or header row with the totals.

## If the output is a Notion page
- **If it doesn't exist, create it:** a database with the columns as properties (Status as a select), plus one linked view per view, filtered by its rule.

## If the output is a summary message only
- Nothing is stored between runs, so de-duplicate only within the search window, and skip the dead-listing cleanup and the merge.
- Send the new jobs as a short list, with the same fields as the columns.

## Finish
Send the summary (as set in Output settings), naming views by their current names:
- how many new jobs were added to each view, and the best 1–3 with one line each;
- which listings were removed and why, and which were kept because the employer's site still had them;
- what was merged, if anything;
- jobs skipped because they weren't on the employer's site;
- application deadlines within the next 3 days;
- sites that couldn't be searched;
- a link to the output.
````

</details>
