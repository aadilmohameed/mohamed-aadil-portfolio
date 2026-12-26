export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Consulting", href: "/consulting" },
  { label: "Certifications", href: "/certifications" },
  { label: "Blog", href: "/blog" },
  { label: "Campaign", href: "/campaign" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" }
];

export const stats = [
  { label: "Years of Cybersecurity Experience", value: 2, suffix: "+" },
  { label: "CST Controls Reviewed", value: 25, suffix: "" },
  { label: "Named VAPT / IT-OT Engagements", value: 3, suffix: "" },
  { label: "Core Practice Areas", value: 4, suffix: "" }
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon: string;
  points: string[];
  technologies: string[];
};

export const services: Service[] = [
  {
    slug: "penetration-testing",
    title: "Penetration Testing",
    summary:
      "Web application, API, network, and infrastructure penetration testing aligned with OWASP Top 10 and CVSS scoring, delivering evidence-based, exploitation-verified findings.",
    icon: "Bug",
    points: [
      "Web application & API security testing",
      "Network & infrastructure penetration testing",
      "Exploitation & post-exploitation analysis",
      "CVSS-scored reporting with proof-of-concept evidence"
    ],
    technologies: ["Burp Suite", "Nmap", "Tenable Nessus", "Metasploit", "OWASP ZAP"]
  },
  {
    slug: "siem-engineering",
    title: "SIEM Engineering",
    summary:
      "End-to-end SIEM architecture and deployment — from infrastructure provisioning to log source integration, custom detection rules, and executive dashboards.",
    icon: "Radar",
    points: [
      "Wazuh SIEM deployment (Manager, Indexer, Dashboard, Filebeat)",
      "Firewall, endpoint, and cloud log source integration",
      "Custom detection & alerting rule development",
      "SOC and executive dashboard design"
    ],
    technologies: ["Wazuh", "Suricata", "Fortinet", "Sophos", "Cisco Syslog", "Microsoft 365"]
  },
  {
    slug: "soc-consulting",
    title: "SOC Consulting",
    summary:
      "Advisory on building and maturing Security Operations Center capability — monitoring workflows, escalation paths, and analyst tooling.",
    icon: "MonitorCheck",
    points: [
      "Security monitoring & log correlation strategy",
      "Alert triage and escalation workflow design",
      "MTTI / MTTR improvement planning",
      "Incident documentation and reporting standards"
    ],
    technologies: ["Wazuh", "Splunk", "ELK Stack", "Sumo Logic", "Zabbix"]
  },
  {
    slug: "detection-engineering",
    title: "Detection Engineering",
    summary:
      "Building custom detection content mapped to MITRE ATT&CK, tuned to reduce noise while preserving coverage against real adversary techniques.",
    icon: "ShieldAlert",
    points: [
      "MITRE ATT&CK-mapped detection rules",
      "Alert tuning and false-positive reduction",
      "IOC analysis and threat hunting support",
      "File integrity & configuration assessment monitoring"
    ],
    technologies: ["MITRE ATT&CK", "Sysmon", "VirusTotal", "Wazuh Rules Engine"]
  },
  {
    slug: "grc-consulting",
    title: "GRC Consulting",
    summary:
      "Governance, Risk & Compliance advisory across leading regional and international frameworks, translating regulatory requirements into actionable controls.",
    icon: "ScrollText",
    points: [
      "Saudi Aramco CCC & NCA ECC readiness",
      "SAMA Cybersecurity Framework & CST CRF alignment",
      "ISO/IEC 27001 gap assessment",
      "Risk assessment & remediation roadmapping"
    ],
    technologies: ["Saudi Aramco CCC", "NCA ECC", "SAMA CSF", "CST CRF", "ISO/IEC 27001"]
  },
  {
    slug: "compliance-assessment",
    title: "Compliance Assessment",
    summary:
      "Structured audits and control validation exercises that quantify compliance posture and produce clear, prioritized corrective action plans.",
    icon: "ClipboardCheck",
    points: [
      "Policy & procedure review",
      "Security control testing & validation",
      "Multi-framework gap analysis",
      "Executive-level compliance reporting"
    ],
    technologies: ["ISO/IEC 27001", "NCA ECC", "SAMA CSF", "Saudi Aramco CCC"]
  },
  {
    slug: "pam-implementation",
    title: "PAM Implementation",
    summary:
      "Full lifecycle deployment of Privileged Access Management using Wallix Bastion — from provisioning to session governance.",
    icon: "KeyRound",
    points: [
      "Wallix Bastion deployment & hardening",
      "Privileged account onboarding",
      "Session recording & audit logging",
      "Secure access hardening & governance"
    ],
    technologies: ["Wallix Bastion", "SSH", "RDP", "Session Recording"]
  },
  {
    slug: "security-architecture",
    title: "Security Architecture",
    summary:
      "Designing resilient, defensible security architectures across virtualized infrastructure, firewalls, and hybrid cloud environments.",
    icon: "Network",
    points: [
      "Enterprise network & firewall architecture review",
      "Virtualized infrastructure hardening (ESXi, Proxmox)",
      "Hybrid cloud & Microsoft 365 security integration",
      "Defense-in-depth control design"
    ],
    technologies: ["VMware ESXi", "Proxmox", "Microsoft 365", "Fortinet", "Sophos"]
  }
];

