---
slug: azure-local-sonar
title: "Azure Local Sonar: Watch a Deployment While It Runs"
authors: [kristopherjturner]
tags: [AzureLocal, AzureArc, Azure]
description: "Azure Local Sonar is a read-only, real-time monitor for Azure Local deployments, with a local web view, live logs, and record and replay."
---

An Azure Local deployment can run for hours across several tools, and each tool reports in its own place. Azure Local Sonar puts that progress on one page, read-only, while the work is happening.

<!-- truncate -->

## What it is

Sonar is a PowerShell back end that serves a local web page. There is nothing to install: no service, no database, no build step. It follows a deployment and shows each machine's progress, every validation and deployment step with its status, and the live deployment logs from the seed node.

## The problem it solves

Without a monitor, you work out where a build stands from several sources. You read a console, open portal blades, read a log file on a node, and read a toolkit report. When something stalls, it is hard to tell a slow stage from a stuck one.

Sonar reads those sources for you and shows them together. It is read-only toward Azure and the nodes. Stopping it changes nothing, and restarting it rebuilds the same view, because it re-reads Azure and the event files from the start.

## How it fits the toolkit

The toolkit's tools write event files as they run, one JSON object per line. Sonar follows those files and never writes them. It watches these stages:

- Hardware discovery, before ZTP
- ZTP provisioning (or the OEM image route, where machines register with Arc)
- OS configuration
- The pre-cluster verification gate
- ARM Validate and Deploy
- Updates, and add node or repair

Most of the time you run it in `Auto` mode, which follows the whole flow and shows a tile for each stage that has data. You can also run one stage on its own with `-Monitor`. Discovery and Verification need no Azure sign-in at all, because they read only a local file.

It gets its settings from the same master `infrastructure.yml` the other tools use, so there is little to write. If you give it no config, it can find a running deployment in Azure by itself.

[Azure Local ZTP](/blog/azure-local-ztp) provisions bare machines and writes `ztp-events.jsonl`. Sonar's provisioning view turns that file into a card per machine: its state in plain words, its Arc connection, what it is waiting on, and a progress bar.

## What a run looks like

Sign in to Azure with an account that can read the resource group, then start Sonar against the master file:

```powershell
Connect-AzAccount
./Start-AzlSonar.ps1 -InfrastructureFile ./infrastructure.yml
```

Sonar prints a local address and opens your browser. The page has a top bar with the cluster and status, one tile per stage, a summary with a card for each machine, the steps of the selected stage, and a live log pane. Click a machine's card to see only its log lines, or click a step to see that stage's events.

During ZTP, you see each machine move through its steps. When every machine is provisioned, the cards read "ZTP complete" and point to OS configuration as the next step. During a deployment, the step tree fills in as Azure reports each step, and the seed node's log scrolls beside it.

To watch one stage only:

```powershell
./Start-AzlSonar.ps1 -InfrastructureFile ./infrastructure.yml -Monitor Provisioning
```

## Record and replay

Sonar can record a run to a local file and play it back later through the same page, with a scrubber to jump to a moment in the run. Replay needs no Azure sign-in. A normal recording keeps identifiers such as subscription IDs, addresses and host names, so treat it like a log export. If you want to share one, record with `-Publishable`, which replaces every identifier with a stable pseudonym and verifies the result.

## What to keep in mind

- Access is local. By default the page sits behind an access token, so another account on the same machine cannot read it.
- The access you need depends on the stage. Provisioning needs Reader on the resource group and read access to the event file's folder, and it needs no access to the machines. Reading the seed node's log needs an account that can reach that node.
- Sonar shows what the tools report. It never runs or fixes a check.

## Where to go next

- [Sonar documentation home](https://azurelocal.cloud/azurelocal-sonar/)
- [Start here](https://azurelocal.cloud/azurelocal-sonar/start-here): pick what you want to watch
- [Running Sonar, by purpose](https://azurelocal.cloud/azurelocal-sonar/run)
- [Running Sonar, stage by stage](https://azurelocal.cloud/azurelocal-sonar/stages)
- [Log access](https://azurelocal.cloud/azurelocal-sonar/log-access)
- [Monitor the toolkit run with Sonar](../../docs/automation/03-automation-guides/monitor-with-sonar.mdx)
- [The tool chain](../../docs/implementation/03-the-tool-chain.mdx)
