---
layout: home
hero:
  name: Adam
  text: Agents you can run yourself
  tagline: The documentation of all eight Adam products, in one place.
  actions:
    - theme: brand
      text: Run your first agent
      link: /adam-rs/tutorials/getting-started
    - theme: alt
      text: How the parts fit
      link: /how-the-parts-fit
    - theme: alt
      text: GitHub
      link: https://github.com/adam-gateway
features:
  - title: adam-rs
    details: Durable AI agents in Rust. Every step is saved, so a dead worker loses nothing.
    link: /adam-rs/
  - title: adam-system
    details: A chat surface and an orchestrator that drives any A2A agent.
    link: /adam-system/
  - title: adam-platform
    details: Runs versioned agent services on Kubernetes.
    link: /adam-platform/
  - title: adam-gateway
    details: One gateway in front of your model providers. It meters every call.
    link: /adam-gateway/
  - title: adam-treasury
    details: Usage billing on PostgreSQL alone, with a double-entry ledger.
    link: /adam-treasury/
  - title: adam-beacon
    details: Durable messages between a person's own devices.
    link: /adam-beacon/
  - title: adam-stream
    details: The compact, signed streams the services speak.
    link: /adam-stream/
  - title: adam-images
    details: Container images with the toolchains already in them.
    link: /adam-images/
---

## Five agents, the same work

We gave the same coding tasks to five agents and measured the highest memory, the processor time and the network traffic of each one. These are the means of ten runs for each agent. Lower is better.

| Agent | Memory, MB | CPU, s | Network, KB | Overall |
|---|--:|--:|--:|--:|
| Adam | **38** | 1.7 | 104 | **1.4** |
| Pi | 133 | 1.9 | **78** | 2.0 |
| Claude Code | 129 | **0.9** | 1,465 | 4.0 |
| OpenCode | 366 | 8.1 | 87 | 4.7 |
| Codex | 154 | 2.1 | 2,351 | 6.7 |

Overall compares each agent with the lowest number in each column, where 1.0 is the best possible. Adam ran as a library in a test program, without an app's window, and passed the check of its work in eight of ten runs. The others passed all ten. [How we measured, and the limits](/resource-use).
