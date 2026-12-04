# BALLOT — College Elections Demo

A responsive college election frontend built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract `college-voting-system.zip`.
2. Open `index.html` in a modern browser. No build step is required.
3. Use one of these demo voter IDs: `CAMPUS2026`, `STUDENT101`, `VOTER2026`.
4. Select a candidate, confirm the vote, and view the updated results.

## Demo behaviour
- Voter ID validation uses a small hard-coded demo allowlist.
- Votes and used voter IDs persist in this browser using `localStorage`.
- A voter ID can cast one vote in this browser profile.
- Results update immediately after confirmation.

## Important security note
This is a frontend demonstration, not a secure election system. `localStorage` and client-side validation can be modified or bypassed. A real election needs server-side identity verification, authenticated sessions, an authoritative database, atomic one-vote enforcement, audit controls, and privacy/security review. Do not use this demo to conduct a real college election.
