# Changelog

Changes to the productweaver plugin, newest first. Versions follow semantic
versioning. Releases after 0.8.0 group their changes under What's new, What's
improved and What's fixed.

## 0.23.1 — 2026-12-12

### What's improved

- **pw-about shows the folder it works in, and the link to its map.** The
  summary has a new Folder line, with your home folder shown as ~. When the
  study has a discovery map, a Map line gives its full link, so you can open
  it in one click. The block for a bug report leaves both out, as a folder's
  name can name a client.

## 0.23.0 — 2026-12-11

### What's new

- **The Survey view shows the main points first.** It now opens with the 3
  needs that look most unmet, in large type, beside the chart of all needs;
  the 3 are drawn with a thicker edge on the chart. Under them come the
  other needs that look unmet. The value theme buttons now filter this list
  as well as the chart.
- **People who rate alike.** The Survey view now groups the people whose
  estimated ratings agree: who they are, on how many needs they agree, and
  the needs that are a pain for all of them. Two people are compared only
  when both have ratings for 5 needs or more. Each group says "Estimate".
- **Who rated what.** At the end of the Survey view, a folded grid shows
  every rating: one row for each need, one column for each person, the
  people who rate alike side by side. A box holds how much the need matters
  to the person and how well it is served today, and its colour says
  whether it is a pain, in between or fine. Select a box to read the
  person's words and why the assistant rated it so.
- **You can fold the map's sidebar and legend away.** In the Map view, the
  small arrow beside the People and Progress tabs hides the sidebar, so the
  map gets the full width; the People button in the map's toolbar brings it
  back. The arrow in the corner of the legend folds it into a small "Key"
  button; click it to open the legend again. The map remembers your choice
  the next time you open it.

## 0.22.0 — 2026-12-10

### What's new

- **Each rated need shows its opportunity.** Once the answers are estimated,
  every need with ratings gets an opportunity from 0 to 20: how much it
  matters, plus how much more it matters than it is served today. The map
  shows it in the Survey view (the chart's tooltips, a new table column, and
  the list of what looks unmet), in the details of an outcome, and in the
  Value themes view. After an estimate, the assistant gives it for each of
  the needs that look most unmet.
- **"What looks unmet" is easier to scan.** Each need now starts with its
  opportunity as a large number, with a small bar and a small "Estimate"
  label beside it, and the list puts the highest opportunity first.
- **The details of a need in the Survey view are easier to read.** A card
  at the top shows its opportunity, how much it matters and how well it is
  served, each with a small bar. Below, each person's name and ratings sit
  on one line, then their words, then a short note on why the assistant
  rated it so. Repeated labels are gone.

### What's improved

- **The value theme cards are shorter.** In the map's Value themes view, the
  three parts of each card (measures of success, what people use today, and
  in their words) are now closed until you click one. Each part still shows
  its name and its count, and "In their words" now shows how many quotes it
  has. A part you open stays open when the map updates, and printing the map
  opens every part.

## 0.21.1 — 2026-12-02

### What's fixed

- **The map's header no longer hides behind its views.** In a map with
  both a Survey and a Glossary view, on a screen about 1280 pixels wide,
  the views covered the end of "Customer discovery map" at the top left.
  Now those words step aside when there is no room for them, and come back
  on a wider screen.

## 0.21.0 — 2026-12-02

### What's new

- **A glossary of your customers' words.** Say "Make me a glossary of this
  market": your assistant writes the words a newcomer meets first, about 20
  to 40, each with what it means: words of the trade, short forms, roles,
  kinds of organizations and tools. It works before your first interview
  too. After that, every batch of interviews adds new words and quotes. Each
  word says if your assistant wrote it ("not heard yet") or how many people
  said it ("Heard from 3 of 6 people"). Tell your assistant to change or
  drop a word. The map has a new Glossary view, and its words are
  underlined in the map's text, with a short card when you point at one.
- **`pw-start` names the glossary to people new to a market.** When you
  have no interviews yet, it now says in one line that `pw-discovery` can
  write the glossary before your first call.

### What's improved

- **The value theme card is easier to scan.** In the map's Value themes
  view, each theme card now has three labeled parts, each with a count:
  measures of success, what people use today, and in their words.

## 0.20.0 — 2026-11-30

### What's new

- **A study can be marked as internal.** Say "mark this study as internal"
  to your assistant, or set `PW_INTERNAL=1` in your environment. Its usage
  events then carry `"internal": true`, so tests by the Product Weaver team
  are left out of the statistics. It changes nothing else, and the usage
  question is still asked.

### What's improved

- **`pw-discovery` sends less text to the model.** Your assistant now reads
  its rules files together, and your interviews in one or two goes, instead
  of one file at a time. Each message it sends carries the whole
  conversation again, so fewer messages mean less text sent. In one test
  run, adding 3 interviews to a study sent about a third less.
- **An open map shows the new interviews while the overview is written.**
  When your assistant has added new interviews but not yet written the
  overview, an open map now shows the Map view, with the new needs, and its
  Overview says that the written findings come when your assistant is done.
  Before, the map could open on an Overview that did not show the new
  interviews yet.

## 0.19.0 — 2026-11-24

### What's new

- **Related jobs keep their needs, and the map shows them.** Work that the
  same people do beside the main goal, such as planning the season, is a
  related job. When several people do it, or someone says what they need
  from it, your assistant now gives it its own steps and measures of
  success, so those needs are no longer lost. On the map, a "related jobs"
  box sits under the main goal, closed until you click it. A click on a
  related job shows its own map, with the main goal above it as the way
  back.

### What's improved

