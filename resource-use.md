---
description: Memory, processor time and network of Adam, Pi, OpenCode, Claude Code and Codex, each with and without Another, on short tasks, long tasks and long chats.
---

# Resource use of five coding agents

We gave the same work to Adam, Pi, OpenCode, Claude Code and Codex, each one with and without Another. We measured memory, processor time and network traffic on short tasks, long tasks and long chats, all on 1 January 2027. Lower is better, and the lowest number in each column is bold.

**+ Another** means the agent with our part added. [What we add](#what-another-adds) differs from agent to agent.

## The mean

This is the mean of the three kinds of work below. Each kind counts equally.

<!-- t:mean -->

| Agent | Memory, MB | CPU, s | Network, KB |
|---|--:|--:|--:|
| Adam | **39** | 2.9 | 2,458 |
| Adam + Another | **39** | 2.9 | 121 |
| Pi | 112 | 1.6 | 1,947 |
| Pi + Another | 112 | 1.8 | **88** |
| OpenCode | 374 | 10.1 | 1,921 |
| OpenCode + Another | 374 | 9.9 | 100 |
| Claude Code | 144 | **1.2** | 2,186 |
| Claude Code + Another | 144 | **1.2** | 2,074 |
| Codex | 156 | 2.5 | 3,976 |
| Codex + Another | 155 | 2.4 | 1,943 |

<!-- /t -->

- **Network:** with Another, Adam, Pi and OpenCode move about 20 times less data. Codex moves about half. Claude Code moves about the same, because it still sends the whole conversation with every call.
- **Memory:** Adam uses the least. Another changes nothing here that we can measure.
- **CPU:** Claude Code uses the least, less than half of what Adam uses. Another changes little here.

::: warning Adam ran without its window
Adam ran as its library in a small test program, without an app's window. A whole app needs more memory. The other agents ran as their complete command-line programs, without a terminal screen.
:::

## Short tasks

Three small changes to a small project. An agent needed about 8 calls to the model for one task.

<!-- t:short -->

| Short task | Memory, MB | CPU, s | Sent, KB | Received, KB |
|---|--:|--:|--:|--:|
| Adam | **34** | 0.9 | 305 | 502 |
| Adam + Another | **34** | 1.0 | 24 | 31 |
| Pi | 111 | 1.0 | 285 | 356 |
| Pi + Another | 109 | 1.1 | **10** | 28 |
| OpenCode | 331 | 6.1 | 492 | 153 |
| OpenCode + Another | 337 | 6.1 | 16 | 31 |
| Claude Code | 141 | **0.6** | 600 | 41 |
| Claude Code + Another | 141 | 0.7 | 696 | **19** |
| Codex | 152 | 1.1 | 602 | 846 |
| Codex + Another | 152 | 0.9 | 506 | 81 |

<!-- /t -->

## Long tasks

Two larger changes, with much more thinking and writing. An agent needed about 14 calls for one task.

<!-- t:long -->

| Long task | Memory, MB | CPU, s | Sent, KB | Received, KB |
|---|--:|--:|--:|--:|
| Adam | **38** | 3.1 | 1,370 | 1,624 |
| Adam + Another | **38** | 3.2 | 30 | 130 |
| Pi | 115 | 2.1 | 1,445 | 1,290 |
| Pi + Another | 117 | 2.5 | **16** | 131 |
| OpenCode | 371 | 12.9 | 2,291 | 953 |
| OpenCode + Another | 357 | 11.0 | 23 | 136 |
| Claude Code | 144 | **1.0** | 2,256 | 163 |
| Claude Code + Another | 143 | **1.0** | 1,747 | **63** |
| Codex | 154 | 3.3 | 3,330 | 2,838 |
| Codex + Another | 153 | 3.0 | 2,713 | 311 |

<!-- /t -->

## Long chats

One chat is ten messages to an agent that stays open: questions about the project, and features that build on each other. An agent needed about 32 calls for the whole chat.

<!-- t:chat -->

| Long chat | Memory, MB | CPU, s | Sent, KB | Received, KB |
|---|--:|--:|--:|--:|
| Adam | 47 | 4.5 | 1,860 | 1,712 |
| Adam + Another | **46** | 4.6 | 73 | 75 |
| Pi | 108 | **1.7** | 1,570 | 895 |
| Pi + Another | 110 | **1.7** | **17** | **63** |
| OpenCode | 420 | 11.2 | 1,699 | 174 |
| OpenCode + Another | 429 | 12.7 | 27 | 67 |
| Claude Code | 146 | 1.9 | 3,300 | 197 |
| Claude Code + Another | 149 | 2.0 | 3,629 | 69 |
| Codex | 164 | 3.2 | 2,091 | 2,219 |
| Codex + Another | 161 | 3.2 | 1,976 | 241 |

<!-- /t -->

## Did they finish the work?

A hidden check tested the work after each run. 187 of the 190 runs passed. All 40 long chats passed each of their 23 checks.

Three runs failed, one each:

- **Adam + Another**, short task: it left one unused import behind. 32 of 33 checks passed.
- **Pi**, short task: one module still used a name that was no longer imported. 32 of 33 checks passed.
- **Pi + Another**, long task: one of the four modules gave a wrong result for a list inside a list.

One failure among 19 runs is too few to say that one agent works better than another.

## What Another adds

| Agent | Without Another | With Another |
|---|---|---|
| Adam | Sends the whole conversation with every call | Sends only what is new, compressed. Gets answers in our compact format |
| Pi | Its own way to call a model | Our extension, which does the same as Adam |
| OpenCode | Its own way to call a model | Our plugin, which does the same as Adam |
| Claude Code | Sends the whole conversation. Gets plain answers | Still sends the whole conversation. Gets compressed answers |
| Codex | Sends the whole conversation. Gets plain answers | Still sends the whole conversation. Gets compressed answers |

To send only what is new, the gateway has to keep the conversation. For Claude Code and Codex, our setup command only points them to the gateway. They call the model in their own way.

## What we counted

- **Memory:** the most memory that the agent's own processes held for a whole second, read about ten times a second.
- **CPU:** the processor time of the agent's own processes. The commands that an agent starts, such as a test suite, are left out of memory and CPU. Adam's number includes the work of its test program.
- **Network:** the bodies of the model calls and model lists, sent and received, as they travelled. Headers and other hosts are left out. One KB is 1,000 bytes.

Each agent ran once before we measured, so its first start is not in the numbers.

## The setup

| Part | Version |
|---|---|
| Model | DeepSeek v4.1 Flash, thinking level high |
| Adam | adam-rs, commit `cbe0aa8d` |
| Pi | 1.12.0, and our extension 0.2.0 |
| OpenCode | 2.7.0, and our plugin 0.6.0 |
| Claude Code | 2.1.358, and our setup 0.5.1 |
| Codex | 0.180.0, and our setup 0.5.1 |

The projects are small, in JavaScript and Python. The short tasks were to fix wrong account statements, to change a shop from euros to whole cents, and to remove an old setting. The long tasks were to correct a price rule for every carrier, and to write four modules from their descriptions. The chat added due dates, priorities and other features to a task list.

## Limits

- **One model, small projects.** Each row of the mean stands for 19 runs: nine short tasks, six long tasks and four chats. The same agent needs more steps in one run than in the next, so the network of equal runs differs up to 3.5 times. Small differences mean nothing. The large ones hold: for Adam, Pi and OpenCode, every run with Another moved less than every run of the same work without it.
- **All runs used our gateway**, also those without Another, because the model had to be the same. For those runs we switched off compressed answers and the kept conversation. We did not measure any agent with its maker's own service, which may save data in its own way.
- **We make Adam and the parts called Another.** We also wrote the tasks and the checks.
