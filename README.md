# ThreatLens👁️🛡️
Linux-based mini IDS lab using Suricata &amp; Wireshark to detect and analyze live network attacks. Built focusing for SOC/network security skills.

## Overview
ThreatLens is a hands-on intrusion detection lab built from scratch to develop practical network security skills: packet analysis, signature-based detection, and alert triage. The core day-to-day work of a Tier 1 SOC / network security analyst.

#### The project is split into three phases:
| Phase | Focus |
|-------|-------------|
| 1] Detection Infrastructure | Stand up an isolated Ubuntu sensor VM running Suricata |
| 2] Attack Simulation | Deploy a vulnerable target + attacker VM, generate real attack traffic |
| 3]  Analysis & Documentation | Correlate Suricata alerts with raw packet captures, write findings | 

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
<img src="Readme_Verificationcarbon.png" alt="Key Commands" width="800">
 
#### Key Commands
<img src="keycommands.png" alt="Key Commands" width="600">

At the end of Phase 1, Suricata is actively monitoring the sensor's network interface with 52,000+ detection signatures loaded.

### Phase 2 - Attack Simulation👾 
**Goal:** Stand up a real target and attacker, generate genuine attack traffic, and find out what the sensor actually catches and what it doesn't.

#### Stage A - Network Re-Architecture🕸️
Phase 1 used a per-VM NAT adapter, which isolates each VM in its own private bubble. This is fine for one machine needing internet, useless for machines that need to talk to each other.

- Rebuilt onto a shared ***NAT Network*** so multiple VMs can reach one another while staying isloated from the host's real network.
- Enabled ***Promiscuous Mode:"Allow VMs"*** on the sensor's adapter. It was required, because VirtualBox's virtual switch, like a real one, only delivers each VM its own addressed traffic by default. An IDS needs to see everyone's traffic, not just its own.
- Rebuilt SSH port forwarding at the network level.

#### Stage B - Target & Attacker VM Deployment💻
- Deployed ***Metasploitable2***, an intentionally vulnerable pre-built VM, as the target
- Built a lightweight Ubuntu Server VM as the attacker, with `nmap` and `hydra` installed
- Confirmed that all three VMs could each other with ping tests before I ran anything real.

#### Stage C - Attack Execution & Traffic Capture 📸
- Captured all traffic on sensor with `tcpdump` throughout
- Ran an ***Nmap*** service/version scan against the target. It was caught by Suricata's default ruleset
- Ran a ***Hydra*** brute-force attempt against SSH first. It failed due to a cipher/MAC mismatch betwwen modern Hydra and the target's 2008-era OpenSSH server. This was a genuine compatibility gap.
- Swicthed the brute-force to ***FTP*** instead. Succeeded! Confirmed valid credentials directly in the packet capture.

#### Stage D - Detection Analysis & Custom Rule🚨
- I found a real detection gap: The FTP brute-force succeeded but triggered ***zero alerts***. The default ruleset catches scan *patterns*, and not login *volume*
- Wrote a custom Suricata rule using the `threshold` keyword, alerting on 3+ failed FTP logins from one source within 60 seconds
- Re-ran the attack. The custom rule fired correctly, proving real detection-engineering work, not just tool usage.

#### Key Commands
<img src="keycmds2.png" alt="Key Commands" width="700">

### Phase 3 - Analysis & Documentation🔍
**Goal:** Trace specific Suricata alerts back to the exact packets that caused them, using Wireshark. 

#### Stage A - Tooling & Evidence Transfer🛡️
Wireshark was set up in the host machine. Pulled all four capture files off the sensor VM using `scp` over the existing SSH tunnel, since Wireshark's GUI is far more practical on the host than inside a headless Ubintu Server VM.

#### Stage B - Tracing the Evidence📒
Filtered `capture.pcap` to isolate the exact packet behind the `ET SCAN Nmap Scripting Engine User-Agent Detected` alert, confirming the raw HTTP request Nmap generated, carrying its own identifying `User-Agent` string in plain text. Then used Wireshark's ***Follow TCP Stream*** on the FTP brute-force captures, before and after the custom rule. 

- **Result:** Both showed identical attack: `USER msfadmin` -> `PASS msfadmin` -> `230 Login successful`, in plain, unencrypted text.
- **The Difference:** Between the two, the second run was actually logged. It's a solid proof that the rule closes a real gap.

#### Stage C - Findings & Documentation📝
Compiled all three traced cases
- Recon scan
- Undetected brute-force
- Detected brute-force
  into this documented record, with packet-level evidence for each.

#### Key Commands
<img src="kycmds3.png" alt="Key Commands" width="700">

### Project Status
All three phases are complete. ThreatLens now includes a live IDS sensor, a real(self-generated) attack dataset, a documented detection gap, a custom rule that closes it, and packet-level prooef for every finding.

## Project Information

| Attribute | Details |
|---|---|
| Project | ThreatLens |
| Author | Shravani V Mahale |
| Version | 1.0.0 |
| Initial Development | 2026 |
| Report Date | 11 December 2026 |
| Repository | https://github.com/svm0406/ThreatLens |

Copyright © 2026 Shravani V Mahale. All rights reserved.
