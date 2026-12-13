---
slug: azure-local-ztp
title: "Azure Local ZTP: From Bare Metal to Arc-Connected Nodes"
authors: [kristopherjturner]
tags: [AzureLocal, AzureArc, Azure]
description: "Azure Local ZTP automates Microsoft's simplified machine provisioning, so bare machines become provisioned, Arc-connected nodes with no USB stick and no one in the rack."
---

Installing the operating system on every node is the slowest, most manual part of an Azure Local build. Azure Local ZTP (zero-touch provisioning) removes most of that work. You describe the environment in one file, run one command, and get back machines that are provisioned in Azure and connected to Azure Arc.

<!-- truncate -->

## What it is

ZTP is a set of PowerShell 7 scripts that automate Microsoft's [simplified machine provisioning](https://learn.microsoft.com/azure/azure-local/deploy/simplified-machine-provisioning), a feature that is still in preview. It is one tool in the Azure Local toolkit family, and it reads the same `infrastructure.yml` (schema 5) that the other tools read.

## The problem it solves

Done by hand, simplified machine provisioning means writing a USB stick, plugging it into each machine, collecting each machine's ownership voucher, and claiming the machines in the Azure portal. That is fine for one machine. It gets slow and error-prone for a rack, and it needs someone physically there.

ZTP does the same steps over the machine's BMC, using Redfish virtual media in place of the USB stick. In order, it:

1. Downloads and checks the maintenance ISO and builds one virtual USB image per node.
2. Sets the BIOS values the file names and boots every node from its image, in parallel.
3. Reads each node's ownership voucher back from its image.
4. Sets each static management address in the maintenance environment, before the claim.
5. Claims the machines in Azure with a Bicep template and waits for "Ready to cluster". It resubmits a failed OS install once.
6. Checks the management address on the management port through Azure.
7. Sets back any BIOS value that was changed for the install only, and waits for each machine to be Connected again.
8. Writes a handoff file.

The last stage side-loads the OEM Solution Builder Extension and installs network drivers by calling the toolkit. ZTP carries no copy of the toolkit's code. Each stage starts only when the gate before it passes, and a rerun resumes where the last run stopped.

ZTP supports the Arc gateway. When the file names a gateway path, ZTP passes the gateway's resource ID to each machine at claim time, so the machines reach Azure through the gateway and not the full endpoint list.

## How it fits the toolkit

ZTP is one step in a longer route:

```text
Planning -> Hardware discovery -> ZTP -> OS configuration -> Pre-cluster verification -> ARM Validate -> ARM Deploy -> day 2
```

ZTP ends at a handoff, `ztp-handoff.json`. For each node it records the edge and Arc machine names, the `arcMachineResourceId`, and whether the management address was verified on the right port. The toolkit's OS configuration step reads that handoff and carries on: static addressing, DNS, time, domain join and storage preparation. ZTP does not do those, and it does not run Validate or Deploy. The [tool chain page](../../docs/implementation/03-the-tool-chain.mdx) shows which file passes between each pair of steps.

## What a run looks like

You start with a copy of one of the toolkit's infrastructure templates, kept outside the repo. It holds secret references only, such as Key Vault references, never the secrets. Then you run the entry script twice.

```powershell
# Plan: prints what would happen. Changes nothing, needs no Azure sign-in.
./scripts/simplified-provisioning/Invoke-ZtpEnvironment.ps1 -InfrastructureFile ./infrastructure.yml

# Execute: reinstalls the nodes. Rerun the same command to resume.
Connect-AzAccount
./scripts/simplified-provisioning/Invoke-ZtpEnvironment.ps1 -InfrastructureFile ./infrastructure.yml -Execute
```

The plan comes first for a reason. `-Execute` reinstalls the nodes, so read the plan before you run it. After that, the run is mostly waiting. The management host has to stay up for the whole run, and the project documents about one and a half to two hours for two nodes. The console prints each stage as it passes its gate, and the run writes an event file, `ztp-events.jsonl`, as it goes. At the end each machine shows as Provisioned in Azure and Arc-connected, and the handoff is on disk.

Two cautions. The Microsoft feature is in preview, and the flow is proven on Dell hardware with iDRAC. Other vendors' BMC handling is not verified, and a machine that is not on Microsoft's validated list is not supported by Microsoft for this flow, even if it works.

## Watching a run

ZTP writes events, and [Azure Local Sonar](/blog/azure-local-sonar) reads them. Start Sonar beside the run and you get a card per machine in a local web page, without logging into any BMC. Sonar only reads.

## Where to go next

- [ZTP documentation home](https://azurelocal.cloud/azurelocal-ztp/)
- [Prerequisites](https://azurelocal.cloud/azurelocal-ztp/prerequisites): permissions, providers, network ports and management address modes
- [Operator guide](https://azurelocal.cloud/azurelocal-ztp/runbook/operator-guide)
- [Monitoring a run](https://azurelocal.cloud/azurelocal-ztp/runbook/monitoring)
- [The handoff reference](https://azurelocal.cloud/azurelocal-ztp/reference/handoff)
- [Choose your deployment route](../../docs/implementation/04-cluster-deployment/choose-your-route.mdx)