- **`pw-discovery` names the goal for the whole group of people.** The
  goal of a study is now what a group of people is trying to get done, in a
  few words, such as "Restaurant owners trying to stock the kitchen". Before,
  your assistant could stop at one step of the job, or at the words of the
  people it heard. It now checks the goal against eight tests: the goal has
  an end, is the whole job and one job, holds no measure of success and no
  tool, uses a clear verb, and names its group by role only. A study you
  already have keeps its goal until you ask to change it.
- **A workaround now also gives a need.** When someone gets by with a habit,
  a rule of thumb or know-how built over years, your assistant records it
  as what they use today and also writes the need behind it. Before, such a
  need could be missing from the map. The tool now also warns your assistant
  when it records such a habit without a need, and when it quotes a person
  on a related job without counting them among the people who do it.

- **The README's install steps follow today's apps.** The steps for the
  Claude desktop app use its new menu (Plugins, where it said Customize),
  and no longer speak of Cowork, which the app merged with Chat. The
  ChatGPT desktop app gets its own steps, with no terminal. In the Claude
  desktop app there is nothing else to install: Python 3.9 or newer is
  named as a need of Claude Code, the Codex CLI and the Copilot CLI only.

## 0.18.2 — 2026-11-20

### What's improved

- **`pw-discovery` keeps your study safer.** When it cannot run Python on
  your machine, your assistant now stops and says what is missing, and does
  not try to build the study in the chat. Before any change it has to make
  by hand, it first saves a backup of the study. It no longer writes use
  cases by hand, because this version has no tool for them.
- **Saving the study copes with a busy file.** On Windows another program
  can hold a file for a moment. The study and the usage settings are now
  saved like the map: the tool tries again before it gives up.
- **A first email or chat is always checked for addresses.** When your
  assistant records a new person's conversation under a format name the tool
  does not know, such as "email" in small letters, the tool now refuses it
  and names the five it accepts. Before, such a message was stored as it was
  and skipped the check for addresses and header lines.
- **A survey, an estimate and an overview are held to the study's schema.**
  The tool now checks each survey and estimate it writes against its
  definition in `kb-schema.json`, and writes nothing when one breaks it. A
  stored overview must have every part the tool has always written.
- **For people who build on a study: the context has a schema.** The new
  `references/context-schema.json` describes what `kb_tool.py context
  --json` prints.
- **The PW logo is back.** The plugin's icon and the map's title bar show
  the Product Weaver PW circle again, the same logo productweaver.com
  uses. It reads on light and dark backgrounds.

## 0.18.1 — 2026-11-20

### What's improved

- **`pw-about` is clearer when something goes wrong.** When its script
  cannot run or does not finish, your assistant shows what it knows and the
  error, and does not guess. Each warning now comes with one thing to do,
  and the note on the bug report block says what it hides: your home folder
  and login name, not every folder name. In another language, the plain
  sentences are translated too.

## 0.18.0 — 2026-11-18

### What's new

- **A survey from your study, and a first estimate.** Say "create the
  survey": your assistant writes a survey from the needs of one goal, at most
  30, and asks for each need how much it matters and how well it is served
  today. Say "estimate the answers": it rates each need as each person you
  interviewed would, each rating resting on one of their quotes, and leaves a
  rating empty when the interviews say nothing. The map's new Survey view
  shows the questions and, always marked as an estimate, which needs look
  unmet. Both are made on your machine; sending the survey to real people is
  not in this version. A need's figures come from the average rating; once
  more than 30 people have ratings, they come from the share who rate a need
  4 or 5, as in classic ODI.

### What's improved

- **Needs that mean the same thing are merged first.** Before it writes the
  survey, your assistant merges two needs a person could not rate
  differently, and names each merge. If two should stay apart, say so before
  you add more interviews, and it puts them back.
- **The review sheet and "What should I do next?" know the survey.**
  `review.md` has a Survey section, the same as the map's view. Once a study
  has value themes, the next step is the survey, then the estimate. A survey
  that misses new needs is marked out of date, with the reason.

## 0.17.2 — 2026-11-17

### What's improved

- **A new icon.** The plugin's icon is the new Product Weaver mark, the
  same one the map and productweaver.com use.
- **The map says it comes from Product Weaver.** The map's title bar now
  shows the new Product Weaver logo (light and dark versions) and name, with
  "Customer discovery map" next to them. The study's title and what it was
  built from moved to a row of their own, and the view switch sits in the middle of the bar.

### What's fixed

- **No more maps in half Italian, half English.** In a study in another
  language, the map could show text such as "Copia the intervista guide":
  the assistant had swapped single words instead of writing each label in
  the language, and the plugin kept it. Now `kb_tool labels --add` refuses a
  label that still reads as English and says which one. Labels saved before
  that read as English show in plain English and count as missing, so your
  assistant writes them again in your language the next time you work on the
  study.

## 0.17.1 — 2026-11-17

### What's new

- **Which version do I have?** Ask "Which version of Product Weaver do I
  have?" or say `pw-about`. The new `pw-about` skill shows the version, the
  folder the plugin is loaded from, your assistant and model, your system and
  Python, the study in the folder and whether usage statistics are on. Add
  "for a bug report" to get a block to paste: it hides your home folder and
  login name, and holds no study content.
- **Am I up to date?** Only when you ask, `pw-about` checks
  productweaver.com for a newer version and says how to update. Nothing else
  in it goes online.

## 0.17.0 — 2026-11-17

### What's new

- **Talk to someone again.** When you hear again from someone you already
  interviewed, a follow-up call, notes or an answer by email, your assistant
  adds it to the same person, not to a new one. The map shows every
  conversation with them ("Interactions with" their name) and what changed
  between them. Emails and chats are kept as text in `.pw-kb/transcripts/`.
