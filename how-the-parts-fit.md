# How the parts fit

Adam is eight products. You can run each of them alone. Together they take a request from a person, give it to an agent, and pay for the model calls the agent makes.

```mermaid
flowchart TB
  accTitle: How the Adam products work together
  accDescr: A person reaches adam-system, which drives agents built with adam-rs. adam-platform runs the agents. The agents and adam-system call models through adam-gateway, which records usage in adam-treasury.
  person["A person"]
  system["adam-system<br/>chat and orchestration"]
  subgraph platform["adam-platform: runs the agents on Kubernetes"]
    agent["An agent<br/>built with adam-rs"]
  end
  gateway["adam-gateway<br/>model gateway"]
  providers["Model providers"]
  treasury["adam-treasury<br/>balances and usage"]
  person --> system
  system -->|"A2A"| agent
  system -->|"model calls"| gateway
  agent -->|"model calls"| gateway
  gateway --> providers
  gateway -->|"checks a balance, records usage"| treasury
```

## What each one does

| Product | What it does | Start here |
|---|---|---|
| adam-rs | Builds and serves durable agents. It speaks A2A 1.0. | [Getting started](/adam-rs/tutorials/getting-started) |
| adam-system | Gives people a chat, and drives any A2A agent. It hosts no agent itself. | [Run it locally](/adam-system/getting-started) |
| adam-platform | Runs agents on Kubernetes as versioned services. | [Get started](/adam-platform/get-started) |
| adam-gateway | Puts one API in front of your model providers and meters every call. | [adam-gateway](/adam-gateway/) |
| adam-treasury | Rates usage against your price book and keeps the ledger. | [End to end](/adam-treasury/examples/end-to-end) |
| adam-beacon | Keeps messages for each of a person's devices until the device has them. | [adam-beacon](/adam-beacon/) |
| adam-stream | Holds the compact answer stream and the signed request body that the services share. | [adam-stream](/adam-stream/) |
| adam-images | Builds the container images that coder agents work in. | [adam-images](/adam-images/) |

## What you can leave out

- **You only want agents.** Use adam-rs. It needs no other Adam service.
- **You have agents already.** adam-system drives any agent that speaks A2A.
- **You only want a model gateway.** Use adam-gateway together with adam-treasury. A deployed gateway asks adam-treasury for a balance before each call, and refuses the call without an answer.