export type SkillCategory = {
  title: string;
  icon: string;
  proficiency: number;
  proficiencyLabel: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Offensive Security",
    icon: "Crosshair",
    proficiency: 85,
    proficiencyLabel: "Daily hands-on delivery",
    skills: [
      "Web Application Penetration Testing",
      "API Security Testing",
      "Network Penetration Testing",
      "Infrastructure Security Testing",
      "Vulnerability Assessment",
      "Exploitation & Post-Exploitation",
      "OWASP Top 10",
      "CVSS Scoring",
      "MITRE ATT&CK"
    ]
  },
  {
    title: "Blue Team",
    icon: "ShieldHalf",
    proficiency: 82,
    proficiencyLabel: "Production SIEM engineering",
    skills: [
      "Wazuh SIEM",
      "Suricata",
      "Splunk",
      "ELK Stack",
      "Sumo Logic",
      "Zabbix",
      "Detection Engineering",
      "Incident Response",
      "Threat Hunting",
      "Log Correlation",
      "VirusTotal Integration",
      "Custom Detection & Alert Rules",
      "Custom Dashboards"
    ]
  },
  {
    title: "Technical Presales & Consulting",
    icon: "Handshake",
    proficiency: 75,
    proficiencyLabel: "Active presales & solution consulting",
    skills: [
      "Technical Presales",
      "Cybersecurity Consulting",
      "Solution Design",
      "Requirement Gathering",
      "Customer Engagement",
      "Technical Presentations",
      "Product Demonstrations",
      "Proof of Concept (POC)",
      "Solution Architecture",
      "Technical Proposal Writing",
      "RFP/RFQ Response",
      "BOM Preparation",
      "SOW Preparation",
      "OEM Coordination",
      "Vendor Management",
      "Customer Workshops",
      "Solution Validation"
    ]
  },
  {
    title: "Governance, Risk & Compliance",
    icon: "Landmark",
    proficiency: 80,
    proficiencyLabel: "Multi-framework audit experience",
    skills: [
      "Saudi Aramco CCC",
      "NCA ECC",
      "SAMA Cybersecurity Framework",
      "CST CRF",
      "ISO/IEC 27001",
      "Risk Assessment",
      "Gap Assessment",
      "Security Controls Validation",
      "Policy & Procedure Development"
    ]
  },
  {
    title: "Privileged Access Management",
    icon: "KeyRound",
    proficiency: 78,
    proficiencyLabel: "End-to-end Wallix deployment",
    skills: [
      "Wallix Bastion (Deployment & Administration)",
      "Session Recording",
      "Audit Logging",
      "Secure Access Hardening",
      "Privileged Account Onboarding"
    ]
  },
  {
    title: "Security Tools",
    icon: "Wrench",
    proficiency: 88,
    proficiencyLabel: "Daily toolchain",
    skills: [
      "Burp Suite",
      "Nmap",
      "Tenable Nessus",
      "Metasploit",
      "OpenVAS",
      "OWASP ZAP",
      "Wireshark",
      "Kali Linux",
      "Wireshark"
    ]
  },
  {
    title: "Infrastructure & Systems",
    icon: "Server",
    proficiency: 80,
    proficiencyLabel: "Virtualized enterprise environments",
    skills: [
      "Ubuntu Server",
      "Linux Administration",
      "VMware ESXi",
      "Proxmox",
      "VirtualBox",
      "Fortinet",
      "Sophos",
      "Kaspersky EDR",
      "Trend Micro",
      "CrowdStrike",
      "Qualys",
      "Microsoft Intune",
      "Netskope",
      "Cisco (Syslog Forwarding)",
      "Microsoft 365"
    ]
  },
  {
    title: "Cloud Platforms",
    icon: "Cloud",
    proficiency: 55,
    proficiencyLabel: "Fundamentals-level, growing",
    skills: ["AWS (Fundamentals)", "Microsoft Azure (Fundamentals)"]
  },
  {
    title: "Programming & Reporting",
    icon: "Code2",
    proficiency: 70,
    proficiencyLabel: "Automation & reporting support",
    skills: [
      "Python",
      "Bash Scripting",
      "PowerShell",
      "SQL",
      "JavaScript",
      "Power BI",
      "Git & GitHub",
      "MS Office"
    ]
  }
];