- **The plan can suggest one person to ask again.** When a person is the best
  way to settle an open question, the plan for your next interviews says
  "Ask" and their name, and the interview kit gets a sheet for that
  conversation.

### What's improved

- **Who uses a tool follows the latest conversation.** If someone told you
  in March that they use a tool and in June that they stopped, the study now
  shows that they stopped.

### What's fixed

- **An open map no longer stays on "Updating" after a follow-up.** A batch
  that held only a follow-up conversation never counted as read, so the map
  kept saying the study was being updated. The map now counts it, and while
  your assistant is still writing the overview it says what is in so far
  instead of "Updated just now".

### Good to know

- Once a study holds a follow-up conversation or a planned follow-up,
  everyone who works on it needs version 0.17.0. Older versions refuse such
  a study and ask you to update.
- Your assistant saves emails and chats without headers, addresses, phone
  numbers or signatures, and the merge refuses a copy that still holds an
  email address or a header line.

## 0.16.0 — 2026-11-16

### What's new

- **Fewer approval prompts, less waiting.** Your assistant needs fewer
  commands for each batch of interviews. Each command checks everything
  before it changes your study, so the assistant runs it once, with no test
  run first. In Claude Code, that means fewer questions asking you to
  approve a command.
- **The map is up to date after every step.** When your assistant adds
  interviews, writes the Overview, groups the measures of success into value
  themes or acts on one of your decisions, the map and the review sheet are
  updated in the same step. A map you have open updates itself after each
  one.

### What's improved

- **The Overview is refused less often.** A sentence of the Overview that is
  a little over its word limit, by a quarter at most, is now kept, and your
  assistant gets a note to make it shorter. The statements about your
  interviews keep their limits.
- **Your assistant starts the Overview from a form.** `kb_tool overview
  --skeleton A` gives the file to fill in, with the word limits of your
  study, so the assistant gets its shape right the first time. A form saved
  without filling it in is refused.
- **You hear how far a batch is.** In a batch of 4 or more interviews, your
  assistant tells you when half of them are read. When it starts a study, it
  says how long the first batch takes: about 1.5 minutes per interview, plus
  2, the same estimate an open map shows.
- **The guide for your first interviews stays** until your study's first
  Overview, so the kinds of people you planned to meet shape the first plan.

### What's fixed

- **Claude Code refused some commands.** The assistant sometimes kept the
  script's path in a shell variable, or ran it in a loop. Claude Code cannot
  check such a command, so it asked you to approve it, or refused it. The
  skills now tell the assistant to write each command out in full.

### Good to know

- A map you keep open while your assistant works reloads twice for a batch:
  after the new interviews, and after the Overview.

## 0.15.0 — 2026-11-16

### What's new

- **The discovery map updates itself.** Leave it open while you work. A few
  seconds after each run it reloads in place: the same view, zoom, chosen
  goal and open panel. It waits while a window is open, you are printing or
  you have text selected, and shows "New version ready · Show it" meanwhile.
  A map in a background tab is already up to date when you come back to it.
- **It says when it changed.** The title bar shows "Updated 5 minutes ago".
  While your assistant reads a batch, it says "Updating" and about how long
  is left (about 1.5 minutes per interview, plus 2). A copy of the map that
  cannot update by itself, such as one shown inside a chat, says so.
- **It says what changed.** After each update a short card opens right
  under the time in the title bar and lists it, such as "Updated just now: 3
  new conversations, 12 new measures of success, a new overview". If you
  were away, it waits for you, and the tab's title starts with a dot. Click
  the time whenever you like to see it again, right where you clicked; it
  stays until you close it.
- **New tags.** Each new conversation, measure of success, solution and
  group of solutions has a blue New tag until you have seen it. A closed
  step says how many new measures it holds.

### What's improved

- `kb_tool context --batch N` says how long a batch of N interviews takes,
  so the assistant can tell you, and an open map shows it too.
- `kb_tool map` writes the map in one step (a temporary file, then a swap),
  so an open map never reads half a file. It also writes
  `pw-output/.map-live/status.js`, a small file git ignores, with no names
  or quotes.

### Good to know

- A map made by plugin 0.14 or earlier does not update by itself. Reload it
  once after this update; from then on it does. The assistant tells you
  when.
- A study in another language than English gets about 30 new labels to
  translate at the next run.

## 0.14.2 — 2026-11-16

### What's fixed

- **Solutions and Value themes sit in the middle of the window.** On a wide
  window they stuck to the left edge and left an empty band on the right.
  All four views (Overview, Solutions, Value themes, Next interviews) now
  share one centered column with the same edges. On a wide window Value
  themes shows two themes side by side, not three, so the customers' words
  have more room.

### What's improved

- **Solutions and Value themes read like the other views.** The text under
  each title is larger, "Stopped using" and "In no theme yet" have the same
  heading size as the headings in Next interviews, and a study with no
  solutions or no themes yet says so in the same box the Overview uses.

## 0.14.1 — 2026-11-16

### What's new

- **An interview kit to print.** In Next interviews, "Print the interview kit"
  gives a page that plans the round, then one sheet for each call. The plan
  lists who to book, what to check before you book, the message to send and
  how sure the study is now. Each call sheet has the words to start and end
  the call, the questions in order, what to write down and why, lines for your
  notes, and what to say if an answer is short. Choose "Save as PDF" in the
  print window to keep it as a file: it is named after your study and the
  date. When new conversations came in after the plan was written, the kit
  says so at the top. When the planned calls back up no open gap, there is
  nothing to print until your assistant writes a new plan.

### What's fixed

