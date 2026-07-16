# ThreatLens👁️🛡️
Linux-based mini IDS lab using Suricata &amp; Wireshark to detect and analyze live network attacks. Built focusing for SOC/network security skills.

## Overview
ThreatLens is a hands-on intrusion detection lab built from scratch to develop practical network security skills: packet analysis, signature-based detection, and alert triage. The core day-to-day work of a Tier 1 SOC / network security analyst.

#### The project is split into three phases:
| Phase | Focus | Status |
|-------|-------------|--------|
| 1] Detection Infrastructure | Stand up an isolated Ubuntu sensor VM running Suricata | ✅ Complete |
| 2] Attack Simulation | Deploy a vulnerable target + attacker VM, generate real attack traffic | 🔄 In Progress |
| 3]  Analysis & Documentation | Correlate Suricata alerts with raw packet captures, write findings | ⏳ Upcoming |

### Phase 1 - Detection Infrastucture🕵️
**Goal:** One isolated VM with Suricata installed, loaded with a real detection ruleset, and confirmed running as a service.

#### What Was Built🛠️
- Created an isolated Ubuntu Server VM (suricata-sensor): 2 vCPU, 2GB RAM, 20GB disk
- Installed Ubuntu Server 26.04 LTS with OpenSSH server enabled for remote access
- Configured NAT networking with SSH port forwarding for host-to-VM access
- Installed Suricata via apt and verified the build
- Pulled the Emerging Threats Open ruleset with suricata-update
- Configured Suricata's af-packet interface to monitor enp0s3
- Validated the configuration and enabled Suricata as a persistent systemd service

#### Verification
![Verification](Readme_Verificationcarbon.png)
 
#### Key Commands
![Commands](Keycommands.png)

At the end of Phase 1, Suricata is actively monitoring the sensor's network interface with 52,000+ detection signatures loaded.

### Phase 2 - Attack Simulation👾

### Phase 3 - Analysis & Documentation🔍