export type ExperienceSubsection = {
  title: string;
  bullets: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  subsections?: ExperienceSubsection[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Independent Cybersecurity Consultant",
    company: "Independent Consulting",
    location: "Riyadh, Saudi Arabia",
    period: "Sep 2026 – Present",
    bullets: [
      "Deliver independent cybersecurity consulting services across GRC, security engineering, vulnerability management, and cybersecurity solution implementation for organizations in Saudi Arabia.",
      "Conduct CST CRF compliance assessments, including control-level evidence verification, implementation status reviews, gap identification, and audit-readiness documentation.",
      "Perform cybersecurity risk assessments, security control validation, compliance gap analysis, and remediation planning aligned with NCA ECC, SAMA CSF, CST CRF, Saudi Aramco CCC, and ISO/IEC 27001.",
      "Develop and review technical documentation, cybersecurity assessment reports, evidence trackers, Statements of Work (SOW), technical proposals, and corrective action plans.",
      "Design and prepare SOC/SIEM deployment solutions using Wazuh and Suricata, covering security monitoring architecture, log integration requirements, detection capabilities, and implementation planning.",
      "Provide technical consulting across SIEM, PAM, EDR, email security, Microsoft 365 security integration, and enterprise security solutions.",
      "Engage with client stakeholders to understand security requirements, recommend appropriate cybersecurity solutions, coordinate technical discussions, and support security improvement initiatives."
    ]
  },
  {
    role: "Cybersecurity Engineer",
    company: "Smart Shield Cyber Security Company",
    location: "Riyadh, Saudi Arabia",
    period: "Feb 2025 – Sep 2026",
    bullets: [
      "Conducted end-to-end GRC and regulatory compliance assessments against NCA ECC, SAMA CSF, CST CRF, Saudi Aramco CCC, and ISO/IEC 27001, including control reviews, gap assessments, risk assessments, and compliance documentation.",
      "Delivered CST CRF assessment support, reviewing applicable controls, evaluating implementation status, identifying compliance gaps, and providing technical remediation recommendations and governance documentation.",
      "Conducted a Saudi Aramco CCC general requirements audit, assessing 23 controls, collecting and validating technical evidence, documenting findings, and preparing assessment evidence for submission to the designated assessment company.",
      "Supported remediation of Saudi Aramco CCC TPC 18 and TPC 19 gaps through VAPT and SIEM implementation activities, alongside website/domain unblocking support.",
      "Supported NCA ECC compliance assessment activities by reviewing previous audit reports, validating domain-wise control evidence, assessing implementation gaps, conducting risk assessments, and supporting control implementation and governance documentation.",
      "Applied CVSS scoring and risk-based prioritization to identify security weaknesses and recommend remediation actions aligned with client requirements and applicable security controls.",
      "Deployed and operationalized Wazuh SIEM across virtualized environments, integrating firewalls, network devices, Sysmon, Microsoft 365, and VirusTotal for centralized log monitoring and threat detection.",
      "Deployed and hardened Wallix Bastion PAM, onboarding Windows and Linux servers and enabling privileged access governance, session recording, and audit logging.",
      "Executed web application, network, and infrastructure VAPT engagements, validating vulnerabilities and delivering technical reports with proof-of-concept evidence and prioritized remediation recommendations."
    ]
  },
  {
    role: "Junior Cybersecurity Analyst",
    company: "Besant Technologies",
    location: "Chennai, India",
    period: "May 2024 – Jan 2025",
    bullets: [
      "Performed security monitoring, log correlation, and network traffic analysis using SIEM platforms, enabling early threat detection and reducing mean time to identify (MTTI) security incidents.",
      "Executed incident response and breach analysis activities including log review, root-cause analysis, and formal incident reporting to management, ensuring timely escalation and complete documentation.",
      "Configured firewall rules, managed endpoint protection, and coordinated patch management; conducted vulnerability assessments and collaborated cross-functionally to remediate risks within defined SLA timelines.",
      "Operated Kali Linux in authorized lab and internal environments to ethically exploit known vulnerabilities, validating security gaps and supporting evidence-based remediation.",
      "Maintained incident records, risk registers, and remediation documentation to support audit readiness and ongoing compliance activities."
    ]
  }
];

export type Certification = {
  name: string;
  issuer: string;
  status: "Certified" | "In Progress" | "Fundamentals";
  icon: string;
  focusArea: string;
};

export const certifications: Certification[] = [
  {
    name: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    status: "Certified",
    icon: "ShieldCheck",
    focusArea: "Security principles, access control & network fundamentals"
  },
  {
    name: "eLearnSecurity Junior Penetration Tester (eJPT)",
    issuer: "INE Security",
    status: "In Progress",
    icon: "Target",
    focusArea: "Practical, hands-on penetration testing methodology"
  },
  {
    name: "CCNA Networking Fundamentals",
    issuer: "Professional Development",
    status: "Fundamentals",
    icon: "Network",
    focusArea: "Networking fundamentals and routing & switching concepts"
  },
  {
    name: "Ethical Hacking & Penetration Testing",
    issuer: "Professional Development",
    status: "Certified",
    icon: "Bug",
    focusArea: "Offensive security techniques & exploitation methodology"
  },
  {
    name: "Sumo Logic Fundamentals",
    issuer: "Sumo Logic",
    status: "Certified",
    icon: "BarChart3",
    focusArea: "Log analytics & cloud-native SIEM fundamentals"
  },
  {
    name: "Fortinet FCF Fundamentals",
    issuer: "Fortinet",
    status: "Certified",
    icon: "Flame",
    focusArea: "Firewall administration & network security fundamentals"
  },
  {
    name: "Tenable Nessus Professional",
    issuer: "Tenable",
    status: "Certified",
    icon: "ScanSearch",
    focusArea: "Vulnerability scanning & assessment methodology"
  }
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
};

