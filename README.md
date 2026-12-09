# ThreatLens👁️🛡️
Linux-based mini IDS lab using Suricata &amp; Wireshark to detect and analyze live network attacks. Built focusing for SOC/network security skills.

## Overview
ThreatLens is a hands-on intrusion detection lab built from scratch to develop practical network security skills: packet analysis, signature-based detection, and alert triage. The core day-to-day work of a Tier 1 SOC / network security analyst.

#### The project is split into three phases:
| Phase | Focus | Status |
|-------|-------------|--------|
| 1] Detection Infrastructure | Stand up an isolated Ubuntu sensor VM running Suricata | ✅ Complete |
| 2] Attack Simulation | Deploy a vulnerable target + attacker VM, generate real attack traffic | ✅ Complete |
| 3]  Analysis & Documentation | Correlate Suricata alerts with raw packet captures, write findings | 🔄 In Progress |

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
![Commands](keycommands.png)

At the end of Phase 1, Suricata is actively monitoring the sensor's network interface with 52,000+ detection signatures loaded.

### Phase 2 - Attack Simulation👾
**Goal:** Stand up a real target and attacker, generate genuine attack traffic, and find out what the sensor actually catches and what it doesn't.

#### Stage A - Network Re-Architecture
Phase 1 used a per-VM NAT adapter, which isolates each VM in its own private bubble. This is fine for one machine needing internet, useless for machines that need to talk to each other.

- Rebuilt onto a shared ***NAT Network*** so multiple VMs can reach one another while staying isloated from the host's real network.
- Enabled ***Promiscuous Mode:"Allow VMs"*** on the sensor's adapter. It was required, because VirtualBox's virtual switch, like a real one, only delivers each VM its own addressed traffic by default. An IDS needs to see everyone's traffic, not just its own.
- Rebuilt SSH port forwarding at the network level.

#### Stage B - Target & Attacker VM Deployment
- Deployed ***Metasploitable2***, an intentionally vulnerable pre-built VM, as the target
- Built a lightweight Ubuntu Server VM as the attacker, with `nmap` and `hydra` installed
- Confirmed that all three VMs could each other with ping tests before I ran anything real.

#### Stage C - Attack Execution & Traffic Capture
- Captured all traffic on sensor with `tcpdump` throughout
- Ran an ***Nmap*** service/version scan against the target. It was caught by Suricata's default ruleset
- Ran a ***Hydra*** brute-force attempt against SSH first. It failed due to a cipher/MAC mismatch betwwen modern Hydra and the target's 2008-era OpenSSH server. This was a genuine compatibility gap.
- Swicthed the brute-force to ***FTP*** instead. Succeeded! Confirmed valid credentials directly in the packet capture.

#### Stage D - Detection Analysis & Custom Rule
- I found a real detection gap: The FTP brute-force succeeded but triggered ***zero alerts***. The default ruleset catches scan *patterns*, and not login *volume*
- Wrote a custom Suricata rule using the `threshold` keyword, alerting on 3+ failed FTP logins from one source within 60 seconds
- Re-ran the attack. The custom rule fired correctly, proving real detection-engineering work, not just tool usage.

#### Key Commands
![Commands](keycmds2.png)

### Phase 3 - Analysis & Documentation🔍