- **A title that promises what the round does.** "Talk to 3 more people to back
  up 15 thin spots" now counts only the thin spots the planned conversations
  back up (7 in that study), not every open one.
- **No more ".," or ".." in "Still open".** The needs in the list lose their
  own full stops.

## 0.14.0 — 2026-11-15

### What's new

- **A discovery map that looks like a Mac app.** The map now follows the look
  of macOS and Safari. A short title bar holds the study's name, the views in
  the middle and two round help buttons. The people list floats on the left,
  search and zoom float over the map as glass bars, and the details of a box
  slide in on the right. Text and cards stay solid and easy to read. The
  glass turns solid when Reduce transparency is on, and dark mode follows your
  Mac.
- **Colors that show progress.** Blue is now the color of everything you click
  and read. Green, orange and red only show where something stands. The bar on
  each step and measure of success is red when no one talked about it yet,
  orange when 1 or 2 people did, and green from 3 people. "How sure is this?"
  goes from red to orange to green. In Next interviews, "Last round closed
  ... gaps" turns green when your calls filled them.

### What's improved

- **The study's numbers moved into the Overview.** Conversations, quotes,
  steps, measures of success and solutions now close the Overview's first
  block, in big figures. Click the solutions to open them. The title bar
  gets the room for the study's title.
- **Two letters for each person**, such as AR for Amy Richardson, so a person
  never looks like the letter of a core job.
- Measures of success are now cards with a blue target, and "Other people"
  among the solutions is indigo, not pink, so red only means "no one yet".
- In a study in another language, 5 short texts about the colors are new. The
  assistant translates them at the next run, as it does for any new label.

## 0.13.2 — 2026-11-15

### What's improved

- **A clearer first paragraph in the README.** It now says in plain words
  that Product Weaver is a plugin for AI assistants such as Claude,
  ChatGPT/Codex and Copilot, and that it builds one knowledge base from your
  interviews that grows with every batch. Nothing in the plugin's behaviour
  changed.

## 0.13.1 — 2026-11-15

### What's improved

- **A README that shows the result first.** The plugin's front page now opens
  with a picture of the discovery map and what you get, then a 10-minute way
  to try it with 6 sample interviews, so you can see it work before you use
  your own. Install steps come next, one section per assistant, and the
  steps for the Claude desktop app now follow its menus one by one. Under
  "Can you trust it?" you find what runs on your computer and what is sent.
  A short list of fixes for common problems follows. Nothing in the plugin's
  behaviour changed.

## 0.13.0 — 2026-11-15

### What's new

- **Confirm what your study is about with one click, in the chat.** After
  your first interviews, the assistant shows what these people are trying to
  get done, with three of its steps, and asks: "Is that right?" Choose
  "Yes, that's it", or say what to change, and the map updates at once. You
  no longer have to find a code in the map and type "approve P1". Other
  decisions are asked the same way, at most three at a time.
- **With no interviews yet, see where your calls lead.** Next to the guide
  for your first interviews, pw-start now links to the example study, so you
  can see the map you will have after your calls.

### What's improved

- **Findings you understand at first reading, and next steps you can start
  this week.** The assistant now writes the Overview, the value themes and
  the interview guide for people who read in a second language: short
  sentences that start with the people, common words, no idioms, digits
  for numbers. The main finding says what the problem costs these people.
  Each next step starts with a verb and names how many people, of which
  kind. A test says what result tells you to go on. Interview questions
  are short enough to say aloud, and each "listen for" line says what to
  write down and what it shows.
- **An interview guide a first-time interviewer can follow.** The guide now
  starts with five short steps, "How to use this guide", from finding the
  people to giving the transcript to your assistant. Under each kind of
  person it lists what to check before you book the call, and what the
  study learns from the call, in plain words with no codes. It ends with
  "More help for your calls": a message to ask for a call, how to get a
  transcript, the words to open and end the call, what to ask when an
  answer is short, and what to say if they ask what you are building. If your study
  is in another language, the assistant writes these new lines in your
  language the next time it updates the map.
- **The map opens on what you learned and what to do now.** Under the main
  finding, the Overview now shows "Decisions for you": each one as a plain
  question, why it is asked, how many people back it, and two replies
  written out in full, such as "In my Product Weaver study, the goal is
  right: …", each with a Copy button, so you see what you will say. No
  codes to look up. The review sheet lists the same replies under each
  decision. Next interviews and the
  Progress tab list the same decisions with the same words. "What to do
  next" is open from the start, and the step to start with is marked.
- **One name and one verb.** The chat, the map and the review sheet all say
  "Decisions for you", and they ask you to confirm. The line under the
  map's title, "This goal waits for you to confirm it", takes you to the
  decision.
- **A quieter map.** "Open a study file" moved from the top of the map to
  How it was built; dropping a study file on the map still works. In the
  details panel, the method's own words, such as the formal statement, sit
  behind a small "Method details" toggle, after the plain words.
- In a study that is not in English, the assistant writes the 13 new labels
  of the map and the review sheet in your language the next time it runs.
  Until then they show in English.

### What's fixed

- **No crash when the output is cut short.** When the assistant read only
  the first lines of a long `kb_tool` output, for example with `| head`,
  the tool showed an error and logged a crash. Now it stops quietly and
  logs `output_closed`.
- **Confirming the goal no longer marks your findings out of date.** After
  a click on "Yes, that's it", the map said the findings were written
  before the latest conversations. Confirming changes nothing the overview
  says, so it now stays as it was.

## 0.12.0 — 2026-11-14

### What's improved

- **Your map, review sheet and interview guide are in a folder you can
  see.** They now go to `pw-output/`, next to the study's `.pw-kb/` folder,
  which Finder and most file dialogs hide because its name starts with a
  dot. Open `pw-output/discovery-map.html` with a double-click. The end of
  the map's Overview says which folder it is saved in.
