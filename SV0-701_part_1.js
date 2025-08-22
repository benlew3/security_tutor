import React, { useState, useEffect } from 'react';
import { BookOpen, Shield, CheckCircle, ArrowRight, ArrowLeft, RotateCcw, Target, Brain, Users, Lock, FileText, Lightbulb, HelpCircle, Trophy, TrendingUp, Eye, AlertTriangle, Key, Database } from 'lucide-react';

const SecurityPlusLearning = () => {
  const [currentModule, setCurrentModule] = useState('dashboard');
  const [currentSection, setCurrentSection] = useState(0);
  const [progress, setProgress] = useState({
    securityControls: { completed: false, score: 0, attempts: 0 },
    fundamentals: { completed: false, score: 0, attempts: 0 },
    changeManagement: { completed: false, score: 0, attempts: 0 },
    cryptographic: { completed: false, score: 0, attempts: 0 },
    coreQuiz: { completed: false, score: 0, attempts: 0 }
  });
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResults, setQuizResults] = useState(null);
  const [showQA, setShowQA] = useState(false);

  // Security Controls Content
  const securityControlsContent = {
    title: "Security Controls",
    description: "Understanding the 10 types of security controls and their implementation",
    sections: [
      {
        title: "Technical Controls",
        icon: <Shield className="w-6 h-6" />,
        content: "Technical controls are security measures implemented through technology, software, and automated systems that operate without direct human intervention. These controls form the backbone of modern cybersecurity infrastructure.",
        
        definition: "Technical controls are security safeguards that are implemented and executed by computer systems. They use technology to restrict access, detect threats, and protect data through automated processes. These controls operate continuously and can respond to threats in real-time without human intervention.",
        
        coreCharacteristics: [
          "Automated operation - Function without constant human oversight",
          "Scalable deployment - Can protect multiple systems simultaneously", 
          "Consistent enforcement - Apply security policies uniformly",
          "Real-time response - React to threats as they occur",
          "Centralized management - Controlled from unified platforms",
          "Audit trail generation - Create logs for compliance and analysis"
        ],
        
        details: [
          {
            name: "Firewalls (Network & Host-based)",
            explanation: "Network security devices that monitor and control incoming and outgoing network traffic based on predetermined security rules. Firewalls establish a barrier between trusted internal networks and untrusted external networks.",
            types: "Packet-filtering, Stateful inspection, Application-layer, Next-generation firewalls (NGFW)",
            implementation: "Deployed at network perimeters, between network segments, and on individual hosts",
            businessValue: "Prevents unauthorized network access, reduces attack surface, enables network segmentation"
          },
          {
            name: "Antivirus/Anti-malware Solutions",
            explanation: "Software programs designed to detect, prevent, and remove malicious software including viruses, worms, trojans, spyware, and ransomware. Modern solutions use signature-based detection, heuristic analysis, and behavioral monitoring.",
            types: "Signature-based, Heuristic, Behavioral analysis, Cloud-based scanning, Machine learning detection",
            implementation: "Installed on endpoints, servers, and email gateways with centralized management",
            businessValue: "Protects against malware infections, maintains system integrity, prevents data theft"
          },
          {
            name: "Intrusion Detection Systems (IDS) & Intrusion Prevention Systems (IPS)",
            explanation: "Security tools that monitor network traffic and system activities for malicious activities or policy violations. IDS detects and alerts, while IPS can take active measures to block threats.",
            types: "Network-based (NIDS/NIPS), Host-based (HIDS/HIPS), Signature-based, Anomaly-based",
            implementation: "Deployed at network chokepoints, on critical servers, integrated with SIEM systems",
            businessValue: "Early threat detection, automated threat response, compliance support"
          },
          {
            name: "Encryption Technologies",
            explanation: "Cryptographic techniques that transform readable data into unreadable format using mathematical algorithms and keys. Protects data confidentiality during storage and transmission.",
            types: "Symmetric (AES), Asymmetric (RSA), Hashing (SHA), Transport (TLS/SSL), Storage (BitLocker, FileVault)",
            implementation: "Applied to databases, file systems, network communications, and portable devices",
            businessValue: "Data confidentiality, regulatory compliance, intellectual property protection"
          },
          {
            name: "Access Control Lists (ACLs) & Identity Management",
            explanation: "Rules and systems that determine which users or systems can access specific resources and what actions they can perform. Includes user authentication, authorization, and account management.",
            types: "Discretionary (DAC), Mandatory (MAC), Role-based (RBAC), Attribute-based (ABAC)",
            implementation: "Configured on operating systems, applications, network devices, and cloud services",
            businessValue: "Principle of least privilege, unauthorized access prevention, audit compliance"
          },
          {
            name: "Multi-factor Authentication (MFA)",
            explanation: "Security system requiring multiple authentication factors to verify user identity. Combines something you know (password), something you have (token), and something you are (biometric).",
            types: "SMS codes, Hardware tokens, Software tokens, Biometrics, Smart cards, Push notifications",
            implementation: "Integrated with applications, VPNs, operating systems, and cloud services",
            businessValue: "Stronger authentication, reduced credential theft impact, regulatory compliance"
          },
          {
            name: "Data Loss Prevention (DLP)",
            explanation: "Technologies that detect potential data breaches and prevent sensitive data from leaving the organization through unauthorized channels. Monitors data in use, in motion, and at rest.",
            types: "Network DLP, Endpoint DLP, Storage DLP, Cloud DLP, Content-aware protection",
            implementation: "Deployed on network gateways, endpoints, email systems, and cloud platforms",
            businessValue: "Intellectual property protection, regulatory compliance, insider threat mitigation"
          },
          {
            name: "Security Information and Event Management (SIEM)",
            explanation: "Centralized logging and analysis platform that aggregates security data from multiple sources, correlates events, and provides real-time analysis of security alerts.",
            types: "On-premises, Cloud-based, Hybrid, User and Entity Behavior Analytics (UEBA) integration",
            implementation: "Deployed as centralized platform collecting logs from all security tools and systems",
            businessValue: "Threat detection, incident response, compliance reporting, security visibility"
          }
        ],
        
        implementationConsiderations: [
          "Performance impact on systems and networks",
          "Integration complexity with existing infrastructure", 
          "Ongoing maintenance and updates required",
          "User experience and productivity effects",
          "Cost of licensing, hardware, and management",
          "Skill requirements for configuration and monitoring"
        ],
        
        realWorld: "In a financial institution, technical controls create layered security: Firewalls segment the network into zones (DMZ, internal, secure), IDS monitors for suspicious activities, DLP prevents customer data from being emailed externally, MFA protects administrative access, and SIEM correlates all security events. When an employee's laptop is infected with malware, the antivirus quarantines it, the firewall blocks its network access, and SIEM alerts the security team immediately.",
        
        integration: "Technical controls integrate seamlessly with physical controls (badge readers trigger account lockouts) and administrative controls (security policies define technical configurations). They provide the enforcement mechanism for organizational security policies and create audit trails for compliance reporting.",
        
        bestPractices: [
          "Defense in depth - Layer multiple technical controls",
          "Regular updates - Keep signatures and rules current",
          "Centralized management - Use unified platforms when possible",
          "Automated response - Configure automatic threat mitigation",
          "Monitoring and alerting - Ensure 24/7 security operations",
          "Performance testing - Validate security doesn't impact business operations"
        ]
      },
      {
        title: "Preventive Controls",
        icon: <AlertTriangle className="w-6 h-6" />,
        content: "Preventive controls are security measures designed to stop security incidents, breaches, or violations before they occur. These controls act as the first line of defense by eliminating or reducing the likelihood of threats materializing.",
        
        definition: "Preventive controls are proactive security measures that work to prevent security incidents from occurring in the first place. They address potential vulnerabilities and attack vectors before they can be exploited, making them the most cost-effective type of security control since they avoid the need for incident response and recovery efforts.",
        
        coreCharacteristics: [
          "Proactive approach - Address threats before they materialize",
          "Cost-effective - Less expensive than reactive measures",
          "Risk reduction - Lower the probability of successful attacks",
          "Multiple layers - Work together for comprehensive protection",
          "Continuous operation - Provide ongoing protection",
          "Foundation building - Create secure baseline configurations"
        ],
        
        details: [
          {
            name: "Security Awareness Training & Education",
            explanation: "Comprehensive programs that educate employees about cybersecurity threats, safe computing practices, and organizational security policies. Human-focused security measure addressing the largest attack vector.",
            types: "Phishing simulations, Social engineering awareness, Password security, Incident reporting, Role-specific training",
            implementation: "Regular training sessions, computer-based training modules, simulated attacks, security newsletters",
            businessValue: "Reduces human error, creates security-conscious culture, improves incident reporting"
          },
          {
            name: "Access Controls & Authentication Systems",
            explanation: "Mechanisms that restrict access to systems, applications, and data based on user identity, role, and authorization level. Implements principle of least privilege across the organization.",
            types: "Role-based access control (RBAC), Mandatory access control (MAC), Discretionary access control (DAC), Attribute-based access control (ABAC)",
            implementation: "Identity management systems, directory services, privileged access management, zero trust architecture",
            businessValue: "Unauthorized access prevention, insider threat mitigation, compliance achievement"
          },
          {
            name: "Secure Configuration Management",
            explanation: "Process of establishing and maintaining secure baseline configurations for systems, applications, and network devices. Involves hardening systems by disabling unnecessary services and applying security patches.",
            types: "Operating system hardening, Application security configuration, Network device hardening, Cloud security baselines",
            implementation: "Configuration management tools, security benchmarks (CIS Controls), automated compliance scanning",
            businessValue: "Vulnerability reduction, consistent security posture, streamlined maintenance"
          },
          {
            name: "Physical Security Barriers",
            explanation: "Physical measures that prevent unauthorized access to facilities, equipment, and sensitive areas. Creates multiple layers of physical protection around critical assets.",
            types: "Perimeter fencing, Access control vestibules, Reinforced doors, Window security, Vehicle barriers",
            implementation: "Security zones, defense in depth physical design, integration with electronic systems",
            businessValue: "Asset protection, regulatory compliance, deterrent effect"
          },
          {
            name: "Security Policies & Procedures",
            explanation: "Written guidelines that define acceptable behavior, security requirements, and operational procedures. Establishes the framework for all other security controls.",
            types: "Acceptable use policies, Password policies, Incident response procedures, Data classification policies",
            implementation: "Policy development lifecycle, regular reviews, employee acknowledgment, enforcement mechanisms",
            businessValue: "Consistent security approach, legal protection, compliance framework"
          },
          {
            name: "Backup & Recovery Systems",
            explanation: "Automated systems that create and maintain copies of critical data and system configurations to enable recovery from data loss, corruption, or ransomware attacks.",
            types: "Full backups, Incremental backups, Differential backups, Cloud backups, Disaster recovery sites",
            implementation: "Backup software, offsite storage, automated scheduling, recovery testing",
            businessValue: "Business continuity, data protection, ransomware resilience"
          },
          {
            name: "Vulnerability Management Programs",
            explanation: "Systematic approach to identifying, evaluating, treating, and reporting security vulnerabilities in systems and applications before they can be exploited.",
            types: "Vulnerability scanning, Penetration testing, Code review, Configuration assessment",
            implementation: "Automated scanning tools, regular assessments, patch management, risk prioritization",
            businessValue: "Proactive risk reduction, compliance support, security posture improvement"
          },
          {
            name: "Network Segmentation & Isolation",
            explanation: "Dividing networks into smaller, isolated segments to limit the scope of potential breaches and control traffic flow between different network zones.",
            types: "VLANs, Subnetting, DMZ implementation, Micro-segmentation, Zero trust network access",
            implementation: "Network switches, firewalls, software-defined networking, network access control",
            businessValue: "Breach containment, compliance support, improved network performance"
          }
        ],
        
        implementationConsiderations: [
          "User acceptance and training requirements",
          "Integration with existing business processes",
          "Ongoing maintenance and updates needed",
          "Initial implementation costs and timeline",
          "Performance and usability impacts",
          "Compliance and regulatory requirements"
        ],
        
        realWorld: "A healthcare organization implements preventive controls comprehensively: All staff complete HIPAA training annually, access to patient records requires role-based authentication, workstations are hardened with disabled USB ports, the facility has card-controlled access zones, and patient data is automatically backed up every 2 hours. When a phishing email arrives, trained employees recognize and report it, preventing any compromise.",
        
        integration: "Preventive controls work synergistically with detective controls (which monitor for prevention failures) and corrective controls (which respond when prevention isn't sufficient). They establish the security foundation that other control types build upon.",
        
        bestPractices: [
          "Defense in depth - Implement multiple preventive layers",
          "Regular training - Keep security awareness current",
          "Automated enforcement - Use technology to enforce policies",
          "Continuous monitoring - Track preventive control effectiveness",
          "Regular updates - Keep protections current with threat landscape",
          "Risk-based approach - Focus on highest impact preventive measures"
        ]
      },
      {
        title: "Managerial/Administrative Controls",
        icon: <Users className="w-6 h-6" />,
        content: "Management-driven policies, procedures, and guidelines that govern security operations.",
        details: [
          "Security policies and procedures - Organizational security framework",
          "Risk assessments - Identify and evaluate security risks",
          "Security awareness training - Employee education programs",
          "Background checks - Personnel security verification",
          "Incident response procedures - Structured response protocols",
          "Business continuity planning - Operational resilience",
          "Compliance audits - Regulatory requirement verification"
        ],
        realWorld: "A healthcare organization implements HIPAA compliance through administrative controls: written privacy policies, employee training on patient data handling, regular risk assessments, and documented incident response procedures.",
        integration: "Administrative controls provide the governance framework that technical and physical controls operate within, ensuring coordinated and compliant security implementation."
      },
      {
        title: "Deterrent Controls",
        icon: <Eye className="w-6 h-6" />,
        content: "Deterrent controls are security measures designed to discourage potential attackers, employees, or other threat actors from attempting unauthorized or malicious activities. These controls work by increasing the perceived risk of detection and consequences.",
        
        definition: "Deterrent controls create psychological barriers that discourage unwanted behavior by increasing the perceived likelihood of detection, punishment, or negative consequences. They work on the principle that rational threat actors will avoid actions where the risk of negative outcomes outweighs potential benefits. These controls are most effective when they are visible and when potential consequences are well-known.",
        
        coreCharacteristics: [
          "Psychological impact - Influence threat actor decision-making",
          "Visibility requirement - Must be noticeable to be effective",
          "Consequence awareness - Potential penalties must be known",
          "Rational actor assumption - Work best against calculated threats",
          "Proactive approach - Prevent attempts rather than just detect them",
          "Cost-effective - Often less expensive than technical controls"
        ],
        
        details: [
          {
            name: "Legal Warning Banners & Notices",
            explanation: "Explicit notifications displayed on systems and websites that inform users about monitoring, acceptable use policies, and legal consequences of unauthorized access or misuse.",
            types: "Login banners, Website disclaimers, Email footers, Network access warnings, Application splash screens",
            implementation: "System configuration, legal review, consistent messaging, prominent placement",
            businessValue: "Legal protection, policy awareness, deterrent effect, compliance demonstration"
          },
          {
            name: "Visible Surveillance Systems",
            explanation: "Security cameras and monitoring equipment that are intentionally visible to create awareness of observation and recording. The visibility itself serves as the primary deterrent function.",
            types: "CCTV cameras, Security signage, Monitoring announcements, Observation windows, Guard stations",
            implementation: "Strategic camera placement, clear signage, obvious monitoring equipment, staff awareness",
            businessValue: "Crime prevention, evidence collection capability, insurance benefits, liability reduction"
          },
          {
            name: "Security Personnel Presence",
            explanation: "Visible security guards, reception staff, and other personnel who create awareness of human oversight and immediate response capability.",
            types: "Uniformed guards, Reception personnel, Patrol officers, Plainclothes security, Security escorts",
            implementation: "Strategic positioning, visible uniforms, regular patrols, interaction protocols",
            businessValue: "Immediate response capability, customer confidence, crime deterrence, emergency response"
          },
          {
            name: "Audit Logging & Activity Monitoring",
            explanation: "Comprehensive logging systems that record user and system activities, creating awareness that actions are being tracked and can be reviewed later.",
            types: "Access logs, Transaction logs, System logs, Application logs, Network traffic logs",
            implementation: "Centralized logging, log retention policies, review procedures, automated alerting",
            businessValue: "Accountability creation, forensic capability, compliance support, behavior modification"
          },
          {
            name: "Published Consequences & Enforcement",
            explanation: "Clear communication of penalties, disciplinary actions, and legal consequences that will result from policy violations or unauthorized activities.",
            types: "Employee handbooks, Disciplinary policies, Prosecution policies, Termination procedures, Legal notices",
            implementation: "Policy development, legal review, employee communication, consistent enforcement",
            businessValue: "Behavior modification, legal protection, policy compliance, risk reduction"
          },
          {
            name: "Honeypots & Deception Technology",
            explanation: "Intentionally vulnerable or attractive systems designed to lure attackers and create uncertainty about which systems are real versus monitored traps.",
            types: "Network honeypots, Database honeypots, Application honeypots, Honeytokens, Deception networks",
            implementation: "Isolated deployment, monitoring systems, response procedures, threat intelligence integration",
            businessValue: "Early attack detection, attacker delay tactics, threat intelligence, security awareness"
          },
          {
            name: "Background Check Programs",
            explanation: "Employment screening processes that signal organizational commitment to security and create awareness that misconduct may be discovered.",
            types: "Criminal background checks, Credit checks, Reference verification, Education verification, Security clearances",
            implementation: "HR integration, legal compliance, ongoing monitoring, policy development",
            businessValue: "Risk reduction, insider threat prevention, regulatory compliance, due diligence"
          },
          {
            name: "Security Awareness Communications",
            explanation: "Regular communications about security threats, incidents, and organizational security posture that maintain security consciousness among employees.",
            types: "Security newsletters, Incident notifications, Threat briefings, Policy reminders, Training announcements",
            implementation: "Communication planning, regular scheduling, threat intelligence integration, feedback mechanisms",
            businessValue: "Security culture development, threat awareness, policy reinforcement, behavior modification"
          }
        ],
        
        implementationConsiderations: [
          "Legal requirements for monitoring and surveillance",
          "Privacy concerns and employee acceptance",
          "Cultural considerations and organizational fit",
          "Cost-effectiveness compared to other control types",
          "Integration with detective and preventive controls",
          "Maintenance of deterrent effectiveness over time"
        ],
        
        realWorld: "A corporate office building implements multiple deterrent controls: Login banners warn about monitoring and legal consequences, security cameras are prominently mounted with clear signage, uniformed guards patrol public areas, employee badges display photos and access levels, and the employee handbook clearly states that all computer activity is logged and reviewed. These visible measures discourage both external attackers and insider threats.",
        
        integration: "Deterrent controls work most effectively when integrated with detective controls (that actually perform the monitoring being advertised) and corrective controls (that carry out the threatened consequences). They support preventive controls by reducing the number of attack attempts that must be prevented.",
        
        bestPractices: [
          "Ensure visibility and awareness of deterrent measures",
          "Maintain consistency between deterrent messaging and actual capabilities",
          "Combine multiple deterrent types for maximum effect",
          "Regular communication about consequences and enforcement",
          "Legal review of all warning messages and policies",
          "Monitor effectiveness and adjust as needed"
        ]
      },
      {
        title: "Operational Controls",
        icon: <Target className="w-6 h-6" />,
        content: "Operational controls are security measures implemented through day-to-day operational activities, primarily carried out by people rather than automated systems. These controls bridge the gap between policy and technology through human oversight and decision-making.",
        
        definition: "Operational controls are security measures that are implemented and maintained through routine operational activities and human intervention. They require ongoing human involvement to function effectively and often serve as the bridge between administrative policies and technical implementations. These controls are essential for handling situations that require judgment, flexibility, or real-time decision-making.",
        
        coreCharacteristics: [
          "Human-dependent - Require people to implement and maintain",
          "Operational integration - Built into daily business processes",
          "Flexibility - Can adapt to changing circumstances",
          "Judgment-based - Allow for situational decision-making", 
          "Ongoing attention - Require continuous human oversight",
          "Process-oriented - Focus on how activities are performed"
        ],
        
        details: [
          {
            name: "Security Guard Operations & Physical Patrols",
            explanation: "Human security personnel who perform regular patrols, monitor facilities, and respond to security incidents. Provide adaptive security presence that can respond to unexpected situations.",
            types: "Foot patrols, Vehicle patrols, Static posts, Mobile response teams, Executive protection",
            implementation: "Guard scheduling, patrol routes, post orders, communication protocols, training programs",
            businessValue: "Immediate incident response, adaptive security coverage, customer service, emergency assistance"
          },
          {
            name: "Manual Access Control & Verification",
            explanation: "Human-performed verification of identities, credentials, and authorization before granting access to facilities, systems, or information. Provides judgment and flexibility beyond automated systems.",
            types: "Badge verification, Visitor management, ID checking, Authorization confirmation, Escort services",
            implementation: "Verification procedures, training programs, exception handling, documentation requirements",
            businessValue: "Flexible access control, fraud prevention, visitor security, compliance verification"
          },
          {
            name: "Security Awareness Training Delivery",
            explanation: "Ongoing educational programs delivered by security professionals to maintain and improve employee security knowledge and behavior. Requires human instruction and interaction.",
            types: "Classroom training, Workshops, Lunch-and-learns, Security briefings, Simulation exercises",
            implementation: "Training curricula, instructor certification, scheduling systems, competency testing",
            businessValue: "Security culture development, behavior modification, compliance training, incident reduction"
          },
          {
            name: "Incident Response Activities",
            explanation: "Human-driven activities for detecting, analyzing, containing, and recovering from security incidents. Requires expertise, judgment, and coordination that cannot be fully automated.",
            types: "Incident triage, Forensic analysis, Coordination activities, Communication management, Recovery oversight",
            implementation: "Response procedures, team training, communication plans, escalation protocols",
            businessValue: "Incident impact minimization, recovery acceleration, stakeholder communication, lessons learned"
          },
          {
            name: "Backup & Recovery Operations",
            explanation: "Human oversight and execution of data backup processes, recovery testing, and restoration activities. Ensures backup systems function correctly and data can be recovered when needed.",
            types: "Backup monitoring, Recovery testing, Restoration procedures, Media management, Offsite storage",
            implementation: "Backup procedures, testing schedules, recovery documentation, staff training",
            businessValue: "Data protection assurance, business continuity, disaster recovery capability, compliance support"
          },
          {
            name: "Change Management Procedures",
            explanation: "Human oversight of system and process changes to ensure security implications are considered and proper approvals are obtained before implementation.",
            types: "Change approval, Impact assessment, Testing oversight, Implementation monitoring, Rollback procedures",
            implementation: "Change control boards, approval workflows, documentation requirements, testing procedures",
            businessValue: "Security maintenance, stability assurance, risk management, compliance support"
          },
          {
            name: "Visitor Management & Escort Procedures",
            explanation: "Human-controlled processes for managing non-employee access to facilities, including registration, badge issuance, escort assignment, and departure processing.",
            types: "Visitor registration, Badge issuance, Escort assignment, Area restrictions, Departure processing",
            implementation: "Reception procedures, escort training, access policies, visitor systems",
            businessValue: "Facility security, confidentiality protection, compliance support, professional image"
          },
          {
            name: "Security Monitoring & Analysis",
            explanation: "Human analysis of security events, alerts, and system outputs to identify real threats, investigate incidents, and coordinate responses. Provides interpretation beyond automated detection.",
            types: "Alert analysis, Event correlation, Threat hunting, Investigation activities, Report generation",
            implementation: "Monitoring procedures, analyst training, escalation criteria, investigation tools",
            businessValue: "Threat detection accuracy, false positive reduction, threat intelligence, incident prevention"
          }
        ],
        
        implementationConsiderations: [
          "Staff training and competency requirements",
          "Human resource availability and scheduling",
          "Consistency and quality control across personnel",
          "Cost of human resources versus automation",
          "Error rates and reliability concerns",
          "Scalability limitations with human-dependent processes"
        ],
        
        realWorld: "A pharmaceutical research facility relies heavily on operational controls: Security guards patrol labs and verify researcher credentials, trained staff manually review all access requests for sensitive areas, security analysts monitor network traffic for unusual research data access patterns, and facility managers personally escort all visitors through research areas. When an unauthorized person attempts building access, guards immediately investigate and contact law enforcement if needed.",
        
        integration: "Operational controls provide the human element that technical and administrative controls cannot. They implement policy decisions, operate technical systems, and make real-time judgments. They work with detective controls by providing human analysis and with corrective controls by executing response procedures.",
        
        bestPractices: [
          "Comprehensive training and ongoing education",
          "Clear procedures and decision-making authority", 
          "Regular quality assurance and performance monitoring",
          "Adequate staffing and backup coverage",
          "Integration with technical and administrative controls",
          "Continuous improvement based on lessons learned"
        ]
      },
      {
        title: "Detective Controls",
        icon: <TrendingUp className="w-6 h-6" />,
        content: "Detective controls are security measures that identify and alert on security incidents, policy violations, or suspicious activities during or after they occur. These controls provide visibility into security events and enable timely response.",
        
        definition: "Detective controls are security measures designed to discover and report unwanted events, security incidents, or policy violations that have occurred or are in progress. They serve as the organization's security monitoring and alerting system, providing the information needed to trigger corrective actions and improve preventive measures. Detective controls are essential for maintaining security awareness and enabling incident response.",
        
        coreCharacteristics: [
          "Monitoring focus - Continuously observe activities and events",
          "Alert generation - Notify appropriate personnel of significant events",
          "Evidence collection - Create records for investigation and analysis",
          "Real-time and historical - Detect current and past events",
          "Integration capability - Work with other security tools and systems",
          "Scalability - Handle large volumes of data and events"
        ],
        
        details: [
          {
            name: "Security Information and Event Management (SIEM)",
            explanation: "Centralized platforms that aggregate, correlate, and analyze security event data from multiple sources across the organization. SIEM systems provide real-time monitoring, historical analysis, and automated alerting.",
            types: "Traditional SIEM, Cloud SIEM, SOAR integration, User behavior analytics, Threat intelligence integration",
            implementation: "Central deployment, log source integration, correlation rules, alert tuning, analyst training",
            businessValue: "Centralized monitoring, threat detection, compliance reporting, incident investigation support"
          },
          {
            name: "Intrusion Detection Systems (IDS)",
            explanation: "Specialized systems that monitor network traffic, system activities, or application behavior to identify malicious or suspicious activities. IDS systems provide detailed analysis of potential security threats.",
            types: "Network IDS (NIDS), Host IDS (HIDS), Signature-based detection, Anomaly-based detection, Hybrid systems",
            implementation: "Strategic deployment, signature updates, baseline establishment, alert management, integration with response systems",
            businessValue: "Threat detection, attack analysis, network visibility, compliance support"
          },
          {
            name: "Security Cameras & Video Surveillance",
            explanation: "Visual monitoring systems that record and sometimes analyze physical activities in and around facilities. Modern systems include intelligent analytics and automated alerting capabilities.",
            types: "IP cameras, Analog cameras, PTZ cameras, Thermal cameras, Video analytics, Facial recognition",
            implementation: "Camera placement, recording systems, retention policies, monitoring procedures, privacy considerations",
            businessValue: "Physical security monitoring, incident documentation, deterrent effect, evidence collection"
          },
          {
            name: "Log Monitoring & Analysis",
            explanation: "Systematic collection, storage, and analysis of log data from systems, applications, and security devices to identify security events and operational issues.",
            types: "System logs, Application logs, Security logs, Network logs, Database logs, Cloud logs",
            implementation: "Centralized logging, log parsing, retention policies, analysis tools, automated monitoring",
            businessValue: "Activity tracking, compliance auditing, troubleshooting support, forensic investigation"
          },
          {
            name: "Vulnerability Assessment Tools",
            explanation: "Automated tools that scan systems, applications, and networks to identify security vulnerabilities, misconfigurations, and compliance issues.",
            types: "Network scanners, Web application scanners, Database scanners, Configuration scanners, Compliance scanners",
            implementation: "Scanning schedules, scope definition, credential management, report generation, remediation tracking",
            businessValue: "Proactive vulnerability identification, compliance verification, risk assessment, security posture improvement"
          },
          {
            name: "Motion Detection & Physical Sensors",
            explanation: "Electronic devices that detect physical movement, environmental changes, or unauthorized presence in protected areas. Often integrated with security systems for automated response.",
            types: "PIR sensors, Microwave sensors, Glass break detectors, Door contacts, Environmental sensors",
            implementation: "Sensor placement, alarm systems, response procedures, maintenance schedules, false alarm management",
            businessValue: "Immediate intrusion detection, automated alerting, 24/7 monitoring, evidence triggering"
          },
          {
            name: "Audit Trail Systems",
            explanation: "Automated systems that create comprehensive records of user activities, system changes, and data access to support compliance, investigation, and accountability.",
            types: "Access logs, Change logs, Transaction logs, Privilege usage logs, Data access logs",
            implementation: "Comprehensive logging, secure storage, retention policies, review procedures, analysis tools",
            businessValue: "Accountability enforcement, compliance demonstration, forensic investigation, behavior analysis"
          },
          {
            name: "Network Traffic Analysis",
            explanation: "Tools and techniques for monitoring, capturing, and analyzing network traffic to identify suspicious patterns, unauthorized communications, or security incidents.",
            types: "Packet capture, Flow analysis, Deep packet inspection, Behavioral analysis, Threat hunting",
            implementation: "Network taps, monitoring tools, analysis platforms, retention policies, analyst training",
            businessValue: "Network visibility, threat detection, incident investigation, compliance monitoring"
          }
        ],
        
        implementationConsiderations: [
          "Data volume and storage requirements",
          "Alert tuning and false positive management",
          "Integration complexity with existing systems",
          "Staff training and analysis capabilities",
          "Privacy and legal compliance requirements",
          "Performance impact on monitored systems"
        ],
        
        realWorld: "A major e-commerce company implements comprehensive detective controls: SIEM monitors all system logs and generates alerts for suspicious activities, IDS systems monitor network traffic for attack patterns, security cameras cover all data center access points, vulnerability scanners run weekly assessments, and audit logs track all administrative activities. When an employee's account is compromised, multiple detective controls identify the incident: unusual login patterns trigger SIEM alerts, abnormal data access is logged, and network traffic analysis reveals suspicious communications.",
        
        integration: "Detective controls feed critical information to corrective controls (incident response) and provide feedback to improve preventive controls. They work closely with deterrent controls by providing the actual monitoring that deterrent controls advertise, and they support administrative controls through compliance reporting and audit evidence.",
        
        bestPractices: [
          "Comprehensive coverage across all critical assets",
          "Effective alert tuning to minimize false positives",
          "Integration with incident response procedures",
          "Regular testing and validation of detection capabilities",
          "Adequate staffing for monitoring and analysis",
          "Continuous improvement based on threat intelligence"
        ]
      },
      {
        title: "Physical Controls",
        icon: <Lock className="w-6 h-6" />,
        content: "Physical controls are tangible security measures that protect physical assets, infrastructure, and personnel from unauthorized access, theft, damage, or environmental threats. These controls form the foundation of comprehensive security by protecting the physical infrastructure that supports all other security measures.",
        
        definition: "Physical controls are security measures that use physical barriers, devices, and environmental protections to safeguard tangible assets, infrastructure, and people. They provide the first line of defense against physical threats and create secure environments where technical and administrative controls can operate effectively. Physical controls are essential because virtually all cyber attacks require some physical component or infrastructure to succeed.",
        
        coreCharacteristics: [
          "Tangible barriers - Physical obstacles to unauthorized access",
          "Environmental protection - Safeguard against natural and human threats",
          "Infrastructure security - Protect critical systems and equipment",
          "Layered defense - Multiple physical barriers and checkpoints",
          "Deterrent effect - Visible security measures discourage attempts",
          "Foundation role - Enable other security controls to function"
        ],
        
        details: [
          {
            name: "Access Control Systems & Authentication",
            explanation: "Electronic and mechanical systems that control physical access to facilities, rooms, and secured areas based on identity verification and authorization levels.",
            types: "Card readers, Biometric scanners, PIN pads, Smart locks, Turnstiles, Mantraps, Electronic locks",
            implementation: "Access control system deployment, credential management, authorization matrices, audit logging",
            businessValue: "Unauthorized access prevention, access tracking, compliance support, security automation"
          },
          {
            name: "Physical Barriers & Perimeter Security",
            explanation: "Structural elements designed to prevent, delay, or channel unauthorized physical access to facilities and secured areas. Create multiple layers of protection around critical assets.",
            types: "Fencing, Walls, Gates, Bollards, Vehicle barriers, Reinforced doors, Security glass, Turnstiles",
            implementation: "Site surveys, barrier design, installation oversight, maintenance programs, security assessments",
            businessValue: "Intrusion prevention, access control, asset protection, liability reduction"
          },
          {
            name: "Security Lighting Systems",
            explanation: "Illumination systems strategically placed to eliminate hiding spots, enable surveillance, and support security operations during low-light conditions.",
            types: "Perimeter lighting, Area lighting, Emergency lighting, Motion-activated lighting, Infrared lighting",
            implementation: "Lighting surveys, fixture selection, control systems, maintenance schedules, energy management",
            businessValue: "Visibility enhancement, deterrent effect, surveillance support, safety improvement"
          },
          {
            name: "Surveillance & Monitoring Equipment",
            explanation: "Visual monitoring systems that provide real-time observation and recording capabilities for security personnel to monitor facility activities and investigate incidents.",
            types: "CCTV cameras, IP cameras, PTZ cameras, Thermal cameras, Video analytics, Recording systems",
            implementation: "Camera placement studies, system design, recording infrastructure, monitoring procedures",
            businessValue: "Continuous monitoring, incident documentation, deterrent effect, evidence collection"
          },
          {
            name: "Environmental Controls & Protection",
            explanation: "Systems that maintain optimal environmental conditions and protect against environmental threats that could damage equipment or disrupt operations.",
            types: "HVAC systems, Fire suppression, Water detection, Temperature monitoring, Humidity control, Air filtration",
            implementation: "Environmental design, monitoring systems, alert mechanisms, maintenance programs, emergency procedures",
            businessValue: "Equipment protection, operational continuity, compliance support, asset preservation"
          },
          {
            name: "Cable Management & Infrastructure Protection",
            explanation: "Physical protection of network cables, power systems, and communication infrastructure to prevent unauthorized access, tampering, or accidental damage.",
            types: "Cable conduits, Locked cabinets, Cable locks, Secured pathways, Equipment cages, Patch panel security",
            implementation: "Infrastructure surveys, protection design, installation standards, access procedures, maintenance protocols",
            businessValue: "Network integrity, tampering prevention, service availability, maintenance safety"
          },
          {
            name: "Secure Media Handling & Disposal",
            explanation: "Physical processes and facilities for secure storage, transportation, and destruction of sensitive media and documents to prevent information disclosure.",
            types: "Locked storage, Shredders, Degaussers, Secure transportation, Destruction services, Clean desk policies",
            implementation: "Media classification, handling procedures, storage facilities, disposal contracts, audit tracking",
            businessValue: "Information protection, compliance support, liability reduction, intellectual property security"
          },
          {
            name: "Emergency & Safety Systems",
            explanation: "Physical safety systems designed to protect personnel and facilities during emergencies while maintaining security during crisis situations.",
            types: "Emergency exits, Fire alarms, Mass notification, Emergency lighting, Assembly areas, Backup power",
            implementation: "Safety planning, system installation, testing procedures, emergency protocols, staff training",
            businessValue: "Personnel safety, regulatory compliance, business continuity, liability protection"
          }
        ],
        
        implementationConsiderations: [
          "Initial capital investment and ongoing maintenance costs",
          "Integration with electronic security systems",
          "Building codes and regulatory compliance requirements",
          "User convenience and operational efficiency impacts",
          "Scalability and future expansion needs",
          "Environmental and aesthetic considerations"
        ],
        
        realWorld: "A financial data center implements comprehensive physical controls: The facility is surrounded by 12-foot fencing with motion sensors, access requires card authentication plus biometric verification, security cameras monitor all areas with 90-day retention, environmental systems maintain precise temperature and humidity with water leak detection, network cables run through locked conduits, and a clean agent fire suppression system protects equipment. When a contractor attempts unauthorized access to a secured area, multiple physical controls activate: the access control system denies entry, cameras record the attempt, and security personnel are automatically notified.",
        
        integration: "Physical controls provide the secure foundation that enables technical controls (servers, network equipment) and administrative controls (secure meetings, document handling) to function effectively. They protect the infrastructure that hosts technical controls and create secure environments where administrative processes can occur.",
        
        bestPractices: [
          "Defense in depth with multiple physical layers",
          "Integration between physical and electronic systems",
          "Regular physical security assessments and penetration testing",
          "Maintenance programs to ensure continued effectiveness",
          "Emergency planning that maintains security during crises",
          "User training on physical security procedures"
        ]
      },
      {
        title: "Corrective Controls",
        icon: <RotateCcw className="w-6 h-6" />,
        content: "Corrective controls are security measures designed to restore systems, operations, and security posture after a security incident, system failure, or policy violation has occurred. These controls minimize damage and restore normal operations as quickly as possible.",
        
        definition: "Corrective controls are reactive security measures that respond to security incidents, system failures, or detected vulnerabilities to restore normal operations and security posture. They focus on damage limitation, system recovery, and implementing lessons learned to prevent recurrence. Corrective controls are essential for business continuity and organizational resilience.",
        
        coreCharacteristics: [
          "Reactive approach - Respond to incidents after they occur",
          "Recovery focus - Restore normal operations and security posture",
          "Damage limitation - Minimize impact and prevent escalation",
          "Lessons learned - Improve future prevention and response",
          "Time-critical - Speed of response affects overall impact",
          "Coordination required - Often involve multiple teams and stakeholders"
        ],
        
        details: [
          {
            name: "Incident Response Procedures & Teams",
            explanation: "Structured processes and trained personnel for detecting, analyzing, containing, eradicating, and recovering from security incidents. Provides organized approach to incident management.",
            types: "Incident classification, Response team activation, Communication procedures, Evidence handling, Recovery coordination",
            implementation: "Response plan development, team training, communication systems, escalation procedures, regular exercises",
            businessValue: "Incident impact minimization, recovery time reduction, stakeholder communication, regulatory compliance"
          },
          {
            name: "System Restoration & Recovery Operations",
            explanation: "Processes and technologies for restoring systems, applications, and data from backups or alternative sources after failures, attacks, or corruption.",
            types: "Backup restoration, System rebuilding, Data recovery, Configuration restoration, Service restoration",
            implementation: "Recovery procedures, backup systems, recovery testing, documentation, staff training",
            businessValue: "Business continuity, data protection, operational resilience, customer confidence"
          },
          {
            name: "Patch Management & Vulnerability Remediation",
            explanation: "Systematic processes for identifying, testing, and deploying security updates and patches to address discovered vulnerabilities and maintain system security.",
            types: "Emergency patching, Regular patch cycles, Vulnerability assessment, Testing procedures, Rollback planning",
            implementation: "Patch management tools, testing environments, change control, deployment procedures, monitoring",
            businessValue: "Vulnerability elimination, attack surface reduction, compliance maintenance, risk mitigation"
          },
          {
            name: "Account Lockout & Access Revocation",
            explanation: "Automated and manual processes for immediately disabling compromised accounts, revoking access privileges, and preventing further unauthorized activities.",
            types: "Automatic lockouts, Manual account disabling, Privilege revocation, Session termination, Credential reset",
            implementation: "Account management systems, automated controls, response procedures, approval workflows",
            businessValue: "Attack prevention, damage limitation, unauthorized access prevention, compliance support"
          },
          {
            name: "Malware Removal & System Cleaning",
            explanation: "Processes and tools for detecting, isolating, and removing malicious software from infected systems while preserving legitimate data and functionality.",
            types: "Malware scanning, System isolation, Cleaning procedures, Registry repair, File restoration",
            implementation: "Anti-malware tools, isolation procedures, cleaning protocols, verification testing, system restoration",
            businessValue: "System restoration, data preservation, operational continuity, security posture recovery"
          },
          {
            name: "Business Continuity & Disaster Recovery",
            explanation: "Comprehensive plans and procedures for maintaining or quickly resuming critical business operations during and after significant disruptions or disasters.",
            types: "Continuity planning, Alternative sites, Recovery procedures, Communication plans, Vendor coordination",
            implementation: "Business impact analysis, recovery strategies, alternate facilities, communication systems, regular testing",
            businessValue: "Operational resilience, revenue protection, customer confidence, regulatory compliance"
          },
          {
            name: "Forensic Analysis & Investigation",
            explanation: "Systematic examination of digital evidence to understand how security incidents occurred, what damage was done, and how to prevent similar incidents.",
            types: "Digital forensics, Network analysis, Timeline reconstruction, Evidence preservation, Root cause analysis",
            implementation: "Forensic tools, trained investigators, evidence handling procedures, legal coordination, reporting",
            businessValue: "Incident understanding, legal evidence, prevention improvement, threat intelligence"
          },
          {
            name: "Communication & Stakeholder Management",
            explanation: "Structured communication processes for informing stakeholders about incidents, recovery status, and corrective actions taken during and after security events.",
            types: "Incident notifications, Status updates, Media relations, Customer communication, Regulatory reporting",
            implementation: "Communication plans, notification systems, spokesperson training, template messages, approval processes",
            businessValue: "Stakeholder confidence, reputation protection, regulatory compliance, transparency"
          }
        ],
        
        implementationConsiderations: [
          "Speed of response versus thoroughness trade-offs",
          "Resource availability during crisis situations",
          "Coordination complexity across multiple teams",
          "Legal and regulatory notification requirements",
          "Cost of recovery versus impact of downtime",
          "Documentation and evidence preservation needs"
        ],
        
        realWorld: "When a ransomware attack hits a manufacturing company, corrective controls activate immediately: The incident response team isolates infected systems, IT restores operations from clean backups, security patches the vulnerability that enabled the attack, compromised accounts are disabled, malware is removed from recovered systems, and the business continuity plan activates alternative production methods. Communications teams notify customers and regulators while forensic analysts determine the attack vector to prevent recurrence.",
        
        integration: "Corrective controls work closely with detective controls (which identify incidents requiring correction) and feed information back to preventive controls (which are updated based on lessons learned). They implement the response actions that deterrent controls threaten and rely on administrative controls for governance and authority.",
        
        bestPractices: [
          "Pre-planned response procedures and trained teams",
          "Regular testing and updating of corrective procedures",
          "Clear authority and decision-making structures",
          "Coordination with legal, regulatory, and PR teams",
          "Documentation and evidence preservation throughout response",
          "Post-incident review and improvement processes"
        ]
      },
      {
        title: "Compensating Controls",
        icon: <Brain className="w-6 h-6" />,
        content: "Compensating controls are alternative security measures implemented when primary controls cannot be used, are insufficient, or have failed. These controls provide equivalent or enhanced security through different mechanisms to maintain overall security posture.",
        
        definition: "Compensating controls are alternative security measures that provide equivalent protection when primary controls cannot be implemented due to technical limitations, cost constraints, or operational requirements. They may also provide additional security layers when primary controls are deemed insufficient for the risk level. Compensating controls are essential for maintaining security in complex, real-world environments where ideal solutions aren't always feasible.",
        
        coreCharacteristics: [
          "Alternative approach - Different method achieving same security objective",
          "Equivalent protection - Provides similar or enhanced security level",
          "Flexibility - Adapts to constraints and limitations",
          "Risk-based - Addresses specific risk scenarios",
          "Temporary or permanent - May be interim or long-term solutions",
          "Justification required - Must demonstrate effectiveness"
        ],
        
        details: [
          {
            name: "Alternative Authentication Methods",
            explanation: "Backup or substitute authentication mechanisms used when primary authentication systems are unavailable, incompatible, or insufficient for the security requirements.",
            types: "Backup authentication servers, Alternative MFA methods, Manual verification procedures, Out-of-band authentication, Emergency access codes",
            implementation: "Backup systems deployment, procedure documentation, staff training, testing protocols, approval workflows",
            businessValue: "Continuous access assurance, business continuity, emergency response capability, user productivity"
          },
          {
            name: "Manual Processes & Human Verification",
            explanation: "Human-based procedures that replace or supplement automated controls when technology solutions are unavailable, inappropriate, or insufficient.",
            types: "Manual approval processes, Human verification checks, Paper-based procedures, Phone verification, In-person validation",
            implementation: "Procedure development, staff training, verification protocols, documentation requirements, quality controls",
            businessValue: "Operational continuity, flexibility, judgment application, exception handling"
          },
          {
            name: "Enhanced Monitoring & Surveillance",
            explanation: "Increased monitoring, logging, and oversight implemented to compensate for weaknesses in preventive controls or to provide additional security assurance.",
            types: "Continuous monitoring, Real-time alerting, Enhanced logging, Behavioral analysis, Increased audit frequency",
            implementation: "Monitoring tool deployment, alert configuration, analysis procedures, reporting mechanisms, response protocols",
            businessValue: "Increased visibility, faster threat detection, compliance demonstration, risk mitigation"
          },
          {
            name: "Segregation of Duties & Dual Control",
            explanation: "Splitting critical functions across multiple people to prevent single points of failure and reduce the risk of fraud or error when technical controls are insufficient.",
            types: "Dual authorization, Maker-checker processes, Role separation, Cross-training, Supervisory approval",
            implementation: "Process redesign, role definition, approval workflows, training programs, oversight mechanisms",
            businessValue: "Fraud prevention, error reduction, accountability enhancement, risk distribution"
          },
          {
            name: "Network Segmentation & Isolation",
            explanation: "Additional network isolation and access restrictions implemented when systems cannot be adequately secured through standard means.",
            types: "VLANs, Air-gapped networks, DMZ placement, Microsegmentation, Jump boxes, Restricted routing",
            implementation: "Network redesign, firewall configuration, access control implementation, monitoring deployment",
            businessValue: "Attack surface reduction, breach containment, compliance support, risk isolation"
          },
          {
            name: "Third-Party Security Services",
            explanation: "External security services and expertise employed when internal capabilities are insufficient or when specialized security requirements cannot be met internally.",
            types: "Managed security services, Cloud security providers, Penetration testing services, Security consulting, Incident response services",
            implementation: "Vendor selection, contract negotiation, service integration, performance monitoring, relationship management",
            businessValue: "Specialized expertise, 24/7 coverage, cost efficiency, rapid deployment"
          },
          {
            name: "Temporary Security Measures",
            explanation: "Short-term security controls implemented during transitions, emergencies, or while permanent solutions are being developed and deployed.",
            types: "Emergency procedures, Interim access controls, Temporary monitoring, Crisis protocols, Stopgap measures",
            implementation: "Emergency planning, rapid deployment procedures, temporary infrastructure, escalated approval processes",
            businessValue: "Business continuity, crisis management, transition support, emergency response"
          },
          {
            name: "Enhanced Documentation & Audit Trails",
            explanation: "Increased documentation, logging, and audit trail requirements implemented to compensate for reduced technical controls or increased risk exposure.",
            types: "Detailed logging, Enhanced documentation, Audit trails, Approval records, Activity monitoring",
            implementation: "Documentation standards, logging configuration, audit procedures, retention policies, review processes",
            businessValue: "Accountability, compliance demonstration, forensic capability, deterrent effect"
          }
        ],
        
        implementationConsiderations: [
          "Effectiveness demonstration compared to primary controls",
          "Ongoing operational costs versus primary control costs",
          "User acceptance and training requirements",
          "Compliance acceptability and auditor approval",
          "Integration complexity with existing systems",
          "Long-term sustainability and maintenance"
        ],
        
        realWorld: "A manufacturing plant with legacy industrial control systems that cannot support modern security controls implements compensating controls: Network segmentation isolates the control systems, enhanced monitoring tracks all access and changes, manual approval processes control system modifications, specialized third-party services provide security monitoring, and detailed audit logs document all activities. When a security audit identifies encryption gaps in the legacy systems, compensating controls including network isolation and enhanced monitoring satisfy regulatory requirements.",
        
        integration: "Compensating controls fill gaps in the overall security architecture, working alongside primary controls to maintain comprehensive protection. They often provide bridges between different types of controls and enable security in environments where standard approaches cannot be fully implemented.",
        
        bestPractices: [
          "Thorough risk assessment to identify compensation needs",
          "Clear documentation of why primary controls cannot be used",
          "Regular effectiveness testing and validation",
          "Stakeholder and auditor acceptance before implementation",
          "Monitoring for opportunities to implement primary controls",
          "Cost-benefit analysis for long-term sustainability"
        ]
      },
      {
        title: "Directive Controls",
        icon: <FileText className="w-6 h-6" />,
        content: "Controls that guide and direct human behavior through policies, standards, and procedures.",
        details: [
          "Security policies - High-level security directives",
          "Procedures and standards - Detailed implementation guidance",
          "Training and awareness programs - Security education",
          "Acceptable use policies - Technology usage guidelines",
          "Data classification policies - Information handling rules",
          "Code of conduct - Behavioral expectations",
          "Regulatory compliance requirements - Legal obligations"
        ],
        realWorld: "A company's directive controls include a comprehensive security policy requiring strong passwords, an acceptable use policy prohibiting personal software installation, and mandatory quarterly security training for all employees.",
        integration: "Directive controls provide the framework and guidance that all other control types operate within, ensuring coordinated and policy-compliant security implementation across the organization."
      }
    ]
  };

  // Quiz Questions for Security Controls (50 questions)
  const securityControlsQuestions = [
    {
      question: "Which type of security control is a firewall classified as?",
      options: ["Physical", "Technical", "Administrative", "Operational"],
      correct: 1,
      explanation: "A firewall is a technical control because it uses technology to automatically filter network traffic based on predetermined rules."
    },
    {
      question: "What is the primary purpose of preventive controls?",
      options: ["Detect incidents after they occur", "Stop incidents before they happen", "Restore systems after incidents", "Guide human behavior"],
      correct: 1,
      explanation: "Preventive controls are designed to stop security incidents before they occur, such as access controls and security awareness training."
    },
    {
      question: "Which control type would a security awareness training program be classified as?",
      options: ["Technical and Administrative", "Physical and Operational", "Administrative and Operational", "Deterrent and Corrective"],
      correct: 2,
      explanation: "Security awareness training is both administrative (policy-driven) and operational (implemented by people in daily operations)."
    },
    {
      question: "A SIEM system is primarily what type of control?",
      options: ["Preventive", "Detective", "Corrective", "Compensating"],
      correct: 1,
      explanation: "A SIEM system is a detective control because it identifies and alerts on security incidents by analyzing log data from multiple sources."
    },
    {
      question: "When primary authentication fails, implementing an alternative authentication method is an example of:",
      options: ["Corrective control", "Compensating control", "Directive control", "Deterrent control"],
      correct: 1,
      explanation: "Compensating controls are alternative measures implemented when primary controls cannot be used or are insufficient."
    },
    // Add 45 more questions...
    {
      question: "Which of the following is NOT a characteristic of physical controls?",
      options: ["Tangible security measures", "Protect physical assets", "Software-based implementation", "Environmental protections"],
      correct: 2,
      explanation: "Physical controls are tangible, hardware-based security measures, not software-based implementations."
    },
    {
      question: "Incident response procedures are primarily classified as which type of control?",
      options: ["Preventive", "Detective", "Corrective", "Deterrent"],
      correct: 2,
      explanation: "Incident response procedures are corrective controls designed to restore normal operations after a security incident has occurred."
    },
    {
      question: "A honeypot system serves primarily as what type of control?",
      options: ["Preventive", "Detective and Deterrent", "Corrective", "Administrative"],
      correct: 1,
      explanation: "Honeypots are both detective (identify attackers) and deterrent (discourage attacks by making the environment seem more monitored)."
    },
    {
      question: "Which control type provides the governance framework for all other controls?",
      options: ["Technical", "Physical", "Administrative", "Operational"],
      correct: 2,
      explanation: "Administrative controls provide the governance framework through policies, procedures, and guidelines that all other controls operate within."
    },
    {
      question: "Cable locks in a server room are an example of:",
      options: ["Technical control", "Physical control", "Administrative control", "Logical control"],
      correct: 1,
      explanation: "Cable locks are physical controls that protect network infrastructure from unauthorized physical access or theft."
    }
  ];

  // Similar question pools for other modules...
  const fundamentalsQuestions = [
    {
      question: "Which component of the CIA triad ensures that data is not modified by unauthorized parties?",
      options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
      correct: 1,
      explanation: "Integrity ensures that data remains accurate and unmodified by unauthorized parties throughout its lifecycle."
    },
    // Add 49 more questions...
  ];

  const getRandomQuestions = (questionPool, count) => {
    const shuffled = [...questionPool].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const startQuiz = (module, questionCount = 30) => {
    let questionPool = [];
    switch (module) {
      case 'securityControls':
        questionPool = securityControlsQuestions;
        break;
      case 'fundamentals':
        questionPool = fundamentalsQuestions;
        break;
      // Add other modules...
    }
    
    const quiz = getRandomQuestions(questionPool, questionCount);
    setCurrentQuiz(quiz);
    setQuizAnswers({});
    setQuizResults(null);
    setShowQuiz(true);
  };

  const submitQuiz = () => {
    let correct = 0;
    const results = currentQuiz.map((q, index) => {
      const isCorrect = quizAnswers[index] === q.correct;
      if (isCorrect) correct++;
      return {
        question: q.question,
        correct: isCorrect,
        selectedAnswer: quizAnswers[index],
        correctAnswer: q.correct,
        explanation: q.explanation
      };
    });

    const score = Math.round((correct / currentQuiz.length) * 100);
    setQuizResults({ score, correct, total: currentQuiz.length, details: results });
    
    // Update progress
    const module = currentModule;
    setProgress(prev => ({
      ...prev,
      [module]: {
        completed: score >= 70,
        score: Math.max(prev[module].score, score),
        attempts: prev[module].attempts + 1
      }
    }));
  };

  const Dashboard = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
        <h1 className="text-3xl font-bold mb-2">CompTIA Security+ SY0-701</h1>
        <p className="text-lg">Interactive Learning Platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { key: 'securityControls', title: 'Security Controls', icon: <Shield className="w-8 h-8" /> },
          { key: 'fundamentals', title: 'Fundamental Concepts', icon: <Key className="w-8 h-8" /> },
          { key: 'changeManagement', title: 'Change Management', icon: <FileText className="w-8 h-8" /> },
          { key: 'cryptographic', title: 'Cryptographic Solutions', icon: <Database className="w-8 h-8" /> }
        ].map(module => (
          <div key={module.key} className="bg-white border rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
               onClick={() => setCurrentModule(module.key)}>
            <div className="flex items-center justify-between mb-3">
              <div className="text-blue-600">{module.icon}</div>
              {progress[module.key].completed && <CheckCircle className="w-6 h-6 text-green-500" />}
            </div>
            <h3 className="font-semibold mb-2">{module.title}</h3>
            <div className="text-sm text-gray-600">
              Score: {progress[module.key].score}%
              {progress[module.key].attempts > 0 && (
                <span className="block">Attempts: {progress[module.key].attempts}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Overall Progress</h2>
        <div className="space-y-2">
          {Object.entries(progress).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              <span className={`px-2 py-1 rounded text-sm ${value.completed ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                {value.completed ? 'Completed' : 'In Progress'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SecurityControlsModule = () => (
    <div className="space-y-6">
      <div className="bg-white border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">{securityControlsContent.title}</h1>
          <button 
            onClick={() => startQuiz('securityControls')}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
          >
            <Trophy className="w-4 h-4" />
            Take Quiz (30 Questions)
          </button>
        </div>
        <p className="text-gray-600 mb-6">{securityControlsContent.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {securityControlsContent.sections.map((section, index) => (
            <div key={index} 
                 className={`border rounded-lg p-4 cursor-pointer transition-all ${currentSection === index ? 'border-blue-500 bg-blue-50' : 'hover:shadow-md'}`}
                 onClick={() => setCurrentSection(index)}>
              <div className="flex items-center gap-3 mb-2">
                <div className="text-blue-600">{section.icon}</div>
                <h3 className="font-semibold">{section.title}</h3>
              </div>
              <p className="text-sm text-gray-600">{section.content}</p>
            </div>
          ))}
        </div>

        {securityControlsContent.sections[currentSection] && (
          <div className="bg-white border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-blue-600">{securityControlsContent.sections[currentSection].icon}</div>
              <h2 className="text-xl font-semibold">{securityControlsContent.sections[currentSection].title}</h2>
            </div>
            
            <p className="text-gray-700 mb-6">{securityControlsContent.sections[currentSection].content}</p>

            {/* Definition Section */}
            <div className="mb-6 bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Definition & Core Understanding
              </h3>
              <p className="text-sm text-gray-700">{securityControlsContent.sections[currentSection].definition}</p>
            </div>

            {/* Core Characteristics */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                Core Characteristics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {securityControlsContent.sections[currentSection].coreCharacteristics?.map((characteristic, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-sm">{characteristic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Implementation Types */}
            <div className="mb-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                Detailed Implementation Types
              </h3>
              <div className="space-y-4">
                {securityControlsContent.sections[currentSection].details?.map((detail, idx) => (
                  <div key={idx} className="border rounded-lg p-4 hover:bg-gray-50">
                    <h4 className="font-medium text-blue-700 mb-2">{detail.name}</h4>
                    <p className="text-sm text-gray-700 mb-3">{detail.explanation}</p>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="font-medium text-gray-600">Types:</span>
                        <p className="text-gray-600 mt-1">{detail.types}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Implementation:</span>
                        <p className="text-gray-600 mt-1">{detail.implementation}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Business Value:</span>
                        <p className="text-gray-600 mt-1">{detail.businessValue}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Real-World Example */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Real-World Implementation Example
                </h4>
                <p className="text-sm text-gray-700">{securityControlsContent.sections[currentSection].realWorld}</p>
              </div>

              {/* Integration with Other Controls */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Integration with Other Controls
                </h4>
                <p className="text-sm text-gray-700">{securityControlsContent.sections[currentSection].integration}</p>
              </div>
            </div>

            {/* Implementation Considerations */}
            <div className="mb-6 bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                Implementation Considerations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {securityControlsContent.sections[currentSection].implementationConsiderations?.map((consideration, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <ArrowRight className="w-4 h-4 text-yellow-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{consideration}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Practices */}
            <div className="mb-6 bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-purple-600" />
                Best Practices
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {securityControlsContent.sections[currentSection].bestPractices?.map((practice, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{practice}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-between">
              <button 
                onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                disabled={currentSection === 0}
                className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>
              
              <button 
                onClick={() => setShowQA(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
              >
                <HelpCircle className="w-4 h-4" />
                Ask Question
              </button>

              <button 
                onClick={() => setCurrentSection(Math.min(securityControlsContent.sections.length - 1, currentSection + 1))}
                disabled={currentSection === securityControlsContent.sections.length - 1}
                className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const QuizComponent = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Security Controls Quiz</h2>
            <button onClick={() => setShowQuiz(false)} className="text-gray-500 hover:text-gray-700">
              ×
            </button>
          </div>

          {!quizResults ? (
            <div className="space-y-6">
              {currentQuiz.map((question, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-3">{index + 1}. {question.question}</h3>
                  <div className="space-y-2">
                    {question.options.map((option, optIndex) => (
                      <label key={optIndex} className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          name={`question-${index}`}
                          value={optIndex}
                          onChange={(e) => setQuizAnswers({...quizAnswers, [index]: parseInt(e.target.value)})}
                          className="radio"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              
              <button 
                onClick={submitQuiz}
                disabled={Object.keys(quizAnswers).length < currentQuiz.length}
                className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                Submit Quiz
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className={`text-6xl font-bold mb-4 ${quizResults.score >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                  {quizResults.score}%
                </div>
                <p className="text-lg">
                  {quizResults.correct} out of {quizResults.total} correct
                </p>
                <p className={`text-lg font-semibold ${quizResults.score >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                  {quizResults.score >= 70 ? 'Passed!' : 'Need more study'}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Review</h3>
                {quizResults.details.map((result, index) => (
                  <div key={index} className={`border rounded-lg p-4 ${result.correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                    <div className="flex items-start gap-2 mb-2">
                      {result.correct ? 
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" /> : 
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                      }
                      <div className="flex-1">
                        <p className="font-medium">{result.question}</p>
                        {!result.correct && (
                          <p className="text-sm text-gray-600 mt-2">{result.explanation}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => startQuiz('securityControls')}
                  className="flex-1 bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
                >
                  Retake Quiz
                </button>
                <button 
                  onClick={() => setShowQuiz(false)}
                  className="flex-1 bg-gray-600 text-white py-3 rounded hover:bg-gray-700"
                >
                  Back to Module
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const QAComponent = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Ask a Question</h2>
            <button onClick={() => setShowQA(false)} className="text-gray-500 hover:text-gray-700">
              ×
            </button>
          </div>
          
          <div className="space-y-4">
            <textarea 
              className="w-full p-3 border rounded-lg h-32" 
              placeholder="What would you like to clarify about this security control concept?"
            />
            <button className="w-full bg-purple-600 text-white py-3 rounded hover:bg-purple-700">
              Get Explanation
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Shield className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold">Security+ Learning Platform</span>
          </div>
          <button 
            onClick={() => setCurrentModule('dashboard')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <BookOpen className="w-4 h-4" />
            Dashboard
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-6">
        {currentModule === 'dashboard' && <Dashboard />}
        {currentModule === 'securityControls' && <SecurityControlsModule />}
        {/* Add other modules here */}
      </div>

      {/* Overlays */}
      {showQuiz && <QuizComponent />}
      {showQA && <QAComponent />}
    </div>
  );
};

export default SecurityPlusLearning;