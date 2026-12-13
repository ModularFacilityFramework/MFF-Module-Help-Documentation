---
title: Questions
audience: all
updated: 13/12/2026
---

## Can anyone read my chats? {#who-reads-chats}
No. Your chats and files are kept in your own storage, not in MFF's database. Administrators cannot read them through MFF.

## Does my data leave the facility? {#data-leaves}
The AI itself runs on the facility's own computers. Only when it uses a public service do a few words go out: web search words, the address of a public page it reads, or a value sent to a public science database (for example a PDB code, a gene name, or a person's name when you ask for their PDB entries or publications). Nothing else is sent.

## Can it see other people's projects? {#other-projects}
No. It works with your rights only, so it sees only your own projects, data and jobs.

## Why did it say it cannot help with that? {#declined}
The AI is for work at the facility and for science: structural biology, data processing, papers, grants, materials and methods, the facility and MFF. It politely declines other topics, such as chit-chat, the weather or poems.

## Why does it say "[to check]"? {#to-check}
When it writes methods, papers or grants, it uses only facts from your facility records, tools or what you told it. Anything it could not check is marked [to check] instead of guessed. Fill those in yourself, or give it the details and ask it to update the draft.

## Why does the methods text have [to check] in it? {#methods-to-check}
The AI writes only what MFF's records say about your experiment: the samples and grids, the data collection, your cryoSPARC jobs, and the facility's own acknowledgement wording. Where a value is not recorded (for example the glow-discharge settings), it writes [to check: …] instead of guessing. All of them are listed under To check at the end. Fill them in on the Methods tab before you use the text. The references come from a fixed list checked by the facility, and nothing is searched on the internet for this text.

## Can I trust its references? {#references}
It cites only what a database or literature search returned in that answer, never from memory. Still check each reference before you use it. If it found none, it writes [citation to check].

## What is a skill? {#skills}
A skill is a short set of instructions written by the facility for one kind of task, for example the standard cryoSPARC pre-processing. When your question asks for one of those tasks, the AI follows that skill, in the facility's way of working, and the answer says which skill it used. Other questions get a direct answer without a skill. To be sure a skill is used, start it with its shortcut, for example `/cryosparc` and your dataset name.

## Will it start a cryoSPARC job without asking? {#cryosparc-confirm}
Only when you tell it to. When your message asks it to run, export or work on something, it queues it at once, with no click, and tells you what it queued. A question never starts a job. If you asked it to carry on by itself, it also queues the next steps of the run (the 2D tuned in two stages, each with its Select 2D). You can stop a run at any moment: ask the AI to stop the run, or use Stop under AI runs on CryoEM's Raw data tab.

## How does the AI decide that a 2D run improved? {#2d-improved}
It first checks that the 2D is good enough to select from. A try that is good enough always beats one that is not. Between two tries that are not good enough, it counts a gain when clearly fewer classes are kept on a first clean-up, more classes show a clear, centred particle, or the best classes get sharper. A small change within the noise does not count.

## Why does it run 2D on part of my particles first? {#2d-subset}
With a very large dataset (more than 200,000 particles), it tunes the settings on a random 100,000 to save time. Then it runs once on all of them with the best settings.

## Why did the AI run my 2D classification again instead of selecting classes? {#2d-rerun}
The 2D was not good enough to select from. For example, it had too few classes for the number of particles, almost every class looked alike, or the classes were blurred. Selecting from it would have kept a lot of junk. The chat says what was wrong and what the AI changed. If nothing helped, the AI stops and tells you what it tried.

## My extraction fails with "cufftAllocFailed". Will a Fourier crop fix it? {#cufft-alloc}
Not for the extraction itself. The full box is processed first, so the crop only saves memory in later jobs (2D, refinement). For the extraction, use a smaller box (still about twice the particle size), run one job per GPU, or use a GPU with more memory. Ask the AI with /diagnose and it will look at your job.

## Can the AI read someone else's ABCFold job? {#abcfold-others}
No. Only the person asking, and only their own jobs, even for administrators.

## Patch CTF says 'Invalid scale value (0.0) for PSA_trim normalization'. Is my data bad? {#psa-trim}
Usually only a few micrographs are affected: the motion correction left them blank, and CTF drops them. Everything else carries on as normal. Ask the AI about the CTF job; it checks which micrographs, why, and whether they come from one place on the grid. Give the project and the CTF job (or the motion correction job): job numbers repeat across projects, and the AI tells you if the job you named is not one that handles movies.

## The AI says it does not know why my ABCFold job failed. {#abcfold-unknown}
It answers only from the job's record and a list of known ABCFold errors. When nothing matches, it says so and quotes the last error line: send the job number to facility staff.

## Can I leave while it is answering? {#leave}
Yes. The answer goes on, and the page picks it up when you come back or reload.

## Why is my question waiting? {#queue}
Many people are asking at once, or the facility is switching or testing the model. The page shows your place in the queue, or a banner says what is happening.

## Can I get a deleted chat back? {#restore}
Yes, from "Deleted" in the chat list, until it is removed for good (after 30 days unless the facility changed it).

## I am struggling and need someone to talk to. {#support}
The AI will point you to help. Samaritans are free on 116 123, day and night, and the university's support services are there for you too.
