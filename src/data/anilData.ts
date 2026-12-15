export const anilProfile = {
  name: "Anil Kumar Devandla",
  role: "Senior Cloud & DevOps Engineer | Kubernetes & AKS Migration Specialist",
  location: "Toronto, Ontario, Canada",
  phone: "437-663-4554",
  email: "anilkumardevandla21@gmail.com",
  github: "https://github.com/anilkumardvr",
  linkedin: "https://linkedin.com/in/anilkumardevandla",
  resumeUrl: process.env.PUBLIC_URL + "/Anil_Kumar_Devandla_Resume.pdf",
  summary: "Senior Cloud and DevOps Engineer with 6+ years of IT experience across Microsoft Azure, AWS, Kubernetes and Terraform. I migrate and modernize enterprise workloads onto Azure Kubernetes Service, automate infrastructure, build secure CI/CD pipelines and support production systems in financial services environments.",
};

export const anilSkills = [
  { name: "Microsoft Azure", category: "Cloud Platforms", description: "AKS, ACR, Azure VMs, App Services, API Management, Virtual Networks, Storage Accounts, Azure SQL and Azure Monitor across enterprise and financial services environments.", icon: "FaCloud" },
  { name: "AWS / GCP / OCI", category: "Cloud Platforms", description: "AWS EC2, S3, RDS, VPC, IAM, Elastic Load Balancing, Auto Scaling and Route 53, plus GCP (GKE) and OCI for multi-cloud work.", icon: "FaAws" },
  { name: "Kubernetes / AKS", category: "Kubernetes & Containers", description: "Kubernetes and Azure Kubernetes Service: StatefulSets, Deployments, Services, ConfigMaps, persistent volumes, Gateway API and HTTPRoute, and troubleshooting issues such as CrashLoopBackOff.", icon: "SiKubernetes" },
  { name: "Docker / Helm", category: "Kubernetes & Containers", description: "Docker images, Helm charts and reusable deployment frameworks with environment-specific configuration, Kubernetes YAML and yq.", icon: "FaDocker" },
  { name: "Terraform", category: "Infrastructure as Code", description: "Reusable Terraform modules for repeatable provisioning of compute, networking, storage and security resources.", icon: "SiTerraform" },
  { name: "Ansible / ARM Templates", category: "Infrastructure as Code", description: "Ansible, Ansible Tower and Ansible Vault for configuration management, and ARM templates for Azure deployments.", icon: "FaServer" },
  { name: "Azure DevOps", category: "CI/CD & Automation", description: "Azure DevOps pipelines, Azure Repos, Azure Artifacts and Azure Test Plans for .NET and Python application delivery.", icon: "FaMicrosoft" },
  { name: "GitHub Actions / Jenkins", category: "CI/CD & Automation", description: "GitHub Actions and Jenkins pipelines with build automation, deployment validation, Veracode security scanning and blue-green releases; Jenkins administration with Windows and Linux agents.", icon: "FaGithub" },
  { name: "ArgoCD / GitOps", category: "CI/CD & Automation", description: "ArgoCD and GitOps practices for declarative Kubernetes deployments.", icon: "SiArgo" },
  { name: "Cloud Networking", category: "Cloud Networking", description: "VNet, VPC, subnets, NSGs, route tables, private endpoints, DNS, load balancers, hub-and-spoke architecture and Application Gateway for Containers.", icon: "FaCode" },
  { name: "DevSecOps & Cloud Security", category: "Security & Identity", description: "Azure Key Vault, Microsoft Entra ID, Workload Identity, Managed Identity, Federated Identity Credentials, Secrets Store CSI Driver, RBAC, IAM, Azure Policy, OPA/Gatekeeper, TLS/SSL and Veracode.", icon: "FaShieldAlt" },
  { name: "Observability & SRE", category: "Monitoring & Reliability", description: "Prometheus, Grafana, Splunk, Dynatrace, ELK Stack, Azure Monitor, Log Analytics and CloudWatch for production support, incident troubleshooting and root cause analysis.", icon: "FaChartLine" },
  { name: "Distributed Middleware", category: "Middleware & Data Platforms", description: "RabbitMQ, ActiveMQ Artemis, Couchbase, MinIO and Memcached as stateful Kubernetes workloads, plus Oracle WebLogic administration.", icon: "SiRabbitmq" },
  { name: "Data Platforms & Databases", category: "Middleware & Data Platforms", description: "Azure Databricks, Azure Data Factory, HDInsight, Stream Analytics, MongoDB, Cassandra, MySQL, Elasticsearch and Azure SQL.", icon: "FaServer" },
  { name: "Python / Bash / PowerShell", category: "Programming & Scripting", description: "Python, Bash, PowerShell, shell scripting, YAML, JSON and SQL for infrastructure automation and operational tooling.", icon: "FaTerminal" },
  { name: "AI-Assisted Engineering", category: "AI & Modern Engineering", description: "GitHub Copilot and ChatGPT to speed up automation development, configuration and troubleshooting.", icon: "FaBrain" },
];

