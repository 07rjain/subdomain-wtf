# First-time visitor test

Status: prepared, not yet conducted. Rishabh will arrange three people who have not built or previously used the directory. Do not fill the results with simulated visitors.

## Setup

Allow 5–8 minutes per person. Use https://subdomain.wtf/ on their usual device and browser; include at least one phone and one desktop across the three sessions. Start each session at the unfiltered homepage. Explain that this tests the website, not the participant. Ask permission before recording; written anonymous notes are sufficient.

Read this introduction without explaining the interface:

> This is a collection of apps and small projects. Please think aloud as you explore it. I’m interested in what makes sense and what gets in your way. You can stop whenever you like.

## Tasks to read aloud

1. After looking at the page for ten seconds, tell me what this website is for and who you think it would help.
2. Find one project you might actually use. Explain what you expect it to do, then open it. Stop at its landing page; no signup, download, payment, or private information is needed.
3. Return to the directory. Imagine you want an AI tool that runs on an Android phone. Find a suitable project however you like.
4. Find the creative projects and explain which one interests you. Then get back to the full collection.
5. Imagine a description is confusing or a project link is broken. Show me how you would contact the maker. Stop before sending an email.

For the moderator: task 3 should lead to RunLocal; Creative contains Fontpress and Nostalgia; the footer Reach out link addresses 07rishabhjain@gmail.com. Keep these answers out of the participant’s instructions. Do not coach them toward search or filters. If they stall, wait, ask “What would you try next?”, and record any assistance.

## Questions afterward

- Which project would you return for, and why?
- What was confusing, unexpected, or missing?
- Did any description promise something the destination did not seem to offer?
- How easy was it to find something useful, from 1 (very difficult) to 5 (very easy)?

## Anonymous result sheet

| Observation | Visitor 1 | Visitor 2 | Visitor 3 |
| --- | --- | --- | --- |
| Device / browser / date | Pending | Pending | Pending |
| Understood purpose without explanation | Pending | Pending | Pending |
| Chosen useful project / time to opening | Pending | Pending | Pending |
| Found Android project / time / assistance | Pending | Pending | Pending |
| Used Creative and restored full collection | Pending | Pending | Pending |
| Found email contact without assistance | Pending | Pending | Pending |
| Ease score (1–5) | Pending | Pending | Pending |
| Exact quote or point of confusion | Pending | Pending | Pending |

Working success criteria: all three can open a project without help, at least two find RunLocal within 60 seconds and find the contact link, and nobody encounters a blocker. These are practical launch criteria for this small test, not statistical proof of usability. Fix any blocker and any confusion observed twice, then recheck the affected task.

## VoiceOver listening check

Status: not verified. DOM and accessibility-tree assertions pass separately, but they do not confirm spoken announcements. The available automation could not capture system audio, so no VoiceOver listening result is claimed.

Use Safari on a Mac, preferably with a person familiar with VoiceOver. Record macOS/Safari versions, date, and pass/fail observations. Preserve the tester’s existing accessibility settings.

1. Open the homepage and turn on VoiceOver using Command-F5 (Fn may be required). `VO` below means Control-Option with the default modifier. Complete or dismiss any first-run tutorial.
2. Open the rotor with VO-U. Check Headings and Landmarks: the page title, collection heading, project names, main content, and footer should be understandable and in reading order. Decorative illustration text should not interrupt reading.
3. Navigate to “Skip to projects” and activate it with VO-Space. Confirm the collection is reached and search is next in ordinary keyboard order. Safari uses Option-Tab to include links when full keyboard navigation is disabled.
4. Find the Search projects field. Enter `android`, pause, and listen for a useful result-count announcement. Check that RunLocal is the result and typing has kept focus in search. Clear the search and confirm the collection is restored.
5. Activate the Creative filter. Confirm its selected/pressed state and the updated result count are spoken; project links should warn that they open a new tab. Check the Sort by control has an understandable label.
6. Find the Reach out link in Footer links. Confirm it is announced as email contact. If testing activation, verify the recipient is 07rishabhjain@gmail.com, then close the draft without sending it.
7. Record unexpected repeated speech, silence after updates, focus loss, or traps. Restore VoiceOver to its original on/off state afterward.

References: [Apple’s VoiceOver commands](https://support.apple.com/guide/voiceover/general-commands-cpvokys01/mac) and [rotor instructions](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/mac).
