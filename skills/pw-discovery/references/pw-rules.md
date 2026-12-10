# ODI writing rules

These rules keep statements comparable across interviews and batches. A KB built over months is only useful if statement #212 was written the same way as statement #3.

## Write for the reviewer first

The people who check this KB are founders, product managers, domain experts and software architects. They read dozens of statements in one sitting, often in a second language, and decide from them what to build. Each statement should land on the first read. Every extra clause is a small tax on their attention, and the tax adds up over a 70-outcome map.

| Statement | Max words | Aim for |
|---|---|---|
| Job executor | 16 | role + scale + the one fact that changes how they do the job |
| A person's core job, a related job or a step | 10 | one verb, one object |
| The study's core job | 10 | 2 to 5 words: one verb and one object, nothing else |
| The core job's group | 16 | a role, in 1 to 4 words |
| Desired outcome | 16 | 10 to 13 |
| Emotional or social job | 12 | one feeling or one way of being seen |
| Current solution or solution group name | 6 | what people call it, or the work the group competes for |
| Proposal rationale | 30 | one sentence: what the evidence shows and how many interviews show it |
| Solution group's `why` | 30 | one sentence: what the members share and what that tells the reader |
| Value theme label | 6 | a verb first, then what the person wants to get right |
| Value theme need | 25 | one sentence that starts with "Help me" (or the same request in the study's language), aim for 8 to 14 words |
| Value theme `why` | 30 | one sentence: what binds the theme's outcomes |

The merge enforces these limits and blocks the batch until every new statement fits. `themes` does the same for value themes.

- **One idea per statement.** If you need "and", it is probably two statements.
- **No asides.** Leave out brackets, "e.g.", "i.e.", semicolons, slashes and "etc.". An example belongs in the evidence, and a detail such as years in business belongs in `tags`.
- **The interviewee's everyday words.** Write "load", "truck", "covers" and "walk-in", not "freight unit", "asset" or "demand signal". Spell out an abbreviation unless every reviewer in this market uses it daily.
- **The same word for the same thing, every time.** If step 3 says "count stock", outcomes under it say "count stock" too, not "inventory check". Consistent words let a reviewer scan.
- **The shortest ODI form that keeps the meaning.** "Minimize the time to know…" is fine. Keep "likelihood" for risk outcomes, because survey respondents read it consistently.
- **Cut trailing qualifiers.** "Per location", "during the current week" and "for the coming period" usually repeat what the step already says.

Before and after, from real runs:

| Before | After |
|---|---|
| Owner of two ramen bars (Mission, San Francisco and Berkeley, the second opened eight months ago) who places every order for both sites himself, although each has a kitchen manager. | Owner of two ramen bars who places every order for both himself. |
| Minimize the time it takes to know whether food cost is on track during the current week, per location | Minimize the time to know if food cost is on track this week |
| Minimize the likelihood of overlooking an external factor that will reduce traffic in the period (e.g., weather) | Minimize the likelihood of missing something that will cut traffic |
| Plan each load together with the next load out of its destination. | Plan each load around the freight leaving its destination. |
| New lease-on dry-van owner-operator, four months in, leased to a Dallas carrier that dispatches him; former mega-carrier company driver. | New lease-on owner-operator whose carrier picks his loads. |

## Plain language for a second-language reader

Many readers read the study's language as a second language. They read each sentence once, then decide what to do. These rules hold for every sentence the user reads: statements, value themes, the overview, the plan for the next round and your report in the chat. Quotes stay as people said them.

- **Who, then what they do, then to what.** Put the people first and use an active verb: "Owners count the stock on Sunday", not "Stock is counted weekly". Aim for 8 to 15 words. A word limit is the most you may write, not a length to reach.
- **The most common word that fits.** "Use", "start", "enough", "about" and "help", not "utilize", "initiate", "sufficient", "regarding" and "facilitate".
- **No idioms and no figures of speech.** They get lost in translation. "From memory, without numbers", not "by gut feeling". "Fails", not "falls short". "Know what is on the shelf", not "stay on top of stock". A customer's idiom stays inside the quote.
- **Verbs with their plain meaning.** "Find", not "figure out". "Stopped using", not "gave up on". "Cancelled", not "fell through".
- **Every "it", "this" and "they" has its noun in the same sentence.** When in doubt, repeat the noun.
- **Say what is, not what is not.** "Owners order from memory", not "Owners do not rely on data". Never two negatives in one sentence.
- **No chain of nouns.** "How they order from suppliers", not "the supplier order process".
- **Digits and names, in the overview, the plan and the report.** "3 owners", "on Sunday night", "2 cases of fish", "the paper stock sheet". Not "a few owners", "regularly", "some tools".
- **The fixed forms stay.** An outcome still opens with "Minimize…" and a theme's need with "Help me…". These rules hold for the words after the opening.

## Job executor

The person who carries out the core job, described in the market's own terms: role, scale, setup and anything that changes how they do the job.

- Good: "Solo dry-van owner-operator with his own authority, running OTR out of Dallas."
- Executor is not the buyer. Name the gap when it matters: "New lease-on operator; the carrier dispatches him."
- Support it with 1 to 3 quotes that establish the role and setup.

## Core functional job (per interview)

Verb + object + contextual clarifier, at the level the person describes their work.

- Name no solution: no app, spreadsheet or load board. The statement should have been true 20 years ago and still be true in 10. Record the app or the spreadsheet as a current solution instead.
- Hold no success metric: no "profitable", "fast", "efficient", "without stress". Those are desired outcomes.
- One verb. "Plan and book" is two jobs.
- Good: "Plan the sequence of loads for the coming week." Bad: "Find profitable loads quickly with an app."

## Core jobs and job maps

A core job is what a group of people is trying to get done. With its group it names a market, in one sentence: "[group] trying to [verb] [object]". For example: "Restaurant owners trying to stock the kitchen". The group is the core job's `job_executor`, and the verb and object are its `statement`. Most studies have one core job. A study whose people do different jobs has one per job; see "One job or several" below.

Reach it by asking "why?" of each person's own core job. Do not stop where the people's jobs first meet. That level fits the people you heard, and the job of their group is often one "why?" higher. Ask it too when there is one person, or when everyone uses the same words. Stop at the highest level that passes every test below.

| Test | Fails it | Why |
|---|---|---|
| It ends | "Make a living from a restaurant", "Keep the kitchen stocked" | A life goal never ends, and neither does a state someone keeps up. A job is done, and then it starts again. Name what gets done, not what stays true: write "Stock the kitchen", and avoid "keep", "stay" and "maintain" |
| It is the whole job | "Place the week's order" | It is one step. The person still counts the stock before it and pays the supplier after it |
| It is one job | "Run a restaurant" | It is a business. Its steps would be jobs with maps of their own |
| It holds no measure of success | "Stock the kitchen without waste" | "Without waste" is a desired outcome |
| It names no solution | "Order through the supplier's app" | The app is a current solution |
| Its verb says what is done | "Manage the stock", "Get the ingredients" | "Manage", "handle" and "get" fit any work |
| It is only a verb and an object | "Stock the kitchen for the week, from counting to paying", "Stock a week of ingredients" | Where the job starts and ends shows in its map, not in its name. A time or an amount inside the object is scope too, and it is true of only some of the group |
| Its group is a role | "Owners of small restaurants with one site" | Size, tools, region and setup describe a segment of the group |

The sentence must be easy to remember: "Restaurant owners trying to stock the kitchen" passes every test.

Then check the core job against its map. The map starts with the first thing anyone does to get the job done, and ends with the last. Its execute stage is the job itself being done, not arranged: placing the order only arranges the stocking, and the kitchen is stocked when the goods are received and put away. Write these steps even when no interview speaks of them yet. A step with no quote shows as thin, which tells the team what to ask next. Each person's own core job sits inside it, as one step or a few. When one person's own job would fill the whole map, the core job is too narrow: ask "why?" once more. A task that starts or ends the job, such as paying the supplier, is a step of it, not a related job.

Each core job has its own job map. Its steps sit on the eight universal ODI stages: define, locate, prepare, confirm, execute, monitor, modify, conclude. Each step is verb + object, with no tool and no measure. A step is done each time the job is done. Work done once a season or once a year for the whole business, such as choosing the year's suppliers or setting the food budget, is a related job, even when it shapes every order. Aim for 12 to 20 steps in a mature map. In a first batch, number each job's steps in stage order. Keep step numbers stable once published, because outcome IDs depend on them (outcome `A.6.3` = core job A, step 6, third outcome); a step added later takes the next free number, wherever its stage is.

A step may rest on a person linked to no core job. Their quotes count wherever they do a step, so the step stays; it shows as thin until people who do the job confirm it.

## One job or several

Start from each person's own core job. Ask "why?" of it until it meets the others.

- **They meet at a level that passes the tests above:** the people share one core job. "Order produce for the weekend" and "Order meat and dry goods each Monday" meet at "Order ingredients". That is still one step, and one more "why?" gives the core job: "Stock the kitchen".
- **They only meet at a business or a life goal, such as "run a business" or "make money":** the people do different jobs. Each gets its own core job. "Stock the kitchen" and "Staff the kitchen's shifts" only meet at "run a restaurant", which is too broad to map.

Signs of a separate core job:
- a different executor role, such as the owner who orders and the kitchen manager who builds the rota
- a different end goal or unit of decision: a week of orders versus a week of shifts
- steps that would barely overlap if you wrote both maps
- one group's core job is another group's related job

Not reasons to split:
- different tools, size, region or setup: that is a segment of one job's executors
- the same job done for more units, such as an owner who stocks three kitchens: that is size. When a second map would repeat the first with "each" added to its steps, it is one job
- different measures of success: those are outcomes of the same job
- one person doing a step differently: that is evidence on the step

### The odd one out

In a first batch there is no map yet to fit people into. So decide the core jobs before you link anyone:

1. Write each person's own core job from their transcript alone.
2. Group the jobs that meet when you ask "why?". Each group is a core job.
3. Then settle each person left over. Ask who decides when their job starts, what counts as done, and who owns the result.
   - **They decide and own a whole job that no group covers:** it is a core job of its own, even if only they do it. Write it for the group this person stands for, by the same tests. Its confirmation will say it rests on one interview, and the team decides whether to keep it.
   - **Someone else decides part of a group's job, and they carry out its execute stage:** they are that job's executor, so link them. A chef who receives and puts away what the owner ordered stocks the kitchen. Say what they do not decide in their job executor: it is a trait of a kind of executor, not a reason to leave them out. The person who decides and owns the job is its executor too, even when others do the work.
   - **They only help with a step before or after it:** they are not that job's executor. Leave them unlinked, give the reason in `unlinked_reason`, and use their quotes as evidence on the steps they do. A line cook who tells the chef what has run out is one.
   - **Their job is outside what the user is studying:** leave them unlinked, say so in `unlinked_reason`, and ask the user whether to widen the study. Do not add a core job the user did not set out to study. A supplier's sales rep in a study of restaurant owners is one.

The same test applies in later batches, against the core jobs the study already has.

Link every person to the core job their own job rolls up to. A person who also does another core job links to it through that related job. When someone does parts of two core jobs, their main job is the one they decide and own from start to end, by the same test as above; the other is a related job. A person whose job fits none is a finding: leave them unlinked and say why in `unlinked_reason`.

Each step belongs to exactly one core job. If two jobs have a similar step, write it under each, in each group's own words. Do not share outcomes across jobs either: an outcome measures one job's step.

Say how many interviews support each core job: in a `new_core_job` rationale and in your report to the user. After a bootstrap, the merge writes the count into each job's confirmation. One interview can raise a `new_core_job`, but its rationale must say it rests on one interview, so the team can decide to wait for more.

## Desired outcomes

Form: **direction + metric + object of control + contextual clarifier.**

- Direction is almost always "Minimize". Metrics are time, likelihood or number.
- In a study in another language, write the same form in that language, with one fixed wording for each part. See "Writing in another language".
- Good: "Minimize the likelihood of delivering into a destination with no outbound freight."
- Good: "Minimize the time it takes to know your true cost per mile."
- Bad: "Make it easier to find loads" has no metric. "Use a broker score" names a solution. "Minimize stress" is emotional, so it belongs in emotional jobs.
- One outcome = one object of control. Before adding a new outcome, check the step's existing outcomes for the same object. New evidence for an existing outcome is worth more than a near-duplicate.
- An outcome raised at several steps goes under the step where the person can act to prevent the failure. "Minimize the likelihood of running out of a dish mid-service" belongs to deciding how much to order, not to serving.
- An outcome may come from a struggle ("I got stuck there for two days") or from mastery ("I know my cost per mile down to the penny"). Both are evidence that the outcome matters. Mastery also hints the person is well served.

## Related, emotional and social jobs

- **Related job:** another functional job done alongside the core job ("Price the dishes on the menu"). Same form as a person's own core job. A task that is only one step of a study's core job is not a related job: a cook who tells the chef what has run out does one step of ordering. Use the quote as evidence on that step instead.
- **Emotional job:** how they want to feel or avoid feeling ("Avoid feeling that every booking is a gamble").
- **Social job:** how they want others to see them ("Be seen as reliable by shippers").
- An empty list is a finding. Never fill a type to make the record look complete.

### Related jobs people share

A need that belongs to a related job must not be lost. An outcome sits under a step, so the related job needs steps of its own. Make a related job a job of the study when 2 or more people do it, or when one person voices a need that belongs to it.

- **What it is.** A core job with its own letter, marked `related_to` its main job: "Choose the year's suppliers" is a related job of "Stock the kitchen". The same group does it, beside the main job. When another group does it, it is a second main job: see "One job or several".
- **Its statement and group** pass the tests in "Core jobs and job maps".
- **Its statement covers its steps and its people.** Read each step and each person's wording against it. "Choose the year's suppliers" does not cover a step "Pay the suppliers", or a person who chooses a cleaning firm. Then widen the statement, or move what does not fit.
- **Its steps.** Write a short map, 2 to 6 steps, for the parts people spoke of. It does not need all eight stages yet. Its outcomes sit under these steps, in the usual form.
- **Its people.** Each person keeps their main job. Their related job links to the related job's letter. One wording serves everyone who does it: write each person's own related job in their words, and link them all to the same letter.
- **When.** In a first batch it goes in the bootstrap, after the main jobs. Later, propose it as a `new_core_job` with `related_to`.
- **What it does not get.** No question of its own: the user confirms it with its main job. No overview. Name it in your report after its main job, with how many people do it.

A related job that one person names, with no need on it, stays a line on that person.

## Current solutions

A current solution is what someone uses today to get a step done or to reach an outcome. It is the competition a new product has to beat, and a workaround shows a need that nothing serves well. Listen for it in every answer about how they do a step.

**What counts.** Each solution has one of four kinds:

- `product`: a product, app or service they buy or sign up to, such as the supplier's ordering app or the till system.
- `everyday_tool`: a general tool bent to the job, such as a spreadsheet, a notebook, a whiteboard, a group chat or phone calls.
- `people`: someone else who does it or gives them the answer, such as a bookkeeper, the head chef, the supplier's sales rep or the customer.
- `own_method`: a habit, a rule of thumb or doing it in their head: "I always order ten percent extra for Fridays."

**The need behind it.** A workaround, an own method or knowledge built over years is there because nothing else serves the need. Record the solution, and write the outcome it serves too, under the same step and with the same quote. "I always order ten percent extra for Fridays" gives the solution "Ten percent extra on Fridays" and the outcome "Minimize the likelihood of running out of a dish on a busy night". What took one person years to learn is a need of everyone newer.

**What does not count:**
- A wish ("I'd love an app that…"). That points to an outcome, not a solution.
- A tool the interviewer named, unless the person then says they use it.
- A tool they only heard of or looked at, or a feature of their product they do not use. A product counts only for the steps they use it for.
- A tool for a job outside the study's core jobs.

**Stopped solutions.** When someone used a solution for a step and gave it up, record it on that step with `status: stopped`. Pick the quote that says why they stopped. That reason is often the most useful line in the interview. Something tried once and dropped counts. When they moved from one way to another, the old way is stopped and the new one is current; when they still use both, both are current.

**Naming:**
- Name it the way people do, in at most 6 words: "Supplier's ordering app", "Clipboard count sheet", "Head chef".
- A product keeps its own name, even when the name is an abbreviation. Do not spell it out.
- An own method is named by what they do, as a short noun phrase: "Ten percent extra on Fridays", "Gut feel for covers".
- One solution per thing. When two people use the same product, it is one solution with quotes from both. Two products that do the same work are two solutions in one group.
- Name a role, never a private person: "Head chef", not "Maria". A company's name is fine.
- No brackets or slashes. "Paper or app" is two solutions.

**Linking.** Give each solution one use per step it serves, under the step the quote shows it helps with. When the quote is about reaching an outcome, use that outcome's step. One solution may serve several steps, even in several core jobs.

**Grouping.** Put each solution in exactly one group. A group gathers the solutions that compete for the same work: the options a person would weigh against each other for it. Name the group after that work, in at most 6 words. "Ways to" takes two of them, so keep the rest to four: "Ways to send the order". In `why`, say in one plain sentence of at most 30 words what the members share and what that tells the reader: "Each one gets the week's order to a supplier, and owners keep one channel per supplier."

- Group by the work, not by vendor and not by kind. The kind is its own field, so one group may hold an app, a spreadsheet and a person.
- A solution that serves several steps goes in the group where people weigh it against other solutions they named. When there is none yet, use the work most of its quotes describe.
- A group of one is fine. It means no alternative has been heard yet.
- Read the groups in `context` first. Reuse a group when the work is the same.

| Before | After |
|---|---|
| Solution "Count stock every Monday" | That is a step. The solution is how they do it: "Clipboard count sheet" |
| Solution "Maria, the head chef" | "Head chef" |
| Solution "Spreadsheet/ordering app" | Two solutions: "Ordering spreadsheet" and "Supplier's ordering app" |
| Group "Software tools", why "They are all apps." | Group "Ways to count stock", why "Each tells the owner what is left, and most owners trust paper over the app." |

## Value themes

A value theme is a need in the customer's own voice that gathers the desired outcomes serving one judgment or one kind of progress. A team that wants ideas cannot hold 70 outcomes in mind. It can hold seven themes, sort every idea into one of them, and still reach the outcomes underneath when it needs the detail. Build themes only when the user asks, one core job at a time.

**How to find them:**
1. Run `context` and read every outcome of the core job, with its step and how many people voiced it. Read the current solutions used at those steps too.
2. For each outcome ask: "Why does this person want this? What bigger judgment or progress does it serve?" Put together the outcomes whose answers meet. Ignore which step they come from. A theme that crosses steps is often the most useful one, because no step shows it.
3. Test each group, and fix or drop the ones that fail:
   - **It is not a step.** If the theme says what one job step says, go one level up or merge it into another theme.
   - **It names no solution.** No product, tool or feature in the label or the need. "Help me see my stock on my phone" is an idea, not a need.
   - **It is one need.** If "and" joins two things a person could want separately, it is two themes.
   - **It opens ideas.** Ask "how might we help them with this?" A good theme suggests several different answers. One that suggests a single feature is too narrow.
   - **It has outcomes of its own.** An outcome may sit in two themes when it truly serves both, never in more. A theme whose outcomes all sit elsewhere too is not a theme.
   - **It is neither tiny nor huge.** At least 3 outcomes. No more than a third of the job's outcomes.
4. Aim for 5 to 9 themes per core job. With few outcomes use fewer: never more than one theme per 3 outcomes. Say why when you land outside the range.
5. Leave an outcome in no theme when it fits none. Do not force it. The tool lists these, and the user can see them.

**How to write one:**
- `label`: starts with a verb, at most 6 words. It is what the team will say in a meeting: "Order the right amount".
- `need`: one sentence of at most 25 words that starts with "Help me" (in another language, the same request: "Aiutami a…"), in words the interviewees would use: "Help me order what the week will really need".
- `why`: one sentence of at most 30 words on what binds the outcomes: "Each one decides how close the order comes to what gets sold."
- `outcomes`: the outcome IDs, copied from `context`.
- `highlights`: 3 to 6 quotes that make the need felt, each with a `kind`:
  - `pain`: something that went wrong or cost them. A quote on a solution they stopped using is the best kind.
  - `struggle`: the effort or the workaround it takes today.
  - `desire`: what they wish were true.

  Copy each quote, with its interview ID, from an outcome of the theme or from a solution used at one of its outcomes' steps. The tool refuses any other quote, so a theme never shows words nobody said.

**What the numbers mean.** The tool counts how many people voiced a theme's outcomes, and the map shows who uses and who dropped each solution there. That is a signal from interviews. It is not an opportunity score: only a survey can say how important and how badly served a need is across a market. Never present the counts as a score, and say so when a theme rests on one person.

**Updating themes.** New interviews add outcomes, and approved proposals move and merge them. The themes are then marked out of date, and `context` lists the outcomes in no theme yet. When asked to update:
- Keep each theme's `id`, label, need and outcomes unless the evidence gives a reason to change them. People have used these labels in meetings.
- Place each new outcome where it fits. Add a theme only when several outcomes share a need that no theme covers.
- Tell the user what changed, as the tool prints it.

| Before | After |
|---|---|
| Label "Count stock" | That is a job step. One level up: "Know what is on hand" |
| Need "Help me order through one app for all suppliers" | It names a solution. "Help me place the week's orders without chasing each supplier" |
| Need "Help me cut waste and keep staff happy" | Two needs, so two themes |
| Label "Inventory management optimization" | No verb, and nobody says it. "Order the right amount" |
| Need "Help me stay on top of my stock" | An idiom. "Help me know what is on the shelf before I order" |
| A theme with one outcome | Leave the outcome in no theme, or find the need it shares with others |

**Writing them into the study.** The file to write, the command and what the tool refuses are in `files-and-commands.md`, "Value themes".

**What to report.** Report each theme with its label, its need and its outcomes in words, how many people voiced them, and the outcomes left in no theme. Point to the Value themes view in the map, and say what to do with the themes: put every idea under one theme, and build first for the theme most people raised. The counts are a signal from interviews, not an opportunity score: say so, and never call them a score.

## Overview

The overview is the first thing a person sees in the discovery map. Its reader is often a founder who has just started discovery and does not know the method. It tells one core job's study as a short story in six steps, each a question with a one-sentence answer: who you listened to, what they try to get done, how they do it today, where that falls short, what they most want to get better, and where a new solution should focus. Above the story sit who the study is about, the bottom line and what to do next.

You write the sentences. The map counts everything else from the KB, so do not repeat its counts: how many people use a solution, how many raised a need, how many quotes there are. Saying how many people a claim rests on is different, and welcome: "one owner so far", "All 5 owners raised it".

**How to write it:**
1. Start from the file the skeleton gives, as `files-and-commands.md`, "Overview", shows with a filled-in example. Read the outcomes with how many people voiced each, the current solutions with who stopped using them, and the value themes when there are some: use what `context` printed in this run, or run it when you have not.
2. Write `executor` first: who the study is about. Every sentence after it is about these people.
3. Write the six answers. Read them in order: they must make sense as one story, each building on the one before.
4. Then write the bottom line: the one thing a busy person must remember, with what it costs the people. Then `why` (why the problem is still there) and `opening` (where a new solution fits, with no feature named).
5. Write the gaps from what people said went wrong, and from the reasons they stopped using a solution. Each gap needs a quote.
6. Write `next` last. It is advice, so it may go beyond the evidence, but each track names the evidence it rests on, in `why` or `who`, and says what is not known.
7. When the core job has no value themes yet, `focus` names the need with the most support, and its `text` says the themes are not built.
8. Read the whole overview once as a stranger would (see "The first-read test"), and rewrite every sentence that needs a second read. Then read it again with the "so what" test, and rewrite every sentence that leaves the reader with nothing to do or decide.

**Who the study is about** (`executor`). The map shows it first, with an icon, so readers know whose story this is:
- `label`: what these people would call themselves, in at most 4 words, singular: "Small-restaurant owner", not "Restaurant operators" or "Food-service decision maker". Add one detail only when it tells them apart from others in the story ("Small-restaurant owner", because the story also has chefs).
- `text`: one sentence a stranger can picture: who they are and what they do, in everyday words. "An owner who runs one restaurant and places every supplier order themselves."
- `icon`: the closest of the map's icons (the skeleton lists them): a cook for restaurant owners who cook, a shop for owners who run the front, a driver for delivery. Use `person` when none fits. Never pick an icon for the customers they serve.
- `others`: the people who appear in the story but are not its focus, so nobody reads the study as theirs: "their suppliers", "the chef". Leave it out when there are none.

**The first-read test.** The reader has never seen the interviews and does not know the method. Every sentence must make sense on first read:
- **Name who does what.** The bottom line starts with the people, using the label's noun: "Owners throw away…", not "The hard part is…".
- **Spell out shorthand from the interviews.** People say "the close", "the order", "the board". A stranger does not know what they mean. Write "the month-end close of a client's books" once, then the short form.
- **Things you can picture.** An action, an object, a moment: "on Sunday night", "two cases of fish". Not "the supply side", "visibility", "inefficiencies".
- **One idea per sentence.** No colon that joins two findings in the bottom line. If you need "and" twice, split it.
- **Short, common words.** "Use", not "leverage"; "how they work", not "workflow"; "problem", not "pain point". The tool refuses words of the method and warns on these words, each with a plain one to use. Keep a warned word only when it is the customers' own word, and quote it.
- **Plain language.** Every rule in "Plain language for a second-language reader" holds here: people first, common words, no idioms, digits.
- **Explain each word of the trade once.** The reader may not work in this trade. Write "a bank rule, which sorts bank payments by itself" the first time, then "bank rule". In the next steps and in `listen`, describe what the reader will see or hear, in common words: "they changed a number to make the totals agree", not "a forced entry".
- **Name every thing you count.** "3 needs that only Dana raised" tells the reader nothing unless the sentence names them. Name the 1 or 2 that matter, or leave the count out.

**The "so what" test.** After each sentence the reader asks "so what?" and "what can I do with this?". The sentence must hold the answer:
- `bottom_line`: who, what happens to them, and what it costs them in time, money or customers. "Owners throw away food every week because they order from memory, without numbers."
- `why`: one cause that a product could remove. "The stock apps they tried need a count nobody has time to do."
- `opening`: starts with a verb and says what a product must do for these people. A team can give it to a designer as the brief.
- The six answers: full sentences with the people as the subject, never a fragment. "Owners most want to throw away less food", not "Above all, less waste". `focus` reads as an instruction: "Build first for ordering the right amount." Under an answer, `text` says what the answer means for what to build or who to talk to.
- A gap: `label` says what goes wrong. `text` says when it happens and what it costs.

**Rules for every sentence:**
- **Plain words.** No method words: write "what they want to get better", not "desired outcome"; "the goal", not "core job". The tool refuses them.
- **One sentence, one idea.** The skeleton gives each sentence's word limit for this study. The tool refuses longer sentences.
- **No claim without a quote behind it.** A gap, and the quote under the people, must be quotes the KB holds. The tool refuses others.
- **No score words.** Never write "opportunity score", "importance score" or "satisfaction score", and no percentages. The tool refuses them. A need's opportunity comes only from survey ratings, and only `survey-rules.md` says where to write it. Six interviews show what people said, not how much it matters. Percentages belong only in the survey's report and the map's Survey view, as `survey-rules.md` says.
- **Say how thin it is, in the sentence itself.** When a claim rests on one person, write "one owner", not "owners". When the study has fewer than 3 conversations, the bottom line is a first signal, not a finding: write it about the people you heard ("One owner threw out two cases of fish in a week"), and say in `why` or in `learn` that it is a first guess. Do not write "above all" or "it breaks in two places" when each point has one voice.
- **Do not join two people into one story.** `context` does not show who said what. Check in the KB whether the person with the problem is also the person who tried the fix. If not, say "one owner" and "another owner".
- **A need that is already met is not a gap.** "I know my costs to the cent" shows something that works. Leave it out of the gaps.

**What to do next.** Each track is one thing the reader can start this week, without asking you how:
- Every `action` starts with a verb and holds one action, with a number and a kind of person or thing: "Talk to 4 more owners, 2 of them with more than one site." Never "wait", "consider", "explore" or "validate": they give the reader nothing to do. When an action is about people from the study, name them by the first names the map shows: "Write to Ana and Luis", not "the 2 owners who lose the most time". The reader never saw the interviews.
- Every `why` gives the evidence, then what the reader will know or can decide when the action is done: "All 5 owners run one site. These calls show if a second site changes how they order."
- `learn`: `now` while new conversations still bring new needs, or some part of the job has fewer than 3 people. Name how many more people, and which kind. The questions in `ask` are about what the person did last time, never about what they would like or would pay. `tip` is one thing to do or say in the call.
- `prototype`: `ready` only when most people raised the same need and at least one tried to solve it. Name one thing to make, in a form the reader can make in a day and with its form named: a drawing on one page, a draft message, a list. `test` says who, what they do, and the result that tells the reader to build it: "Ask Ana and Luis to place one real order from the drawing. Build it if both finish without help." `later` names what not to build yet: "Do not plan staff rotas yet." When it is `early`, `action` is the step that makes it ready ("Talk to 3 more owners, and draw it only when 3 describe the same problem"), `test` says how you would try it then, and `later` still names what to leave out.
- `market`: `early` until someone has agreed to try or pay. `action` is a first small step with people from the study: "Write to Ana and Luis, who asked to see it, and offer to show the drawing." Its evidence goes in `who` and `unknown`. `words` are phrases to reuse in messages, copied from the customers' quotes. `unknown` says what the interviews do not tell, such as price, and how to find out.

**Plan the next round** (`traits`, `rests_on` and `round` in `learn`). The goal is the fewest conversations that make the findings safer. Start from `context`'s OPEN GAPS: every gap a round names must be one of them.
- `traits`: 2 or 3 things that change how people do the job, such as team size, how inputs arrive or the tools they use, never age or city unless it changes the work. Only people whose main goal is this core job go in a value: put each in the value that fits, or in none when you do not know. Add a value nobody has only when the interviews name such people ("the owner next door runs three sites"), or the first-round plan named them (a `pw-output/interview-guide.md`, or `.pw-kb/interview-guide.md` from plugin 0.11 or earlier, written before the first interview), and say so in `why`. In later rounds keep each trait's and value's ID and label, add new values with the next free number, and move people as you learn more: the next plan compares kinds of people by ID and label.
- `rests_on`: the outcomes the bottom line and the focus stand on. OPEN GAPS marks their thin spots `main`, and lists them first.
- `round`: at most 5 entries, in the order to do them. Start with the people who can back up the `main` gaps; when there are none, start with the entry that fills the most gaps. One entry is one kind of person; `count` says how many to find. `who` names people the reader can search for or ask a contact to introduce: "Owners who order for 2 or more sites", not "multi-site operators". Keep the total close to what OPEN GAPS says the next level needs, and go above it only when the gaps need different kinds of people.
- An entry may ask one of this core job's people again instead: `{"kind": "follow_up", "interview": "04", "gaps": ["A.1.2"], "questions": [{"ask": …, "listen": …, "gaps": ["A.1.2"]}]}`, with no `count`, `who` or `traits`. The map, `review.md` and `interview-guide.md` call it "Ask Ruth".
- Ask someone again only to check a step or a need with a person who does that step, and is not yet counted on it. `follow_up_no_gain` warns otherwise.
- Never quote another person's claim to them. Ask about the last time they did the step, as in any call.
- Prefer a new person when the gap is "heard from one person" and that person is the one you would ask again: the same person saying it twice still counts once.
- Questions: about the last time they did that step, never about the need itself. To check "less risk of filing a receipt twice", ask how last month's receipts reached them, then listen. When someone else does the step (the client prints the album), ask about the last time they dealt with it. A gap of the kind "nobody yet" needs no question: talking to such a person closes it.
- How a question reads: the interviewer says it aloud, often in a second language, to a person who may hear it in a second language. Write it as you would say it across a table: under 15 words when you can, common words, no idiom, one topic. A question that joins two topics with "and" gets half an answer.
- `listen` says what to write down, then what it shows, in words of its own: "how they chose the amounts: a guess means they lack numbers". Never close every line with the same words, such as "the problem is real". Keep the second part to a few words: the limit is 15 words for the whole line. Add what would show the gap is not real only when it still fits.
- `action`, `why` and `ask` sum up the round for the Overview: `ask` holds its first 1 or 2 questions. Do not write how the last round went: the tool keeps each round's targets, and the map and `review.md` count what closed.

| Before | After |
|---|---|
| Bottom line "There is a significant opportunity in inventory management" | It says nothing a person can picture. "Owners throw away food every week because they order by gut feeling" |
| Opening "Build an app that predicts orders" | It names a feature. "Tell the owner what the week will need before the order goes out" |
| Gap "Poor tooling" | "The sheet is wrong by Wednesday" |
| Ask "Would you pay for a tool that plans your orders?" | It asks for an opinion. "Tell me about the last time you ran out of something. What did you do?" |
| Ask "Do you also throw away fish?" | It names the need, so people agree to be polite. "Walk me through last week's fish order. What happened to what was left?" |
| Today "80% use spreadsheets" | The map shows the counts. "Mostly by hand, with a paper stock sheet" |
| Bottom line "The hard part is the supply side, not the kitchen" | Who? What part? "Owners lose an hour a day chasing suppliers for deliveries" |
| Why "Ordering friction drives waste: the stack is fragmented" | Jargon. "Each supplier wants the order in a different way, so owners order from memory" |
| Label "F&B operator" | Nobody calls themselves that. "Small-restaurant owner" |
| Text "Owners and their suppliers who manage inventory" | Two groups, and a vague verb. "An owner who runs one restaurant and places every order themselves" |
| Bottom line "Owners order by gut feeling" | An idiom, and no cost. "Owners throw away food every week because they order from memory, without numbers" |
| Needs "Above all, less waste" | A fragment. Who wants it? "Owners most want to throw away less food at the end of the week" |
| Focus "On ordering the right amount" | A fragment. "Build first for ordering the right amount" |
| Action "Wait until three owners describe the same problem" | Nothing to do. "Talk to 3 more owners, and draw it only when 3 describe the same problem" |
| Action "Validate the concept with users" | Who? Doing what? "Ask Ana and Luis to place one real order from the drawing" |
| Action "Write to the 2 owners who lose the most food" | The reader cannot tell who they are. "Write to Ana and Luis, and offer to show the drawing" |
| Action "Sketch a smarter ordering flow" | What does the reader make? "Draw an order list built from last week's sales, on one page" |
| Why "4 needs come from 1 owner each" | Which needs? "Only Ana said the fish order is hard. These calls show if other owners say it too" |
| Later "Leave rotas and reports to staff for later" | It reads two ways. "Do not plan staff rotas yet" |
| Test "Show it to some owners" | No sign of success. "Ask Ana and Luis to place one real order from the drawing. Build it if both finish without help" |
| Unknown "Pricing" | So what? "Nobody said what they would pay. Ask the first owner who wants it to pay for a trial" |
| Ask "Can you tell me how you figure out your order amounts and how you keep track of what's left over?" | Long, two topics, two idioms. "Walk me through last Sunday's order, from the first item to sending it." |
| Listen "ordering habits" | What to write down? What does it show? "how they chose the amounts: a guess means they lack numbers" |
| Listen "what they threw away: it means the problem is real" | Which problem? Say it. "what they threw away: wasted food means the count came too late" |

## Writing in another language

A study has one language, `meta.language`, which `context` prints. Write every statement in it: jobs, steps, outcomes, solution groups, rationales, value themes and the overview. Quotes stay in the words people used, in the language they spoke.

- **The same rules, the same idea of short.** Everything in this file holds in every language. The tool allows about a fifth more words, because most languages need more words than English for the same idea. In Chinese, Japanese and Thai it counts letters instead.
- **Keep the forms of the method.** An outcome is still direction, metric, object of control and context, in the language's natural order. In the first batch, pick one wording for each fixed part, such as "Ridurre al minimo il tempo per…" and "Ridurre al minimo la probabilità di…", and reuse it in every later outcome, so a reviewer reads the list as one family. Do the same for a theme's need ("Aiutami a…"), and for emotional ("sentirsi…", "evitare di sentirsi…") and social jobs ("essere visto come…").
- **Use the customers' own words.** Write as the people you interviewed would say it, not as a translation of the English examples in this file. Product names stay as people say them.
- **Plain language in every language.** "Plain language for a second-language reader" holds everywhere. Use the language's everyday words and its natural word order, never English phrasing word for word, and none of the language's own idioms.
- **Plain words in every language.** The overview's rules hold everywhere: no words of the method, in English or translated ("lavoro principale", "risultato desiderato"), no percentages and no score words. The tool only knows the English words, so this check is yours.
- **An interview in a third language.** Read it in its own language, write its statements in the study's language, and quote the person's original words.
- **No abbreviations of the language's own** such as "ad es." or "z. B.": the tool only knows the English ones.

## The same person again

A person is counted once, however often you hear from them. A second call, new notes, an email or a chat from someone already in the study is a later conversation of that person. The format is in `patch-format.md`, "A later conversation with someone already in the study".

- **When.** `context` lists every person under `PEOPLE AND THEIR JOBS`, with their later conversations ("later: #2 Email 2026-10-30"). A file or a pasted text by someone on that list goes under `interactions` in the patch, never as a new interview under `interviews`. When you are not sure it is the same person (first name only, a common name, another company), ask the user once. Their first conversation is not on that line: its date and format are the `date` and `format` of their record in `.pw-kb/pw-kb.json`. A first contact may be an email or a chat too: it is then a new interview, with `format` `Email` or `Chat`.
- **What to take from it.** The same as from any transcript: quotes on steps, outcomes and current solutions, and any new related, emotional or social job. Do not write the person's job executor or core job again: quotes that support them go in `job_executor_evidence` and `core_functional_job_evidence`. A change of the core job they are linked to goes through `relink_interview`.
- **The fields.** `format` names how it happened: `Transcript`, `Notes`, `Transcript + notes`, `Email` or `Chat`. `date` is the day it happened, such as the day the email was sent; when nothing says, ask. `changed` (at most 30 words) is written only when the person's situation or answer differs from before: "Ruth now scans her clients' receipts, which she kept on paper in October." Then add "Ruth changed: …" to your report.
- **Sources.** An email or chat message the person wrote is their own words, so it is `transcript`. Notes keep their usual tags, `quoted_in_notes` or `interviewer_notes`.
- **One person per file.** A thread with answers from 2 people is saved as 2 files, one per person, each under its own person.
- **When the merge says `same_interaction`,** look at the person's later conversations in `context`. The same email pasted twice is not a new conversation: leave it out. Neither is an email or chat file that the study already holds as a cleaned copy under another name. Add `"another": true` only for a real second conversation on the same day, in the same way.
- **When the merge says `same_person`,** a new interview has the name of someone in the study: send the file under `interactions`. Add `"same_name_ok": true` only when the user said it is another person.
- **When the merge says `contact_details`,** the saved copy of an email or a chat still holds an email address or a header line. Remove it from the copy, never from the user's own file, and merge again.
- **Contradictions.** When the newer words differ from the older ones, keep both quotes; never delete one. Each quote keeps its conversation and its date, and the latest conversation says what the person does now. A tool they stopped gets a `stopped` use from the later conversation: a `solution_evidence` item with `"status": "stopped"`, citing the conversation's key, with the quote that says why.
- **Counting.** The same person saying a need again does not back it up more: only another person does. A later conversation closes a gap only when it puts the person on a step or a need they were not counted on before.
- **Not covered.** The merge finds the English header lines (`From:`, `To:`, `Cc:`, `Bcc:`, `Subject:`, `Sent:`). Headers in other languages, such as `Von:` or `Da:`, are not caught unless they hold an address, so remove them yourself.

## Evidence

- Quotes are verbatim and contiguous, and each one comes from that person's transcript.
- Prefer 1 to 3 strong quotes over many weak ones. The strongest quote describes a specific past event.
- Keep source tags honest. Interviewer notes are a paraphrase: use them, but tag them `interviewer_notes`.
- Never put words in an interviewee's mouth. A question from the interviewer is not evidence.
- A header or note line about the interview, written by someone else, is `interviewer_notes`. Quote it only when the person never says it in their own words.
- A quote that names someone who was not interviewed puts that name in the map. Pick a span without the name when one still carries the point. If none does, keep it and tell the user.

## Proposed changes: when to raise one

Raise a proposal when:
- **new_step:** the person does something the map has no step for, and it is a stage of getting the core job done, not a separate job
- **reword_step / reword_outcome:** new evidence shows the current wording misses what people actually do or measure
- **reword_core_job:** several executors' jobs no longer fit under the core job's wording, but still share it. Or the wording fails a test in "Core jobs and job maps", for example it is one step of what the group is trying to get done
- **new_core_job:** a person's own job fits none of the core jobs, and asking "why?" only meets them at "run a business". List the people it covers and draft its first steps
- **move_step:** a step serves another core job than the one it sits under
- **relink_interview:** an earlier interview is linked to the wrong core job, or to none when one now fits
- **merge_outcomes:** two outcomes share an object of control; say which one to keep
- **move_outcome:** an outcome sits under the wrong step
- **new_segment:** a kind of executor that no existing segment describes
- **merge_solutions:** two solutions are the same thing under two names; say which one to keep
- **move_solution:** a solution sits in a group whose work it does not do
- **reword_solution:** a solution has a name people would not recognise, or the wrong kind
- **reword_solution_group:** a group's name or `why` no longer fits the solutions in it

One interview rarely justifies changing the core job. Say how many interviews support the change.

## Common mistakes seen in practice

- Treating one step as the job, such as placing the order when the group is trying to stock the kitchen. Ask what the person does before it and after it.
- Stopping at the words the people share. Five people who all order produce are still restaurant owners trying to stock the kitchen.
- Naming the group by its size or its tools. Those describe a segment.
- Giving people a core job of their own because they do the job for more units. Split only for the work that is truly different, and only when it is a whole job.
- Ending the map where the arranging ends. A map whose execute stage is "place the order" covers half of the job.
- Giving people executor status for a job someone else does for them.
- Leaving out the people who do the job's main work because someone else decides part of it. They are executors of another kind.
- Putting the business's yearly or seasonal choices in the map as steps. A step is done each time the job is done.
- Dropping a need because it belongs to a related job. Give the related job its letter and steps, and record the need there.
- Forcing two groups under one core job so broad it no longer guides a map ("run a restaurant"). Split it instead.
- Splitting a job because two people use different tools or work at different scale. That is a segment, not a new job.
- Sorting a quote under the outcome that sounds closest instead of the one with the same object of control.
- Swapping IDs: always copy step and outcome IDs from `context` output, never from memory, and keep the job letter (`A.6.3`, not `6.3`).
- Adding a new solution that `context` already lists under another name. Cite it by its ID instead.
- Recording a workaround or years of know-how as a solution only. Write the outcome behind it too.
- Naming a related job after its first step. Its statement covers all its steps and all its people.
- Recording a step as a solution, or a solution as a step. The step is what they do; the solution is what they do it with.
- Naming a value theme after a job step or a feature. A theme is the need behind several outcomes, in the person's voice.
- Renaming or regrouping value themes on every update. Keep what the team already uses, and add to it.