export const anilTimeline = [
  {
    name: "Raise Limited (Client: Kyndryl Canada Ltd.)",
    websiteUrl: "",
    timelineType: "work",
    title: "Kubernetes to AKS Migration Specialist",
    techStack: "AKS, Kubernetes, Helm, RabbitMQ, ActiveMQ Artemis, Couchbase, MinIO, Memcached, Azure Container Registry, Gateway API, Azure Key Vault, Entra Workload Identity, GitHub Actions, Jenkins",
    summaryPoints: [
      "Project: SirsiDynix - Jetstream Cloud Migration.",
      "Supported large-scale enterprise cloud modernization by migrating on-premises Kubernetes applications and distributed middleware workloads to Azure Kubernetes Service (AKS) across Sandbox, Development, Non-Production, Pre-Production and Production environments.",
      "Designed, deployed and configured enterprise middleware platforms including RabbitMQ, ActiveMQ Artemis, Couchbase, MinIO and Memcached, using Kubernetes StatefulSets, Deployments, Services, ConfigMaps and persistent storage.",
      "Developed reusable deployment frameworks using Helm, Kubernetes YAML, Bash, yq and environment-specific configurations, supporting standardized deployments and integration with GitHub Actions and Jenkins.",
      "Implemented secure application connectivity using Azure Hub-and-Spoke architecture, Azure Container Registry, Application Gateway for Containers, Gateway API, HTTPRoute and DNS.",
      "Integrated secure workload authentication and secrets management using Azure Key Vault, Microsoft Entra Workload Identity, User-Assigned Managed Identity, Federated Identity Credentials and Secrets Store CSI Driver.",
      "Troubleshot complex Kubernetes and middleware issues involving CrashLoopBackOff, persistent storage, networking, authentication, application connectivity and clustering, while supporting Elasticsearch migration planning, environment readiness and technical documentation."
    ],
    dateRange: "April 2026 - Present"
  },
  {
    name: "Stack It Recruitment Inc. (Client: First National Financial LP)",
    websiteUrl: "",
    timelineType: "work",
    title: "DevOps Technician",
    techStack: "Azure, Terraform, Ansible, PowerShell, Bash, Azure DevOps, GitHub Actions, Jenkins, Veracode, Docker, Kubernetes, AKS, Helm, Entra ID, Key Vault, Azure Monitor, Prometheus, Grafana",
    summaryPoints: [
      "Supported enterprise Azure infrastructure provisioning, configuration and maintenance using Azure Virtual Machines, Virtual Networks, Storage Accounts and Azure networking services within a financial services environment.",
      "Developed and maintained infrastructure automation using Terraform, Ansible, PowerShell and Bash, supporting repeatable infrastructure provisioning and configuration management.",
      "Supported automated CI/CD pipelines using Azure DevOps, GitHub Actions and Jenkins, incorporating application builds, deployment validation and Veracode security scanning.",
      "Supported containerized application deployments using Docker, Kubernetes, AKS and Helm, including workload configuration, application monitoring and deployment troubleshooting.",
      "Supported infrastructure security and access management using Microsoft Entra ID, RBAC, Azure Key Vault, Managed Identity and network security controls, adhering to enterprise information security requirements.",
      "Monitored infrastructure and application performance using Azure Monitor, Log Analytics, Prometheus and Grafana, collaborating with development and infrastructure teams to resolve production issues and maintain operational documentation."
    ],
    dateRange: "August 2025 - April 2026"
  },
  {
    name: "Mastercard",
    websiteUrl: "https://www.mastercard.com",
    timelineType: "work",
    title: "Azure Cloud Infrastructure Engineer",
    techStack: "Azure, Azure SQL, Azure Data Factory, Databricks, HDInsight, Stream Analytics, Terraform, Ansible Tower, PowerShell, Azure DevOps, MongoDB, Cassandra, Log Analytics, ELK Stack",
    summaryPoints: [
      "Provisioned and maintained enterprise Azure infrastructure supporting financial services and analytics workloads using Azure SQL, Azure Data Factory, Databricks, HDInsight and Stream Analytics.",
      "Developed reusable infrastructure provisioning solutions using Terraform, Ansible Tower and PowerShell, standardizing cloud resource configurations across enterprise environments.",
      "Managed application delivery workflows using Azure DevOps, Azure Repos, Azure Artifacts and Azure Test Plans, supporting .NET and Python applications.",
      "Troubleshot distributed application and database issues involving MongoDB, Cassandra, Azure Log Analytics and ELK Stack, supporting operational reliability within a regulated financial services environment."
    ],
    dateRange: "February 2021 - August 2023"
  },
  {
    name: "ADP India",
    websiteUrl: "https://www.adp.com",
    timelineType: "work",
    title: "DevOps Engineer",
    techStack: "Azure, ARM Templates, PowerShell, Azure App Services, Application Gateway, Traffic Manager, Azure DNS, Jenkins, Azure Backup, Azure Site Recovery, Application Insights",
    summaryPoints: [
      "Migrated legacy Azure infrastructure from classic deployments to Azure Resource Manager (ARM) using PowerShell and infrastructure templates.",
      "Configured application hosting and traffic distribution using Azure App Services, Application Gateway, Traffic Manager, Azure DNS and Availability Sets.",
      "Administered Jenkins build infrastructure, including Windows and Linux build agents, plugins, job configurations and blue-green deployment workflows.",
      "Implemented business continuity and disaster recovery solutions using Azure Backup, Recovery Services Vaults, Azure Site Recovery and Application Insights."
    ],
    dateRange: "October 2019 - February 2021"
  },
  {
    name: "Gemini Consulting",
    websiteUrl: "",
    timelineType: "work",
    title: "Software Engineer",
    techStack: "AWS (EC2, S3, VPC, IAM, ELB, Auto Scaling, Route 53, RDS), Oracle WebLogic, RHEL, CentOS, Bash, Python, Ruby, CloudWatch, CloudTrail, Nagios",
    summaryPoints: [
      "Provisioned AWS infrastructure using EC2, S3, VPC, IAM, Elastic Load Balancing, Auto Scaling and Route 53.",
      "Managed enterprise middleware and application servers using Oracle WebLogic, RHEL and CentOS, supporting application configuration, maintenance and troubleshooting.",
      "Automated routine system administration tasks using Bash, Python, Ruby and shell scripting, reducing repetitive operational activities.",
      "Configured database availability, infrastructure monitoring and audit logging using Amazon RDS Multi-AZ, database snapshots, CloudWatch, CloudTrail and Nagios."
    ],
    dateRange: "December 2017 - October 2019"
  },
  {
    name: "Northeastern University",
    websiteUrl: "https://www.northeastern.edu",
    timelineType: "education",
    title: "Master's Degree",
    techStack: "Toronto, Ontario, Canada",
    summaryPoints: [
      "Graduate studies at Northeastern University's Toronto campus."
    ],
    dateRange: "September 2023 - April 2025"
  },
  {
    name: "Acharya Nagarjuna University",
    websiteUrl: "",
    timelineType: "education",
    title: "Bachelor of Technology",
    techStack: "Andhra Pradesh, India",
    summaryPoints: [
      "Undergraduate engineering degree."
    ],
    dateRange: "2014 - 2018"
  }
];