export const blogPosts: BlogPost[] = [
  { slug: "deploying-wazuh-siem", title: "Deploying Wazuh SIEM in Production: A Practical Guide", excerpt: "A field-tested walkthrough of standing up Wazuh Manager, Indexer, and Dashboard components across virtualized enterprise infrastructure.", tag: "SIEM Engineering", readTime: "8 min" },
  { slug: "sysmon-integration", title: "Sysmon Integration for High-Fidelity Endpoint Telemetry", excerpt: "How Sysmon configuration decisions directly shape the quality of detection engineering downstream.", tag: "Detection Engineering", readTime: "6 min" },
  { slug: "virustotal-integration", title: "Enriching SIEM Alerts with VirusTotal IOC Analysis", excerpt: "Reducing manual triage time by wiring automated file and IOC reputation checks into the detection pipeline.", tag: "Threat Intelligence", readTime: "5 min" },
  { slug: "cisco-syslog-integration", title: "Cisco Switch Syslog Forwarding: Lessons from the Field", excerpt: "Common pitfalls when forwarding Cisco switch logs into a centralized SIEM, and how to avoid them.", tag: "SIEM Engineering", readTime: "7 min" },
  { slug: "owasp-top-10", title: "OWASP Top 10 in Practice: Beyond the Checklist", excerpt: "Why understanding business context matters as much as the vulnerability class when scoping a pentest.", tag: "Penetration Testing", readTime: "9 min" },
  { slug: "mitre-attack-mapping", title: "Mapping Detection Rules to MITRE ATT&CK", excerpt: "A practical approach to aligning custom detection content with adversary tactics and techniques.", tag: "Detection Engineering", readTime: "7 min" },
  { slug: "pentest-methodology", title: "A Repeatable Penetration Testing Methodology for Enterprise Engagements", excerpt: "Structuring recon, exploitation, and reporting phases for consistent, high-quality VAPT delivery.", tag: "Penetration Testing", readTime: "10 min" },
  { slug: "saudi-aramco-ccc", title: "Understanding the Saudi Aramco Cybersecurity Compliance Certification (CCC)", excerpt: "What third-party vendors need to know before an Aramco CCC compliance audit.", tag: "GRC", readTime: "8 min" },
  { slug: "nca-ecc-overview", title: "NCA Essential Cybersecurity Controls (ECC): An Overview", excerpt: "Breaking down the ECC domains and how organizations in Saudi Arabia can approach readiness.", tag: "GRC", readTime: "7 min" },
  { slug: "sama-csf-overview", title: "SAMA Cybersecurity Framework: A Practical Introduction", excerpt: "How financial-sector entities in Saudi Arabia can interpret and operationalize the SAMA CSF.", tag: "GRC", readTime: "6 min" }
];

export type ProjectIntegration = {
  title: string;
  description: string;
  keyAchievements: string[];
  highlights: string[];
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  cover: string;
  complexity: string;
  businessImpact: string;
  technologies: string[];
  overview: string;
  objectives: string[];
  architecture: string;
  challenges: string[];
  implementation: string[];
  results: string[];
  lessons: string[];
  integrations?: ProjectIntegration[];
  featured: boolean;
};

