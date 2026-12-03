# Domain glossary rules

The domain glossary lists the words of the customers' field, each with what it means. Its reader is a product person who is new to the market and reads the study before their calls. With it they understand the people they talk to, and they sound like they know the field. The map shows it in its Glossary view, and underlines its words in the map's text, with a short card on each.

These rules say which words to add, how to write them and what to report. How the words get into the study is in `files-and-commands.md`, "Domain glossary".

## When to build it

- **Only when the user asks.** Also with no interviews yet: a glossary before the first call is the fastest way to learn a market. Never start one on your own, in a batch or anywhere else.
- **The first time,** write the words a newcomer meets first, about 20 to 40, from your general knowledge of the market and from any interviews already in the study.
- **After that, every batch adds to it,** as "In a batch" below says. The context lists the glossary's words, with their IDs and other names, when the study has one.
- **The user changes it by telling you** ("that meaning is wrong", "drop this word"). Change or remove that word. There is no proposal step.

## What counts as a word

A word that people in this field use and that a newcomer may not know, or may know with another meaning. Skip common words that mean the same in every job, such as "phone" or "schedule". Each word has one of five kinds:

- `jargon`: a word or phrase of the trade with a meaning of its own, such as "recall" or "chair time".
- `abbreviation`: a short form, such as "PPO" or "EOB". An abbreviation is always this kind, even when it names a role, an organization or a tool.
- `role`: a job or a role people have, such as "hygienist" or "treatment coordinator".
- `organization`: a kind of organization, or one that matters in the field, such as "dental lab" or "insurance carrier".
- `tool`: a product, a form or a method people use for their work, such as "practice management software" or "the day sheet".

## How to write a word

- **The word** (`term`), as people say it, at most 6 words, in the study's language. Write the singular: the map also finds the plural. Put other ways of saying it in `aka`: a long form, a short form, or the form people use in the interviews' language. One word, or one of its other names, can belong to only one entry.
- **What it means** (`meaning`): 1 or 2 plain sentences, at most 30 words, for a second-language reader. Say what the thing is and what it is for, with the people first. Follow "Plain language for a second-language reader" in `pw-rules.md`. Do not explain a word with itself, and do not use another word of the trade without explaining it.
- **How they use it** (`differs`): write it only when people use the word in a way that differs from its general meaning, and only from what they said, so only for a word with a quote: a word with none is refused it. One sentence, at most 30 words. For a newcomer it is the most useful line of the entry, so leave it out rather than fill it with a general fact.
- **A meaning with quotes holds only what people said.** Once a word has a quote, its meaning says what the thing is, and adds only what people said about it: no facts they did not give, such as brand names, prices or how common it is. When you add the first quote to a word you wrote from general knowledge, read its meaning again, and cut what the quotes do not show.
- **Each word gets its own quote,** when one exists: a span where the person says that word, or one of its other names. Never give a word the quote of another word. Quote exactly, as for any evidence.
- **A quote holds the person's own words,** never the interviewer's question. A word that only the interviewer says gets no quote from that interview.
- **An idea without the word gets no quote.** When people describe the idea but never say the word, the word gets no quote from them, and stays written by the assistant.
- **A tool that is already a solution of the study links to it** (`solution`, the solution's ID from the context). Keep its meaning to one short sentence: the Solutions view tells the rest.
- **Related words** (`see_also`): 1 to 3 words a newcomer may confuse with this one, or needs to know with it, such as "hygienist" and "dental assistant". Name a word of the glossary by its ID. A word you add in the same change has no ID yet: name it by its exact word.

A word with no quote shows in the map as "Written by your assistant · not heard yet". A word with quotes shows how many of the study's people said it, such as "Heard from 1 of 6 people" or "Heard from 3 of 6 people". Never write a meaning as if people said it when the word has no quote: no "they say" and no "clinics here call it".

## In a batch

When the context lists a glossary, every batch adds to it, with no question to the user:

- **New words only.** Add a word that people in the new transcripts say and that the glossary does not hold. Compare with each word and each other name the context lists, in any letter case. A word added in a batch comes from the transcripts, so it has its quote.
- **Quotes for the words already there.** When a person says a word the glossary holds, add the quote to that word, by its ID. Add one or two quotes per word and person, the ones that show best what the word means to them.
- **A word's first quote comes with its meaning rewritten,** in the same change. A word with no quote yet has a meaning from general knowledge. Send its meaning again with the first quote, cut to what the thing is and what people said about it. Keep a general fact only when the quotes show it.
- **Change nothing else of a word already there,** unless the new quotes show that its meaning is wrong, or that people use it in another way. Then change `meaning` or `differs` too, by the rules above.

## What to report

In one or two lines: how many new words and how many new quotes the glossary got, and which words are still written by the assistant, with no quote yet. Name those words; when there are more than 10, give their count and name the 5 a newcomer needs most. Point to the Glossary view in the map. After a first glossary with no interviews, say that every word is written by the assistant until people say it in the calls.

## Two worked examples

**A word written before any interview.**
- Word: Recall. Kind: jargon. Also said: recall list.
- What it means: "Patients who are due for a check-up or cleaning. The front desk calls them to book the visit."
- No quote, and no "How they use it". The map shows "Written by your assistant · not heard yet".
- Later, interview 03 says "I phone everyone who is six months out myself." That is the idea, not the word: the word gets no quote from interview 03. Nor does it when only the interviewer asks "How do you run your recall?"
- When interview 06 says "Recall is half my Monday", the word gets that quote, and its meaning is sent again in the same change, cut to what people said: "Patients due for a check-up or cleaning. One office manager spends half her Monday on them."

**A word found in a batch.**
- Word: PPO. Kind: abbreviation. Also said: PPO plan.
- What it means: "A dental insurance plan. It decides how much the clinic may charge for each treatment."
- How they use it: "Office managers also say it for the insurance company itself, the one they phone about a claim."
- Quotes, each with the word: interview 05, "The PPO decides what we're allowed to charge for a crown." Interview 07, "I was on hold with the PPO for forty minutes."
- In a study of 8 people, the map shows "Heard from 2 of 8 people".
