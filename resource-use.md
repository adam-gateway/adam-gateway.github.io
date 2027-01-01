---
description: Memory, processor time and network of Adam, Pi, Claude Code, Codex and OpenCode on the same coding tasks.
---

# Resource use of five coding agents

We gave the same coding tasks to Adam, Pi, Claude Code, Codex and OpenCode. We measured the highest memory, the processor time and the network traffic of each one. These are the means of ten runs for each agent, measured on 30 December 2026. Lower is better, and the lowest number in each column is bold.

| Agent | Memory, MB | CPU, s | Network, KB | Overall |
|---|--:|--:|--:|--:|
| Adam | **38** | 1.7 | 104 | **1.4** |
| Pi | 133 | 1.9 | **78** | 2.0 |
| Claude Code | 129 | **0.9** | 1,465 | 4.0 |
| OpenCode | 366 | 8.1 | 87 | 4.7 |
| Codex | 154 | 2.1 | 2,351 | 6.7 |

- **Memory:** Adam uses the least.
- **CPU:** Claude Code uses the least, half of what Adam uses.
- **Network:** Pi uses the least. OpenCode is also below Adam.

**Overall** shows how far an agent is from the lowest number in the three other columns. We divide each number by the lowest in its column, then take the geometric mean of the three results. An agent with the lowest number everywhere would score 1.0. The three columns count equally.

::: warning Adam ran without its window
Adam ran as its library in a small test program, without an app's window. A whole app needs more memory. The other agents ran as their complete command-line programs, without a terminal screen.
:::

## Short and long tasks

Each agent did three short tasks and two long ones, each twice. These are the means for one run.

| Short tasks | Memory, MB | CPU, s | Sent, KB | Received, KB |
|---|--:|--:|--:|--:|
| Adam | 35 | 1.0 | 33 | 30 |
| Pi | 134 | 1.4 | 9 | 34 |
| Claude Code | 127 | 0.7 | 516 | 17 |
| OpenCode | 365 | 6.6 | 18 | 37 |
| Codex | 153 | 1.0 | 587 | 90 |

| Long tasks | Memory, MB | CPU, s | Sent, KB | Received, KB |
|---|--:|--:|--:|--:|
| Adam | 42 | 2.9 | 52 | 113 |
| Pi | 131 | 2.7 | 14 | 116 |
| Claude Code | 133 | 1.1 | 2,793 | 69 |
| OpenCode | 367 | 10.3 | 27 | 110 |
| Codex | 154 | 3.7 | 4,468 | 395 |

## Did they finish the work?

A hidden check tested the work after each run. Pi, Claude Code, OpenCode and Codex passed it in all ten runs. Adam passed it in eight. In both runs of one task, Adam removed a setting as asked, but its new test still named that setting.

## What we counted

- **Memory:** the highest memory of the agent's own processes, read every 0.1 seconds.
- **CPU:** the processor time of the agent's own processes. The commands that an agent starts, such as a test suite, are left out of memory and CPU. Adam's number includes the work of its test program.
- **Network:** the bodies of the model calls and model lists, sent and received, as they travelled. Headers and other hosts are left out. One KB is 1,000 bytes.

## The setup

| Part | Version |
|---|---|
| Model | DeepSeek v4.1 Flash, thinking level high |
| Gateway | adam-gateway 6.25.0 |
| Adam | adam-rs, commit `714efe49`, which is part of 0.58.0 |
| Pi | 1.12.0, with our extension 0.1.1 |
| Claude Code | 2.1.358 |
| OpenCode | 2.6.7, with our plugin 0.5.1 |
| Codex | 0.180.0 |

The three short tasks were to fix wrong account statements, to change a shop from euros to whole cents, and to remove an old setting. The two long tasks were to correct a price rule for every carrier, and to write four modules from their descriptions. The projects are small, in JavaScript and Python.

## Limits

- **Few runs, one model.** Ten runs for each agent show large differences only. The network of one agent differs up to 7.4 times between its long runs.
- **Our gateway shapes the network numbers.** It keeps the conversation, so Adam, Pi and OpenCode send only what is new. Pi and OpenCode do this through our extension and plugin. Without our extension, Pi moved 338 KB on a short task instead of 44 KB, and used 119 MB instead of 134 MB. Claude Code and Codex send the whole conversation with every call. We did not measure any agent with its maker's own service.
- **We make Adam.** We also wrote the tasks and the checks.
