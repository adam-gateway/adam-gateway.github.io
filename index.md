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

## Five agents, with and without Another

We gave the same work to five coding agents, each with and without Another: short tasks, long tasks and long chats. These are the means of 19 runs for each row. Lower is better.

**+ Another** means the agent with our plugin, extension or setup, and the gateway that goes with it.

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

The network depends most on the length of the work. This is the data for one task or one chat of ten messages:

<!-- t:net -->

| Network, KB | Short task | Long task | Long chat |
|---|--:|--:|--:|
| Adam | 807 | 2,995 | 3,573 |
| Adam + Another | 55 | 161 | 148 |
| Pi | 642 | 2,735 | 2,465 |
| Pi + Another | **37** | **147** | **79** |
| OpenCode | 645 | 3,244 | 1,873 |
| OpenCode + Another | 47 | 159 | 94 |
| Claude Code | 642 | 2,419 | 3,497 |
| Claude Code + Another | 715 | 1,811 | 3,698 |
| Codex | 1,448 | 6,168 | 4,311 |
| Codex + Another | 587 | 3,024 | 2,217 |

<!-- /t -->

With Another, Adam, Pi and OpenCode send only what is new, and move about 20 times less data. Claude Code and Codex still send the whole conversation with every call. Adam ran as a library in a test program, without an app's window. [Memory and CPU for each kind of work, how we measured, and the limits](/resource-use).