- **One click in the chat opens the map.** Each run ends with one link, or
  a file card where your app shows one, that opens the map. The interview
  guide and the decisions waiting are in the map's Next interviews tab,
  where you can print or copy the guide. `review.md` and
  `interview-guide.md` stay in `pw-output/` as text copies.
- **The map keeps your place.** Reload it after an update and it stays on
  the view you were reading.
- **Your study moves over by itself.** The next run removes the old copies
  from `.pw-kb/` and says once that the files moved. `pw-output/` follows
  your git choice: kept out of git when the study is, shared when it is.
  Everyone who works on a shared study should update the plugin, so the
  files are not written back into `.pw-kb/`.

## 0.11.4 — 2026-11-14

### What's fixed

- **In Cowork, a short drop of the link to your computer no longer stops
  the study.** A Cowork task runs in the cloud and reaches your folder
  through the Claude desktop app, over a link that sometimes drops for a
  few seconds. The assistant used to stop at the first failed call and say
  it could not read your interviews, until you asked it to retry. Now it
  waits and tries again by itself, up to three times. If the link stays
  down, it says so in one or two lines, asks you to check that the app is
  open and the computer awake, and goes on from where it stopped when you
  say "Try again". It also fetches your files once and saves them back
  once, so the run depends less on the link, and it never says the study
  is saved when saving failed.

## 0.11.3 — 2026-11-14

### What's fixed

- **In Cowork, the study is saved in your folder.** With a folder connected
  to a Cowork task or to its project, the map, the review sheet and the
  study now go into that folder's `.pw-kb/`. Before, the assistant could
  build the study in Cowork's temporary folder and show the map and the
  review sheet in the chat. A later task in the same project now finds the
  study there and adds to it. The study is handed back in the chat only
  when the interviews were uploaded to the chat, as on claude.ai or
  ChatGPT.

## 0.11.2 — 2026-11-13

### What's improved

- **Claude Desktop is named correctly in usage statistics.** The skill now
  says which name Claude Desktop uses: `claude-cowork` in a Cowork task,
  `claude-code` in its Code tab and `claude-ai` in a chat. An assistant in a
  Cowork task had passed `claude-ai`.
- **The usage README says how to let Claude Desktop send.** A Cowork task
  reaches www.productweaver.com only after you allow it under Settings,
  Capabilities, Additional allowed domains. Until then the events wait in
  the study folder and leave from the next session where the network is
  open.

### What's fixed

- **The usage README now says it also reads git's index.** To tell whether
  git tracks the run log, the plugin reads `.pw-kb/.gitignore` and git's
  index, looking only for the run log's path. The README had said it reads
  only the run log and two things in `pw-kb.json`.

## 0.11.1 — 2026-11-13

### What's fixed

- **No more crash where an old jsonschema is installed.** Where Python had
  the jsonschema package older than 4.0 (one Claude Desktop sandbox had
  3.2), merging interviews, checking the study and other commands stopped
  with an `AttributeError`. The tool now uses its own built-in check there,
  as it already did where jsonschema is missing. `kb_tool` 0.12.1; the KB
  schema stays 3.

## 0.11.0 — 2026-11-13

### What's new

- **Usage statistics, only if you say yes.** The first time you work on a
  study, the assistant asks once whether to share usage statistics with
  Product Weaver. Each person who gets the study through git answers for
  themselves; the choice stays with the folder, so delete `.pw-kb/usage/`
  before you hand a study over. Without a yes, nothing is recorded or sent.
  - **What is sent:** small events that show which parts of the plugin work and
    which do not: which steps ran, how long they took, counts, error codes and
    versions. Each event carries a random study number, made when you say yes.
    Never your interviews, names, quotes, prompts or file names.
  - **Where to see it:** `.pw-kb/usage/sent.jsonl` holds every event exactly as
    it left.
  - **How to stop:** say "stop sharing" to your assistant, or set
    `KB_TOOL_USAGE=0` or `DO_NOT_TRACK=1` in your environment.

  The plugin sends nothing unless you turn on usage statistics for a study. The
  new files are in `.pw-kb/usage/`. The details are on
  https://www.productweaver.com/privacy.

## 0.10.0 — 2026-11-13

### What's new

- **Get started.** A new skill, pw-start. Say "Help me get started with
  Product Weaver" (in Claude Code, `/pw-start`), and it looks at your folder
  and gets you to one useful result:
  - **with interview transcripts:** your discovery map, built and opened;
  - **with none yet:** three questions, then a guide for your first round of
    interviews, `.pw-kb/interview-guide.md`. It says who to talk to, how to
    ask for a talk, how to record it, what to ask and what to listen for;
  - **with a study already:** ask "What should I do next?" and it names one
    step, with the words to say.

  In Codex it is the plugin's setup skill, with three starter prompts.

### What's improved

- **Every report ends with one next step**, a "Next:" line with the words to
  say.
- **Your first study builds on your plan.** When you planned your first
  interviews with pw-start, the first batch reads that guide. Kinds of people
  you planned but have not talked to yet show up as gaps.
- **Chats that forget their files keep your study.** In a chat where you
  attach the transcripts and the files are gone afterwards, such as ChatGPT,
  the assistant hands back the whole study folder with the map. Upload it
  with your next interviews and the study keeps growing.

## 0.9.0 — 2026-11-13

### What's new

