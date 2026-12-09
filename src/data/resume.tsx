import { Icons } from "@/components/icons";
import { House, FileText, BookOpen } from "lucide-react";
import { Java } from "@/components/ui/svgs/java";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Csharp } from "@/components/ui/svgs/csharp";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Ja'Quan Taylor",
  initials: "JT",
  // TODO: change to your real domain once you have one (also in src/data/config.ts)
  url: "https://jaquantaylor.dev",
  location: "Atlanta, GA",
  locationLink: "https://www.google.com/maps/place/atlanta+ga",
  description:
    "Software engineer building network automation and large-scale backend systems. Currently at Google.",
  summary:
    "I'm a software engineer with 10+ years building large-scale backend and infrastructure systems. [At Google](/#work), I automate network design, capacity planning and IP address management in C++ for the global backbone and edge networks.\n\nBefore that, I was a technical lead who architected a disaster recovery platform that cut downtime from **8+ hours to under 30 minutes**, led migrations that tripled pipeline throughput with **zero downtime**, and applied machine learning (PyTorch, scikit-learn) to production anomaly detection. I studied computer science at [Georgia Tech](/#education), where I also taught CS outreach programs for high school students and co-authored a [SIGCSE '14 paper](/#hackathons) on the results.",
  // Profile photo in public/. Set to "" to show your initials instead.
  avatarUrl: "/avatar.jpg",
  ogImage: "/og_image.png",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: { order: 2, enabled: true, heading: "Work Experience", presentLabel: "Present" },
    education: { order: 3, enabled: true, heading: "Education & Teaching" },
    skills: { order: 4, enabled: true, heading: "Skills" },
    projects: {
      order: 5, enabled: false,
      label: "My Projects",
      heading: "Check out my latest work",
      text: "",
    },
    // Reuses the template's timeline section for publications
    hackathons: {
      order: 5, enabled: true,
      label: "Publications",
      heading: "Research",
      text: "Peer-reviewed work from my computer science outreach at Georgia Tech.",
    },
    photos: {
      order: 6, enabled: false,
      heading: "",
    },
    contact: {
      order: 8, enabled: true,
      label: "Contact",
      heading: "Get in Touch",
      text: "Open to conversations about network infrastructure, backend systems and engineering roles. Email me at jaquanxtaylor@gmail.com or connect on LinkedIn.",
    },
  },
  photos: [] as { src: string; alt: string }[],
  skills: [
    { name: "C++" },
    { name: "Java", icon: Java },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    { name: "SQL" },
    { name: "TypeScript", icon: Typescript },
    { name: "C#", icon: Csharp },
    { name: "Protocol Buffers" },
    { name: "Spring Boot" },
    { name: "AWS" },
    { name: "GCP" },
    { name: "Docker", icon: Docker },
    { name: "Kafka" },
    { name: "Elasticsearch" },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MongoDB" },
    { name: "PyTorch" },
    { name: "scikit-learn" },
    { name: "Network Automation" },
    { name: "IPAM (IPv4/IPv6)" },
    { name: "Capacity Planning" },
    { name: "Distributed Systems" },
  ],
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/JaQuan_Taylor_Resume.pdf", icon: FileText, label: "Resume (PDF)" },
  ],
  contact: {
    email: "jaquanxtaylor@gmail.com",
    tel: "+1 678 788 3314",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/jaquanxtaylor",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/jaquantaylor/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:jaquanxtaylor@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  // Descriptions support Markdown: start lines with "- " for bullets.
  work: [
    {
      company: "Google",
      href: "https://www.google.com",
      badges: [],
      location: "Atlanta, GA",
      title: "Software Engineer – Network Infrastructure & Automation",
      logoUrl: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
      start: "Aug 2025",
      end: undefined,
      description:
        "- Designed end-to-end IPv4/IPv6 prefix allocation and out-of-band management workflows for core network turnups and interconnects, including RFC 6164 /127 trunk addressing and multi-POP pool routing.\n- Migrated hardware forecasting and inventory pipelines from Python notebooks to modular, type-safe C++, with reusable RPC clients, a template-based SQL executor using Protobuf reflection, and 100% unit test coverage.\n- Architected a unified C++ validation framework that migrated 21 legacy validations with zero regressions on golden test suites.\n- Halved missing hardware tracking IDs (14,266 to 7,017) by automating material demand derivation and traceability across hardware migrations.\n- Re-architected port and optical-strand modeling for high-bandwidth breakout interfaces, eliminating index collisions, optic miscounts and link-packing defects.\n- Led resolution of P0 capacity and delivery blockers, including decommissioning 576 cancelled backbone links and an 86-port same-chassis swap that kept 240 live fiber bundles in service.",
    },
    {
      company: "J-Mack Technologies",
      href: "",
      badges: [],
      location: "Atlanta, GA",
      title: "Technical Lead & Senior Software Engineer",
      logoUrl: "/logos/jmack.png",
      start: "Oct 2024",
      end: "Aug 2025",
      description:
        "- Led migration of legacy Java authentication flows to multi-factor authentication with Spring Security, meeting federal compliance standards.\n- Built and maintained RESTful services in Java, Spring Boot, Hibernate and JPA for a high-traffic, government-facing web application.\n- Cut average incident resolution time by 30% by leading root-cause analysis of critical backend issues across distributed systems.",
    },
    {
      company: "NICE",
      href: "https://www.nice.com",
      badges: [],
      location: "Atlanta, GA",
      title: "Senior Software Engineer",
      logoUrl: "https://www.google.com/s2/favicons?domain=nice.com&sz=128",
      start: "Oct 2020",
      end: "Oct 2024",
      description:
        "- Architected a disaster recovery solution on Spring Boot, AWS (EC2, S3, CloudWatch) and Elasticsearch, cutting downtime from 8+ hours to under 30 minutes.\n- Raised uptime 30% by integrating distributed Java services with AWS and adding CloudWatch observability to legacy infrastructure.\n- Sped up real-time call-tracking and transcription analytics by optimizing Spring Boot services and Elasticsearch queries.",
    },
    {
      company: "T-Mobile",
      href: "https://www.t-mobile.com",
      badges: ["Contract"],
      location: "Austin, TX",
      title: "AI/ML Ops Engineer & Senior Software Engineer",
      logoUrl: "https://www.google.com/s2/favicons?domain=t-mobile.com&sz=128",
      start: "Jul 2019",
      end: "Dec 2020",
      description:
        "- Built a Java middleware application and end-to-end ETL workflows that moved customer data from Oracle to PostgreSQL with zero downtime.\n- Created a serverless anomaly detection system (AWS Lambda, CloudWatch, PyTorch, scikit-learn) that flagged data drift, latency spikes and resource anomalies during the migration.\n- Wrote Python validation and integrity checks that produced audit-ready reports for compliance teams.",
    },
    {
      company: "LexisNexis",
      href: "https://www.lexisnexis.com",
      badges: ["Contract"],
      location: "Atlanta, GA",
      title: "Data Engineer – Python & ETL",
      logoUrl: "https://www.google.com/s2/favicons?domain=lexisnexis.com&sz=128",
      start: "Jul 2018",
      end: "Dec 2018",
      description:
        "- Built Python, Pandas and SQL ETL pipelines loading millions of legal and customer records into Oracle and MongoDB, speeding analytics delivery 40%.",
    },
    {
      company: "Verdeeco",
      href: "",
      badges: [],
      location: "Atlanta, GA",
      title: "Backend Software Engineer – Java & ML",
      logoUrl: "/logos/verdeeco.png",
      start: "May 2014",
      end: "Jan 2018",
      description:
        "- Designed and built end-to-end backend systems in Java and Spring for smart-grid data processing at utility companies.\n- Increased throughput 30% by optimizing utility data processing for municipal clients.\n- Detected consumption anomalies in smart-meter data with k-NN and other models in Python, Pandas and scikit-learn.",
    },
    {
      company: "Microsoft",
      href: "https://www.microsoft.com",
      badges: [],
      location: "Atlanta, GA",
      title: "Software Engineer Intern",
      logoUrl: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
      start: "May 2013",
      end: "Aug 2013",
      description:
        "- Sped up OneNote bitmap rendering with multi-threaded C++ and added C# unit tests for image preview components.",
    },
  ],
  education: [
    {
      school: "Georgia Institute of Technology",
      href: "https://www.gatech.edu",
      degree: "Bachelor of Science, Computer Science",
      logoUrl: "https://www.google.com/s2/favicons?domain=gatech.edu&sz=128",
      start: "2012",
      end: "2019",
    },
    {
      school: "Georgia Tech – CS Outreach",
      href: "https://www.gatech.edu",
      degree: "Computer Science Outreach Instructor: K-12 curricula and AP CS A programs for underrepresented students",
      logoUrl: "https://www.google.com/s2/favicons?domain=gatech.edu&sz=128",
      start: "2012",
      end: "2017",
    },
  ],
  projects: [] as {
    title: string; href: string; dates: string; active: boolean; description: string;
    technologies: string[]; links: { type: string; href: string; icon: React.ReactNode }[];
    image: string; video: string;
  }[],
  hackathons: [
    {
      title: "Project Rise Up 4 CS: Increasing the Number of Black Students Who Pass Advanced Placement CS A",
      dates: "2014 · SIGCSE '14",
      location: "B. Ericson, S. Engelman, T. McKlin, J. Taylor · Proceedings of the 45th ACM Technical Symposium on Computer Science Education, Atlanta, GA, pp. 439–444",
      description:
        "Describes a program that gave Black high school students in Georgia role models, hands-on learning, competitions and AP CS A webinars. 69% of participants who took the AP Computer Science A exam passed, versus 16% of Black students in Georgia the year before.",
      image: "https://www.google.com/s2/favicons?domain=acm.org&sz=128",
      links: [
        {
          title: "Read the paper",
          icon: <BookOpen className="size-3" />,
          href: "https://doi.org/10.1145/2538862.2538937",
        },
      ],
    },
  ] as {
    title: string; dates: string; location: string; description: string; image: string;
    win?: string; mlh?: string; links: { title: string; icon: React.ReactNode; href: string }[];
  }[],
} as const;
