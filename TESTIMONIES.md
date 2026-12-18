# Testimony plan: the Voices page

Draft 1, 24 Nov 2026. For me to edit before any interview happens.

The Voices page shows real stories from women who live with endometriosis: students at Harvard and other universities, women in different countries, and women living in crisis zones. The goal is that a girl in pain sees that other people went through this and got help.

The page has a card layout ready (`voices.stories` in `site/content.js`). It stays empty until a real story is approved. No sample or made-up stories, ever.

## 1. Who can share

- Adults only: 18 or older on the day of the interview. They can talk about what happened when they were younger.
- No stories, quotes, names or any other data from anyone under 18. This includes the girls who use the tool.
- Speakers from the Leading with Endo series (Women's Health in Education at HGSE) can be asked to share a story only after they have agreed to speak. Agreeing to speak is not consent to a testimony. The testimony needs its own consent form.

## 2. How stories are collected

1. **Invite.** I contact the person directly and send a one-page information sheet: what Endopedia is, who reads it (girls aged 11 to 18, parents, teachers), what the interview involves, and the choices in section 3.
2. **Consent first.** They sign the consent form before the interview. No recording or notes before that.
3. **Interview.** About 20 to 30 minutes, in person or by video, using the questions in section 9. They can skip any question or stop at any time.
4. **Draft.** I turn the interview into 5 to 8 short lines in their own words. I only cut and shorten. I do not add words or ideas they did not say.
5. **Their approval.** They read the draft and approve it in writing, or ask for changes. Nothing goes on the site without this.
6. **Advisor read.** The OB-GYN advisor reads the story before launch (section 6).
7. **Publish.** The approved lines go into `site/content.js` with a consent code, never a real name unless they chose to show it.

## 3. Written consent

The consent form is signed (on paper or by e-signature) and kept privately (section 7). It is written in plain language and translated into the person's language if needed. Each choice is a separate tick box:

- [ ] I agree to be interviewed about my experience with endometriosis.
- [ ] I agree to the interview being audio recorded, only to write my story. (Optional. Notes can be used instead.)
- [ ] I agree to my approved story being shown on Endopedia.
- [ ] How my name is shown: my first name / a name I choose / "Anonymous".
- [ ] How my place is shown: country / broad region (for example "North Africa") / not shown.
- [ ] I agree to my story being used in talks and in my portfolio case study. (Optional, separate from the site.)
- [ ] I confirm I am 18 or older.
- [ ] I understand I can withdraw at any time (section 5).

If I ever want to use a story in a new way, I ask again first.

## 4. The anonymous option

Anyone can share without their name. Anonymous means:

- The card shows "Anonymous" or a name they choose.
- Place is a broad region or nothing.
- I remove anything that could identify them: school, employer, city, doctor or hospital names, exact dates, family details, and rare details that only they would have.
- Their real name appears only on the private consent form, never in the repo or on the site.

## 5. The right to withdraw

- They can withdraw at any time, before or after the story goes live, without giving a reason.
- They tell me by any route (message, email, in person), and I remove the story from the site within 7 days.
- I also delete their recording and notes, and keep only a note that consent was withdrawn.
- I tell them upfront what I cannot undo: copies someone else already saved, or a talk that has already happened.

## 6. What goes on the site

- 5 to 8 short lines in their words, one idea per line, so it fits the house style.
- Age when symptoms started and age when diagnosed, if they want to share them.
- Each story is marked for both age groups (`ages: "all"`) or for 14 to 18 only (`ages: "older"`), for example if it talks about sex, surgery or fertility in detail.
- The page says every story is one person's experience, not medical advice.
- Medicines and treatments stay as their experience ("this helped me"), never as advice. No doses.
- The OB-GYN advisor reads every story before launch and flags anything that could read as advice or be unsafe. Any change needs the teller's OK.
- No photos, voices or videos in the first version.

## 7. Where records live

- Consent forms, recordings, notes and the list of real names stay in a private folder, outside this repo. This repo may become a public website later, so nothing private goes in it.
- Only the approved story text and a consent code (for example `C-001`) go into `site/content.js`. The code links to the private consent log.
- Recordings are deleted once the story is approved, or after 30 days, whichever comes first.

## 8. Extra care for women in crisis zones

- Anonymous by default, with a broad region only.
- Interview over a secure channel they choose (for example Signal), never on a public platform.
- Ask whether being identified, even by a broad region, could put them at risk, and drop any detail they are unsure about.
- Use an interpreter they trust if needed, and give them the consent form in their language.
- Do not push for details about war, violence or loss. The story is about their health and getting care.

## 9. Interview questions

Short and open. They can skip any question.

1. How old were you when your symptoms started?
2. What did it feel like? What did you think was happening?
3. What did people around you say about your pain?
4. What finally helped you get diagnosed, and how old were you?
5. What do you wish someone had told you at 13?
6. What would you say to a girl who is in pain right now?
7. Is there anything you do not want included?

## 10. No data from minors

- The Voices page has no form, no upload, no comments and no contact link. A girl using the tool cannot send a story or any personal information.
- If someone under 18 reaches out wanting to share, I thank them, do not record or keep what they send, and point them to a trusted adult and the "Who to tell" page.

## 11. If stories are used for research

Testimonies on the site are education, not research. If I ever analyse them for a paper or presentation of findings, that needs HGSE IRB approval first, and the consent form must say so.

## 12. Adding an approved story to the site

Add one object to `voices.stories` in `site/content.js` (the shape is in the comment above `voices`):

```js
{ id: "v001", consentRef: "C-001", name: "...", region: "...", role: "...",
  started: 0, diagnosed: 0, ages: "all",
  lines: ["...", "..."] }
```

`region`, `role`, `started` and `diagnosed` are optional. The page switches from the empty layout to the story cards on its own.

## 13. Decisions for me

- [ ] Consent form wording, and whether HGSE or the student org needs to review it.
- [ ] Days to remove a withdrawn story (7 days is the draft).
- [ ] Days to keep recordings (30 days is the draft), or no recordings at all.
- [ ] Where the private folder lives (not this repo, not a public drive).
- [ ] Whether to show a role line (for example "Graduate student") on cards.
- [ ] Languages for the consent form and information sheet.
- [ ] Who I ask first.