- **Next interviews.** The discovery map has a new view that plans your next
  round of conversations. It shows:
  - how sure you can be now, and how many more conversations reach the
    next level;
  - who to talk to next, as one card per kind of person, each with the
    thin spots it backs up and the questions to ask;
  - a grid of the kinds of people you have heard from, with the missing
    ones marked;
  - every gap that still rests on few voices, with the ones under the main
    finding first.

  Your assistant writes the plan with the overview; the map counts the gaps
  itself. The view replaces the "Ask next" tab. Proposals and people linked
  to no main goal move to the Progress tab, under "Waiting for the team".
- **Interview guide.** `review` also writes `.pw-kb/interview-guide.md`: who
  to find, what to ask and what to listen for, ready to take into the calls.
  The map can copy it, or print the plan.
- **How the last round went.** After a new batch, the plan says how many of
  the last round's gaps it closed.

### What's improved

- **The Progress tab starts with how sure you can be.** A card at the top
  shows the level, how many more conversations reach the next one, and a
  button that opens the interview guide: the fewest conversations that would
  make you surer, and what to ask. It is amber until the study shows a clear
  pattern.
- **review.md's "Next interviews"** replaces "Ask about these next": where
  the study stands, the plan, and every thin spot by group. It is always
  there, even when no step is thin.
- **The chat report** gives the next interviews in a few lines: who to talk
  to and the top questions.
- **`context`** lists the open gaps of each main goal, ranked, with who backs
  each one, how far the next level is, and each person's tags, so your
  assistant plans the next round from them.
- **A step's count of people** now includes those quoted on its measures of
  success, as the map always counted. The review sheet and `context` show the
  same number as the map.
- **`kb_tool.py` has room to grow.** The code of `migrate` moved into
  `scripts/kb_migrate.py`, which `kb_tool.py` loads only for that command.
  `kb_tool` 0.12.0; the KB schema stays 3.

### What's fixed

- **The Progress chart no longer covers the text under it.** In the map's
  Progress tab, the "Measures of success heard so far" chart drew over its
  explanation on most screens.
- **Map header lines up.** In the first line of the discovery map, "Product
  Weaver" and "Customer discovery map" now sit on one baseline. The brand
  name was about 3 pixels higher.

## 0.8.0 — 2026-11-12

- **Runs with Python alone.** The skill's script now uses only Python's
  standard library: no uv, no PyYAML, nothing to download. It works in
  assistants whose sandbox cannot reach the internet, such as ChatGPT Work,
  where the plugin failed because PyYAML could not be installed.
- **The study's files are now JSON.** The knowledge base is
  `.pw-kb/pw-kb.json`, the study's own text for the map and the review sheet
  is `.pw-kb/labels.json`, and the batches, value themes and overview the
  assistant writes are JSON files too.
- **What you do about a study made with 0.7.0 or earlier:** nothing by hand.
  The first time you use it, the assistant runs `kb_tool migrate` once. That
  one time needs PyYAML, as before; the assistant tells you if it is missing.
  The YAML files are kept in `.pw-kb/backups/`, and old batch files in
  `patches/` stay as they are. If people share a study through git, update
  the plugin for everyone at the same time: an older version cannot read the
  JSON files.
- `.docx` transcripts no longer need python-docx; the text is read exactly as
  before, so quotes and checks are unchanged. `.pdf` transcripts still use
  pypdf when it is installed. Without it, the assistant saves the PDF's text,
  word for word, as a `.txt` file in `.pw-kb/transcripts/` and quotes that.
- Each discovery map is about 110 KB smaller: it no longer carries a YAML
  reader. Its "Open file" button opens `pw-kb.json`, and says what to do when
  given a YAML file from an earlier version. A study in another language
  shows three of the map's messages about opening a file in English until the
  assistant translates them again.
- `kb_tool` 0.11.0, KB schema 3. A JSON file that will not load now gets an
  error with the line, the column and the line itself, so the assistant can
  fix it. If you copied the tool into `.pw-kb/tools/`, copy the new files and
  delete `kb_tool.py.lock` and `js-yaml.js` there.

## 0.7.0 — 2026-11-12

- **A study can be in the interviews' language.** When a new study starts
  and the interviews are not in English, the assistant asks once, with your
  assistant's own question buttons, whether to write the study in the
  interviews' language or in English. The choices are named in their own
  language, for example "Italiano, come le interviste" and "English", and the
  question comes together with the git question, so you are asked once. Your
  answer is kept in the study (`meta.language`), and later batches follow it.
- **Everything you read follows that language.** The statements, the
  overview and the value themes are written in it, and so are the map's own
  buttons, headings and help, and the review sheet. The assistant translates
  the map's and the review sheet's text once, at the start of the study, and
  keeps it in `.pw-kb/labels.yaml`. Quotes stay in the words people used.
  Studies made before this version stay in English.
- The writing checks follow the language too: about a fifth more words in
  most languages, letters instead of words in Chinese, Japanese and Thai, and
  the English openings "Minimize…" and "Help me…" are checked in English
  studies only. A study can set its own openings in `meta.style`.
- The review sheet now writes "1 core job" and "1 interview", not "1 core
  jobs".
- `kb_tool` 0.10.0: `init --language`, and a new `labels` command that sets a
  new study's language, writes the text still to translate, and checks and
  keeps the translation (`--add`). The map's and the review sheet's English
  text ships as `assets/labels-en.js`; if you copied the tool into
  `.pw-kb/tools/`, copy it with the template.

## 0.6.0 — 2026-11-12

- **The Overview now starts with who the study is about.** A card at the top
  shows an icon, a short name such as "Small-firm bookkeeper", one sentence
  about them, the people you talked to, and who else appears in the story but
  is not its focus (for example "their clients"). The same name stays in view
  on the left while you scroll. The assistant writes it with the overview and
  picks the icon from 21 built in ones. An overview written before this
  version shows the core job's executor instead, and the assistant rewrites it
  on its next run.