export const projects: ProjectCaseStudy[] = [
  {
    slug: "cst-crf-compliance-evidence-review",
    title: "CST CRF Compliance Evidence Review",
    category: "GRC & Compliance",
    summary: "Independent consulting engagement reviewing evidence and audit readiness across 25 CST CRF controls for a Saudi organization.",
    cover: "compliance",
    complexity: "Saudi Regulatory Compliance",
    businessImpact: "Organized control evidence, highlighted documentation gaps, and supported audit preparation with a structured tracker and readiness findings.",
    technologies: ["CST CRF", "Evidence Tracker", "Gap Assessment", "Google Workspace", "Policy & Procedure Review"],
    overview: "Provided independent consulting support for a CST CRF compliance evidence review. The engagement focused on checking supporting evidence for 25 controls, reviewing implementation status and N/A justifications, and preparing clear findings for audit follow-up.",
    objectives: [
      "Review supporting evidence for 25 CST CRF controls",
      "Validate evidence relevance, completeness, and currency",
      "Review the rationale for controls marked not applicable",
      "Record gaps and provide practical corrective recommendations"
    ],
    architecture: "The review used a control-by-control evidence tracker linking each requirement to its implementation status, supporting documents, observations, and recommended follow-up actions.",
    challenges: [
      "Ensuring evidence clearly demonstrated the control requirement",
      "Distinguishing implemented controls from controls requiring additional proof",
      "Making N/A justifications understandable and supportable during audit discussions"
    ],
    implementation: [
      "Reviewed evidence and documentation against 25 CST CRF controls",
      "Checked implementation evidence and recorded observations in an evidence tracker",
      "Reviewed the stated N/A rationale for applicable controls",
      "Identified missing, outdated, or insufficient supporting evidence",
      "Prepared recommendations and audit-readiness findings for client follow-up"
    ],
    results: [
      "Completed a structured review covering 25 controls",
      "Delivered an evidence tracker and gap observations",
      "Provided corrective recommendations and audit-readiness support"
    ],
    lessons: [
      "Evidence should directly demonstrate the control activity rather than simply reference a policy",
      "Clear ownership, dates, versions, and approval records improve audit traceability"
    ],
    featured: true
  },
  {
    slug: "open-source-soc-deployment-consulting",
    title: "Open-Source SOC Deployment Consulting",
    category: "SOC & SIEM Consulting",
    summary: "Prepared a technical proposal and deployment scope for an open-source SOC environment built around Wazuh and Suricata.",
    cover: "wazuh",
    complexity: "Independent Consulting · Solution Planning",
    businessImpact: "Defined a practical starting architecture and implementation scope for centralized security monitoring and network threat detection.",
    technologies: ["Wazuh SIEM", "Suricata", "Ubuntu Server", "Log Collection", "Network IDS", "SOC Architecture"],
    overview: "An independent consulting engagement focused on planning an open-source SOC deployment. The work centered on preparing a technical proposal, defining the solution scope, and describing how Wazuh and Suricata can contribute to centralized monitoring and network threat detection. This portfolio entry represents proposal and planning work, not a claim that the production deployment has been completed.",
    objectives: [
      "Define the scope for an open-source SOC environment",
      "Describe the roles of Wazuh SIEM and Suricata",
      "Outline deployment components and implementation considerations",
      "Prepare a clear technical proposal for stakeholder review"
    ],
    architecture: "The proposed solution combines Wazuh for security event collection, analysis, and alerting with Suricata for network intrusion detection. Detailed sizing and integration decisions are to be confirmed against the client's final environment.",
    challenges: [
      "Keeping the proposed architecture aligned with the client's actual environment and budget",
      "Separating confirmed requirements from assumptions that need validation during discovery",
      "Explaining open-source components and implementation responsibilities clearly"
    ],
    implementation: [
      "Reviewed the requested SOC deployment scope",
      "Structured a Wazuh and Suricata solution approach",
      "Prepared the technical proposal and implementation scope",
      "Outlined deployment considerations and project delivery phases"
    ],
    results: [
      "Prepared an updated technical proposal for stakeholder consideration",
      "Documented the proposed Wazuh and Suricata solution approach",
      "Established a foundation for detailed discovery and implementation planning"
    ],
    lessons: [
      "SOC architecture should be sized against log sources, retention, endpoint count, and operational responsibilities",
      "A proposal should clearly distinguish planned capabilities from deployed and tested outcomes"
    ],
    featured: true
  },
  {
    slug: "enterprise-wazuh-siem-deployment",
    title: "Enterprise Wazuh SIEM Deployment",
    category: "SIEM Engineering",
    summary:
      "Architected and deployed an enterprise-grade Wazuh SIEM environment across virtualized infrastructure, integrating firewalls, network switches, cloud services, and multi-OS endpoints for centralized detection.",
    cover: "wazuh",
    complexity: "Enterprise · Advanced",
    businessImpact: "Replaced siloed logging with one centralized detection platform across the full endpoint fleet.",
    technologies: [
      "Wazuh (Manager, Indexer, Dashboard, Filebeat)",
      "Ubuntu Server 22.04 LTS",
      "VMware ESXi",
      "Proxmox",
      "VirtualBox",
      "Fortinet Firewall (SNMP)",
      "Sophos Firewall",
      "Cisco Switches (Syslog Forwarding)",
      "Microsoft 365 (Graph API)",
      "Office 365 Audit Logs",
      "SMTP",
      "Email Alerting",
      "VirusTotal",
      "Sysmon"
    ],
    overview:
      "This engagement involved designing and operationalizing a centralized SIEM capability from the ground up for an enterprise environment spanning multiple hypervisors and a mixed Windows, Linux, and macOS endpoint fleet. The objective was to move the client from fragmented, siloed logging toward a single pane of glass for detection and response.",
    objectives: [
      "Deploy a resilient, production-grade Wazuh architecture across virtualized infrastructure",
      "Centralize log ingestion from firewalls, switches, servers, and cloud services",
      "Achieve endpoint-level visibility across Windows, Linux, and macOS systems",
      "Build custom detection content mapped to MITRE ATT&CK",
      "Deliver both SOC-level and executive-level dashboards"
    ],
    architecture:
      "The Wazuh Manager, Indexer, and Dashboard components were deployed on Ubuntu Server 22.04 LTS across a VMware ESXi and Proxmox hybrid virtualization layer, with Filebeat handling log shipping. Fortinet and Sophos firewalls forwarded logs via SNMP and syslog respectively, Cisco switches were configured for syslog forwarding into the Wazuh Manager, and Microsoft 365 activity was ingested via the Graph API. Wazuh agents were deployed fleet-wide across Windows, Linux, and macOS endpoints, with Sysmon layered on Windows hosts for high-fidelity process, network, and registry telemetry. VirusTotal was integrated to automatically enrich file and IOC-based alerts with reputation data.",
    challenges: [
      "Normalizing log formats across heterogeneous sources (firewalls, switches, cloud, endpoints) into a consistent detection pipeline",
      "Tuning alert thresholds to preserve detection coverage while minimizing analyst fatigue from noisy defaults",
      "Ensuring reliable syslog forwarding from Cisco network infrastructure without overloading the Manager",
      "Balancing dashboard design between technical SOC needs and executive-level reporting clarity"
    ],
    implementation: [
      "Provisioned and hardened the Wazuh Manager, Indexer, and Dashboard stack on Ubuntu Server 22.04 LTS",
      "Configured Filebeat for reliable, resilient log shipping to the Indexer",
      "Integrated Fortinet Firewall (SNMP), Sophos Firewall, and Cisco switches (syslog forwarding) as network log sources",
      "Connected Microsoft 365 via Graph API for cloud identity and activity telemetry",
      "Deployed Wazuh agents across the Windows, Linux, and macOS endpoint fleet, layering Sysmon on Windows hosts",
      "Integrated VirusTotal for automated IOC and file-reputation enrichment",
      "Authored custom detection and alerting rules mapped to MITRE ATT&CK techniques",
      "Designed and built separate SOC-analyst and executive-level dashboards"
    ],
    results: [
      "Established a single centralized logging and detection platform across previously siloed infrastructure",
      "Achieved endpoint coverage across the full Windows, Linux, and macOS fleet",
      "Reduced manual IOC triage effort through automated VirusTotal enrichment",
      "Delivered custom, MITRE ATT&CK-aligned detection content tuned for the client's environment",
      "Provided leadership with clear, non-technical dashboards summarizing security posture and detection activity"
    ],
    lessons: [
      "Early investment in log normalization pays dividends later in detection rule accuracy",
      "Executive dashboards require a fundamentally different design language than analyst-facing views",
      "Network device log forwarding (Cisco, firewalls) needs careful rate and volume planning to avoid ingestion bottlenecks"
    ],
    integrations: [
      {
        title: "Microsoft 365 & Email Alert Integration",
        description:
          "Successfully implemented Microsoft 365 (Office 365) integration with Wazuh SIEM using the Microsoft Graph API to collect cloud audit logs and enhance centralized security monitoring.",
        keyAchievements: [
          "Integrated Microsoft 365 Audit Logs with Wazuh using the Microsoft Graph API",
          "Configured Wazuh to collect and monitor Microsoft 365 security events",
          "Developed a custom email alert workflow for High and Critical severity alerts",
          "Configured SMTP email notifications to deliver security alerts directly to the client's mailbox",
          "Customized Wazuh alert rules to minimize false positives while ensuring critical incidents are immediately notified",
          "Validated the complete alerting pipeline by generating test events and confirming successful email delivery",
          "Improved incident response by enabling near real-time security notifications"
        ],
        highlights: [
          "Microsoft 365 Graph API Integration",
          "Office 365 Audit Log Collection",
          "Custom Email Alerting",
          "High & Critical Severity Notifications",
          "SMTP Integration",
          "End-to-End Alert Validation"
        ]
      }
    ],
    featured: true
  },
  {
    slug: "enterprise-wallix-pam-deployment",
    title: "Enterprise Wallix Bastion PAM Deployment",
    category: "Privileged Access Management",
    summary:
      "End-to-end deployment of Wallix Bastion PAM — from ISO provisioning through production hardening — onboarding enterprise Linux and Windows servers with full session governance.",
    cover: "wallix",
    complexity: "Enterprise · Intermediate",
    businessImpact: "Closed a privileged-access audit gap by brokering every administrative session through a governed, recorded pathway.",
    technologies: [
      "Wallix Bastion",
      "VMware ESXi",
      "SSH",
      "RDP",
      "Session Recording",
      "Audit Logging"
    ],
    overview:
      "This project delivered a complete Privileged Access Management capability for an enterprise client, replacing ad hoc administrative access with a governed, auditable, single point of privileged entry into critical Linux and Windows infrastructure.",
    objectives: [
      "Provision and harden the Wallix Bastion virtual appliance in production",
      "Onboard enterprise Linux and Windows servers under centralized privileged access control",
      "Enable full session recording and audit logging for compliance and forensic readiness",
      "Validate secure access hardening across administrative account tiers"
    ],
    architecture:
      "The Wallix Bastion virtual appliance was provisioned on VMware ESXi directly from the official Wallix Support Portal ISO. Boot Admin, Super Admin, and Administrator account tiers were configured with secure web access, encryption, and passphrase hardening. Enterprise Linux and Windows servers were then onboarded as managed targets, with SSH and RDP connectivity brokered through the Bastion rather than direct access.",
    challenges: [
      "Migrating existing administrative workflows to a brokered-access model without disrupting operations",
      "Validating SSH and session recording reliability across a mixed Linux and Windows server estate",
      "Establishing account tiering (Boot Admin, Super Admin, Administrator) aligned with least-privilege principles"
    ],
    implementation: [
      "Provisioned the Wallix Bastion virtual appliance on VMware ESXi from the official support portal ISO",
      "Configured Boot Admin, Super Admin, and Administrator accounts with secure web access and passphrase hardening",
      "Onboarded enterprise Linux and Windows servers as managed privileged targets",
      "Validated SSH connectivity, session recording, and audit logging across onboarded systems",
      "Integrated enterprise applications with Wallix Bastion for centralized privileged access management",
      "Performed end-to-end testing, deployment validation, and operational handover"
    ],
    results: [
      "Delivered a fully governed privileged access pathway across enterprise Linux and Windows infrastructure",
      "Enabled complete session recording and audit logging for every privileged session",
      "Strengthened compliance posture ahead of regulatory and client audit requirements",
      "Provided a documented operational handover for ongoing administration"
    ],
    lessons: [
      "Account tiering decisions early in deployment materially simplify ongoing PAM governance",
      "Session recording and audit logging should be validated per-target, not assumed at the platform level"
    ],
    featured: true
  },
  {
    slug: "cybersecurity-solution-consulting",
    title: "Cybersecurity Solution Consulting & Technical Presales",
    category: "Technical Presales",
    summary:
      "Supported enterprise customers throughout the cybersecurity solution lifecycle — conducting technical discovery, recommending security technologies, coordinating vendor demonstrations, and assisting in proposal preparation for SIEM, Vulnerability Management, PAM, and Email Security engagements.",
    cover: "presales-consulting",
    complexity: "Enterprise · Consulting",
    businessImpact: "Helped enterprise customers identify, evaluate, and select the right cybersecurity technologies — reducing solution selection risk and supporting faster, more informed deployment decisions.",
    technologies: [
      "Wazuh SIEM",
      "Tenable Nessus",
      "Microsoft 365 Security",
      "PAM",
      "Email Security",
      "Endpoint Security",
      "Vulnerability Management",
      "Security Compliance",
      "Solution Design",
      "RFP/RFQ"
    ],
    overview:
      "This engagement area covers the technical presales and solution consulting work carried out alongside the delivery team at Smart Shield Cyber Security. The focus was on engaging enterprise customers from the earliest stages of their security requirements — understanding their infrastructure, business objectives, and compliance posture — through to recommending, demonstrating, and validating the right cybersecurity solutions.",
    objectives: [
      "Understand customer business objectives, infrastructure environments, and existing security posture",
      "Recommend cybersecurity solutions aligned to customer requirements and compliance obligations",
      "Coordinate product demonstrations and POC activities with OEMs and cybersecurity vendors",
      "Assist in preparing technical proposals, SOW, BOM, and RFP/RFQ responses",
      "Support customers through solution evaluation, vendor selection, and technology decisions"
    ],
    architecture:
      "The presales engagement model followed a structured lifecycle: initial requirement discovery sessions with customer stakeholders, followed by technical environment analysis, solution mapping, vendor and OEM coordination for demonstrations and POC activities, and finally proposal and documentation support. This lifecycle was applied across solution areas including SIEM, Vulnerability Management, PAM, Email Security, and Endpoint Security.",
    challenges: [
      "Translating diverse customer requirements — spanning compliance, operational risk, and budget constraints — into a coherent, justified solution recommendation",
      "Coordinating between multiple OEMs and vendors while maintaining consistent engagement timelines",
      "Communicating complex security architectures clearly to both technical teams and non-technical customer stakeholders",
      "Scoping Proof of Concept activities to demonstrate value without overextending pre-sales resources"
    ],
    implementation: [
      "Conducted technical discovery meetings with customer stakeholders to capture requirements, infrastructure details, and security objectives",
      "Mapped customer requirements to appropriate cybersecurity solutions across SIEM, Vulnerability Management, PAM, Email Security, and Endpoint Security",
      "Coordinated with OEM and vendor technical teams to schedule and deliver product demonstrations and POC activities",
      "Prepared and contributed to technical proposals, Statements of Work (SOW), Bills of Materials (BOM), and RFP/RFQ response documents",
      "Presented solution architectures and implementation approaches to customer decision-makers",
      "Supported customers during evaluation phases, addressing technical questions and validating solution fit",
      "Worked alongside sales and implementation teams to ensure seamless handoff from presales to delivery"
    ],
    results: [
      "Supported multiple enterprise customers through the full presales lifecycle from requirement gathering to solution recommendation",
      "Enabled informed technology selection decisions by delivering clear, evidence-based solution comparisons and demonstrations",
      "Strengthened customer confidence through structured technical engagement and transparent proposal documentation",
      "Built effective working relationships with OEM and vendor technical teams to accelerate demonstration and POC coordination"
    ],
    lessons: [
      "Deep technical credibility — knowing the products at implementation depth — significantly increases customer trust during presales",
      "Clear documentation of customer requirements early in the engagement prevents scope misalignment later",
      "Effective presales requires equal emphasis on business context and technical fit — neither alone is sufficient"
    ],
    featured: true
  },
  {
    slug: "network-penetration-testing",
    title: "Network Penetration Testing",
    category: "Offensive Security",
    summary:
      "Enterprise network penetration testing identifying and exploiting vulnerabilities across firewalls, routers, switches, and critical network systems.",
    cover: "network-pentest",
    complexity: "Enterprise · Advanced",
    businessImpact: "Gave the client's technical team a validated, prioritized remediation list ahead of a compliance audit deadline.",
    technologies: ["Nmap", "Tenable Nessus", "Burp Suite", "OpenVAS", "OWASP ZAP", "PowerShell", "Wireshark"],
    overview:
      "A comprehensive network penetration test was conducted against enterprise client infrastructure to identify exploitable weaknesses in network devices and critical systems before they could be leveraged by real-world attackers.",
    objectives: [
      "Identify vulnerabilities across firewalls, routers, switches, and critical network systems",
      "Exploit validated vulnerabilities to demonstrate real-world business risk",
      "Eliminate false positives through manual and scripted verification",
      "Deliver CVSS-scored findings with proof-of-concept evidence"
    ],
    architecture:
      "Testing followed a structured methodology of reconnaissance, automated scanning, manual verification, and exploitation, layered against the client's network segmentation and critical infrastructure zones.",
    challenges: [
      "Distinguishing genuine vulnerabilities from scanner false positives across a large device inventory",
      "Safely validating exploitation paths in a live enterprise network without service disruption",
      "Mapping technical findings to OWASP Top 10 categories for consistent client reporting"
    ],
    implementation: [
      "Performed reconnaissance and asset discovery across the client's network estate",
      "Executed automated vulnerability scanning using Nmap, Tenable Nessus, OpenVAS, and OWASP ZAP",
      "Conducted manual testing and PowerShell-based verification to eliminate false positives",
      "Identified and exploited OWASP Top 10 vulnerabilities across firewalls, routers, and switches",
      "Applied CVSS scoring methodology to prioritize findings by business risk",
      "Delivered a CVSS-scored report with proof-of-concept evidence and remediation recommendations"
    ],
    results: [
      "Delivered a validated set of exploitable vulnerabilities with proof-of-concept evidence",
      "Provided prioritized, CVSS-scored remediation guidance to the client's technical team",
      "Eliminated false positives through rigorous manual verification, increasing report credibility"
    ],
    lessons: [
      "Manual verification is essential to preserving client trust in automated scan output",
      "CVSS scoring alone is insufficient without clear business-risk framing for non-technical stakeholders"
    ],
    featured: true
  },
  {
    slug: "web-application-penetration-testing",
    title: "Web Application Penetration Testing",
    category: "Offensive Security",
    summary:
      "OWASP Top 10-aligned web application penetration testing engagements identifying, validating, and reporting exploitable vulnerabilities.",
    cover: "webapp-pentest",
    complexity: "Enterprise · Intermediate",
    businessImpact: "Strengthened client confidence in application security posture ahead of go-live, with a clear remediation roadmap.",
    technologies: ["Burp Suite", "OWASP ZAP", "Nmap", "Tenable Nessus", "Wireshark"],
    overview:
      "Web application penetration testing engagements were conducted for enterprise clients to identify vulnerabilities across authentication, session management, input handling, and business logic layers.",
    objectives: [
      "Identify OWASP Top 10 vulnerabilities within client web applications",
      "Validate and exploit findings to confirm real-world impact",
      "Deliver CVSS-scored, evidence-backed reporting with remediation guidance"
    ],
    architecture:
      "Testing was performed using a combination of automated scanning (Burp Suite, OWASP ZAP) and manual testing techniques across authentication flows, session handling, input validation, and access control layers of each target application.",
    challenges: [
      "Testing business-logic vulnerabilities that automated tools cannot detect",
      "Validating findings without impacting production application availability",
      "Communicating technical web application risk in terms non-technical stakeholders could act on"
    ],
    implementation: [
      "Mapped application attack surface across authentication, session management, and input handling layers",
      "Executed automated scanning using Burp Suite and OWASP ZAP",
      "Performed manual testing for business-logic and access-control vulnerabilities",
      "Applied CVSS scoring methodology to prioritize identified risks",
      "Delivered proof-of-concept-backed reports with prioritized remediation guidance"
    ],
    results: [
      "Identified and validated OWASP Top 10 vulnerabilities across tested applications",
      "Delivered CVSS-scored reports with clear, prioritized remediation roadmaps",
      "Strengthened client confidence in application security posture ahead of go-live"
    ],
    lessons: [
      "Manual business-logic testing consistently surfaces the highest-impact findings",
      "Clear proof-of-concept evidence significantly accelerates client remediation timelines"
    ],
    featured: true
  },
  {
    slug: "cybersecurity-awareness-platform",
    title: "Cybersecurity Awareness Platform",
    category: "Security Engineering",
    summary:
      "A full-stack cybersecurity awareness platform simulating real-world phishing and social engineering attacks with role-based training and completion tracking.",
    cover: "awareness-platform",
    complexity: "Independent Build · Intermediate",
    businessImpact: "Gave organizations a measurable way to track phishing-readiness training completion instead of one-off awareness emails.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL", "GitHub", "Netlify"],
    overview:
      "This project was designed to help organizations build employee resilience against phishing and social engineering by simulating realistic attack scenarios in a controlled, trackable environment.",
    objectives: [
      "Simulate real-world phishing and social engineering attacks across difficulty tiers",
      "Provide role-based dashboards for administrators and employees",
      "Track training completion for compliance and awareness reporting"
    ],
    architecture:
      "A full-stack web application was built with a Node.js backend, MySQL data layer, and a JavaScript front end, implementing role-based access control (RBAC) to separate administrator and employee experiences.",
    challenges: [
      "Designing phishing scenarios realistic enough to be effective without being deceptive beyond training intent",
      "Implementing RBAC cleanly across admin and employee dashboards",
      "Building a completion-tracking model suitable for compliance reporting"
    ],
    implementation: [
      "Designed phishing and social engineering scenarios across Easy, Medium, and Hard difficulty levels",
      "Built role-based access control (RBAC) for Admin and Employee dashboards",
      "Developed training modules with completion tracking",
      "Implemented the application using HTML, CSS, JavaScript, Node.js, and MySQL",
      "Deployed via GitHub and Netlify for cloud-based enterprise access"
    ],
    results: [
      "Delivered a working, deployable awareness training platform with tiered simulation difficulty",
      "Enabled administrators to track employee completion and readiness",
      "Demonstrated full-stack development capability alongside core security engineering skills"
    ],
    lessons: [
      "Security awareness tooling benefits from the same UX rigor as customer-facing products",
      "Completion tracking data is only useful if paired with a clear remediation/training loop"
    ],
    featured: false
  }
];