export const anilProjects = [
  {
    title: "Jetstream Cloud Migration to AKS",
    description: "For Kyndryl's client SirsiDynix, migrated on-premises Kubernetes applications and distributed middleware to Azure Kubernetes Service across five environments, from Sandbox to Production. Ran RabbitMQ, ActiveMQ Artemis, Couchbase, MinIO and Memcached as stateful workloads, with reusable Helm deployment frameworks and Key Vault secrets delivered through Workload Identity.",
    techUsed: "AKS, Kubernetes, Helm, RabbitMQ, ActiveMQ Artemis, Azure Key Vault, Workload Identity, GitHub Actions, Jenkins",
    image: { url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80" }
  },
  {
    title: "Secure Hub-and-Spoke Connectivity on Azure",
    description: "Connected migrated workloads securely using an Azure hub-and-spoke network, Azure Container Registry, Application Gateway for Containers, Gateway API, HTTPRoute and DNS.",
    techUsed: "Azure, AKS, Gateway API, Azure Key Vault, RBAC",
    image: { url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80" }
  },
  {
    title: "Azure Infrastructure Automation for Financial Services",
    description: "Repeatable Azure provisioning and configuration with Terraform, Ansible, PowerShell and Bash, delivered through Azure DevOps, GitHub Actions and Jenkins pipelines with Veracode security scanning, and monitored with Azure Monitor, Prometheus and Grafana.",
    techUsed: "Terraform, Azure, Azure DevOps, GitHub Actions, Jenkins, Prometheus, Grafana",
    image: { url: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=900&q=80" }
  },
  {
    title: "Enterprise Data Platform Infrastructure",
    description: "At Mastercard, provisioned Azure infrastructure for financial services and analytics workloads on Azure SQL, Data Factory, Databricks, HDInsight and Stream Analytics, with reusable Terraform and Ansible Tower provisioning.",
    techUsed: "Azure, Terraform, Azure DevOps, Python, MongoDB",
    image: { url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80" }
  },
  {
    title: "Azure Modernization & Disaster Recovery",
    description: "At ADP, migrated classic Azure deployments to Azure Resource Manager, configured app hosting and traffic distribution, and implemented backup and disaster recovery with Azure Backup and Azure Site Recovery.",
    techUsed: "Azure, ARM Templates, Jenkins",
    image: { url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80" }
  },
  {
    title: "Sruthi Arts Online Art Shop",
    description: "Side project: e-commerce site for an artist, modernized from an ASP.NET Core app into a static storefront on GitHub Pages with PayPal checkout and a CMS admin page for uploading new paintings. Code: github.com/anilkumardvr/SruthiArts",
    techUsed: "GitHub Actions, GitHub, HTML5, CSS3",
    image: { url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80" }
  },
  {
    title: "Streaming-Style Portfolio (this site)",
    description: "Side project: React and TypeScript single-page app built and deployed to GitHub Pages by a GitHub Actions pipeline.",
    techUsed: "ReactJS, GitHub Actions, GitHub",
    image: { url: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=900&q=80" }
  }
];

export const anilCertifications = [
  { title: "Google Cloud Certified - Professional Cloud DevOps Engineer", issuer: "Google Cloud", iconName: "google", status: "completed" }
];

export const anilProfileBanner = {
  backgroundImage: { url: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTZ5eWwwbjRpdWM1amxyd3VueHhteTVzajVjeGZtZGJ1dDc4MXMyNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9dg/16u7Ifl2T4zYfQ932F/giphy.gif" },
  headline: "Anil Kumar Devandla - Senior Cloud & DevOps Engineer | Kubernetes & AKS Migration Specialist",
  resumeLink: { url: process.env.PUBLIC_URL + "/Anil_Kumar_Devandla_Resume.pdf" },
  linkedinLink: "https://linkedin.com/in/anilkumardevandla",
  profileSummary: "Senior Cloud and DevOps Engineer with 6+ years of IT experience. I migrate enterprise Kubernetes workloads to AKS, automate Azure and AWS infrastructure with Terraform and Ansible, and build secure CI/CD pipelines. Google Cloud Certified Professional Cloud DevOps Engineer. Based in Toronto.",
};