- **Plainer words in the Overview.** The map's own labels are easier to read
  on first try: "The main finding so far", "What goes wrong for them today?",
  "What should you build for first?", "6 people" instead of "6 use one", and
  "the last 2 added no new needs" instead of "brought 0 needs nobody had
  named before". A gap that names a tool no longer reads "Hurts today: Client
  portal".
- **The map says when it was made, and by which version.** A small note at
  the end of the Overview reads, for example, "This file was made by the
  Product Weaver plugin 0.6.0 on Nov 12, 2026, 9:30 AM PST". The version
  comes from the plugin's own manifest.
- **Links to productweaver.com carry fixed tags.** The links in the map and
  in the review sheet tell the site which file and which link a visit came
  from (`utm_source=productweaver-plugin`, `utm_medium=discovery-map` or
  `review-sheet`, `utm_content` for the place). They never hold anything from
  your study. A map shown on productweaver.com itself links without them.
- The YAML reader the map uses (js-yaml) now ships as its own file,
  `assets/js-yaml.js`, so the map template stays under the plugin
  directory's size limit. `map` puts it inside each map as before: a map is
  still one file that works offline, and maps look the same. If you copied
  the tool into `.pw-kb/tools/`, copy `js-yaml.js` with the template.
- `kb_tool` 0.9.0. `overview` needs the new `executor` part, refuses words of
  the method such as "core job" or "desired outcome", and warns on vague words
  such as "pain point" or "workflow", each with a plain word to use. New
  writing rules ("The first-read test") in `pw-rules.md`.
- The plugin's home and documentation links now point to
  [productweaver.com/plugin](https://www.productweaver.com/plugin), with the
  install guide, an example study and a guide to analyzing customer
  interviews. New keywords (customer discovery, user research, interview
  analysis, JTBD, voice of the customer) help people find the plugin in
  directories.
- The README opens with one sentence that says what the plugin does.

## 0.5.1 — 2026-11-11

- **Calmer navigation in the discovery map.** Scrolling with a trackpad or a
  mouse wheel now moves the map. To zoom, pinch, or hold Ctrl or ⌘ while you
  scroll. The zoom follows how far you pinch, so one swipe no longer jumps
  from the smallest view to the biggest. Two-finger pinch works on phones and
  tablets, and the map can no longer be scrolled out of sight.
- **Each kind of box on the map has its own look.** A step is a white card
  with its number, a measure of success is a green box with a target, and a
  solution is a rounded pill with an icon for its kind. Under an open step, a
  caption names each group: "Measures of success" and "What they use today".
  The legend starts with a key that draws the three kinds. The green bar on
  the left now always means how many people said it.

## 0.5.0 — 2026-11-11

- **The skill is now called pw-discovery** (it was distill-kb). In Claude
  Code, call it with `/productweaver:pw-discovery`; in Copilot CLI, with
  `/pw-discovery`; in Codex, type `$` and pick pw-discovery. Asking in plain
  words works as before. Studies in `.pw-kb/` need no change.

## 0.4.0 — 2026-11-11

- **An Overview view in the discovery map, and the map opens on it.** It tells
  the study as a short story in six steps, for a person who does not know the
  method: who you listened to, what they try to get done, how they do it
  today, where that falls short, what they most want to get better, and where
  a new solution should focus. Each step has a question, a one-sentence answer
  and a link to the view with the detail.
- **What to do next.** On top of the story, a block that opens on a click
  gives three next steps: keep learning, prototype, and go to market. Each has
  a status, such as "Ready to sketch" or "Too early to sell", and the evidence
  it rests on. They are advice from the assistant, not findings.
- The view also shows how sure the findings are, on four levels from "A hunch"
  to "Confirmed by a survey", and the needs the most people raised with what
  they use today at that step. These are counted from the conversations. They
  are not a survey score.
- The assistant now writes the overview at the end of each run, with the new
  `kb_tool overview` command. It refuses a quote or a solution the knowledge
  base does not hold. New interviews mark the overview out of date.
- **Value themes.** Ask the assistant for value themes and it groups a core
  job's desired outcomes into a few needs in the customer's voice, such as
  "Help me order what the week will really need". A theme may gather outcomes
  from several job steps, and an outcome may sit in two themes. Use the themes
  to sort ideas into.
- The new `kb_tool themes` command checks and writes one core job's themes. It
  refuses an outcome or a quote the knowledge base does not hold, keeps each
  theme's ID when you reword it, and prints what changed. Themes follow an
  outcome when it moves or is merged.
- **A Value themes view in the discovery map.** One card per theme shows its
  outcomes, how many people voiced them, what people use today for it and who
  stopped, and quotes for the pain, the struggle and the desire. The counts are
  a signal from interviews, not a survey score.
- New interviews mark the themes out of date and list the new outcomes as "in
  no theme yet". The assistant updates the themes when you ask, and keeps your
  labels and groupings.
- `kb_tool` 0.8.0. `context`, `review.md` and `validate` cover value themes,
  and `context` and `validate` cover the overview.
  The knowledge base schema stays 2.

## 0.3.1 — 2026-11-10

- **The first discovery map opens by itself.** `kb_tool map --open` shows the
  map in your default browser, and the assistant uses it for a study's first
  map and whenever you ask to see the map. Later rebuilds open nothing; reload
  the tab. `map` always prints a `file://` link you can click. On a remote
  machine, or one with no display, it says so and opens nothing. Set
  `KB_TOOL_OPEN=0` to never open a browser.
- `kb_tool` 0.6.0. The run log gains a `browser` field for `map --open`.

## 0.3.0 — 2026-11-10

Everything a study needs now lives in one folder, `.pw-kb/`, at the root of
the workspace.

- **The knowledge base is `.pw-kb/pw-kb.yaml`**, with its patches, backups,
  log, review sheet and discovery map next to it. One workspace holds one
  study. The tool refuses a knowledge base anywhere else.
- Each merge copies the new transcripts into `.pw-kb/transcripts/`. Quotes are
  checked against these copies, so a study keeps working when the original
  files move. Your own transcripts are never changed. `kb_tool validate` no
  longer takes `--transcripts`; `--structure-only` skips the quotes.
- **Existing studies are moved once.** A study made by 0.2.0 or earlier lives in
  `KB/odi-kb.yaml`. The tool refuses it and asks the assistant to run
  `kb_tool migrate`, which copies the transcripts from `Interviews/`, moves the
  knowledge base, patches, backups, logs, review sheet and map into `.pw-kb/`,
  and keeps the old file as a backup. If a transcript is missing, or the
  workspace already holds a study, it moves nothing and says why.
- When `.pw-kb/` sits in a git repository, the assistant asks once whether to
  share the study through git. If not, it adds a `.gitignore` to the folder.
- No file or folder name says "odi" any more: the rules for writing statements
  are `references/pw-rules.md`, and the schema IDs are `pw-kb/v2` and
  `pw-patch/v2`.
- **Current solutions.** The skill now collects what people use today to get
  each step done: products, everyday tools such as spreadsheets, other people
  and their own methods. Each one is linked to the steps it serves, with the
  quotes that show it, and solutions people stopped using are kept with the
  reason they gave. The assistant groups solutions by the work they compete
  for and says why each group belongs together. The team can merge two
  solutions, move one to another group or rename them, through the usual
  decisions.
- The discovery map counts the solutions in use, can show them next to their
  steps, and has a Solutions view: each group with its reason, how often each
  solution was mentioned and by whom, and what people stopped using. The
  review sheet has a section for them too.
- "Ask about these next" in the review sheet and "Ask next" in the map name
  at most 5 steps per core job: the ones fewest people support. After a small
  first batch every step used to be listed.
- On phones, the map's People, Progress and Ask next tabs show again. They
  were squeezed out below 860 pixels.
- The merge refuses a patch where YAML split a value at a comma that was not
  in quotes. Before, the value was cut short without a word, even a quote.
- Clearer rules for the assistant. The report after a first batch is short
  and leaves the details to the review sheet and the map. Core job A is the
  job most people do as their main job, and a first map's steps are numbered
  in stage order. Someone who does parts of two jobs has the one they own
  from start to end as their main job. A task that is one step of a core job
  is evidence on that step, not a related job. An outcome raised at several
  steps goes where the person can prevent the failure. A transcript's header
  line counts as interviewer notes. A quote that names someone who was not
  interviewed is trimmed when it can be, and the user is told when it cannot.
- `kb_tool` 0.5.0. The knowledge base schema stays at version 2: the new
  `current_solutions` section is optional, and studies without it are
  unchanged.

## 0.2.0 — 2026-11-10

A study can now hold more than one core job.

- When the people interviewed do different jobs, for example owner-operators
  who plan loads and fleet managers who keep trucks running, the skill finds
  each core job by abstracting from every interview's own job. Each core job
  gets a letter (A, B…) and its own job map.
- Every interview is linked to the core job its own job rolls up to. A related
  job can link the same person to another core job. People whose job fits none
  are listed with the reason, which moves to history once they are linked.
- After the first batch, each core job comes with a decision to confirm it
  ("approve P1"), saying how many people back it. Before, a first core job
  stayed "proposed" with no way to confirm it.
- New decisions for the team: add a core job, confirm one, move a step to
  another core job, and change which core job an earlier interview is linked
  to.
- The review sheet has a job map and a people section per core job. The
  discovery map has a core job switcher under the title and shows each
  person's jobs.
- **Step and outcome IDs now start with their core job's letter**: step `6`
  is now `A.6` and outcome `6.3` is now `A.6.3`, even in a study with one core
  job, so no ID changes when a second job appears.
- **Existing knowledge bases need one migration.** The assistant runs
  `kb_tool migrate` when the tool asks for it. It keeps a backup, turns the
  core job into core job A and adds the letter to every ID. Patches written
  for 0.1 still merge into a study with one core job. A discovery map made
  with 0.1 cannot be used as a template any more; the skill's own template is
  used instead.

## 0.1.2 — 2026-11-09

Changes for the Anthropic directory review. The plugin works as before.

- The Python packages the skill uses now have exact versions, and a lock file
  ships with the script, so uv installs the same packages on every machine.
- The discovery map now holds the readable build of js-yaml 4.1.0 instead of
  the minified one. The code is the same version, and each map file is about
  75 KB larger.

## 0.1.1 — 2026-11-09

Changes for the Anthropic directory review. The plugin works as before.

- `kb_tool.py` now names each environment variable it reads directly. It
  still makes no network calls, and the variables only tell the local run log
  which assistant ran the tool.
- The run log guide no longer includes a Python one-liner.
- The plugin's home and documentation links now point to this repository.

## 0.1.0 — 2026-11-09

First release.

- The **distill-kb** skill turns customer interview transcripts into an
  Outcome-Driven Innovation knowledge base in one YAML file. Every quote is
  checked against its transcript before a merge, and a merge that fails a
  check changes nothing.
- Each run can write a review sheet and an interactive discovery map that
  works offline.
- Every run adds a line to a local run log, which holds no quotes or names.
- Installs in Claude Code, Codex and GitHub Copilot from the marketplace
  `productweaver-plugin`.
