let work = [
    {
        companyName: "Innovaccer",
        companyLogo: "innovaccer.png",
        role: "Software Development Engineer – Platform Engineering",
        companyOfficialWebsite: 'https://innovaccer.com/',
        companyJoiningDate: '09-01-2025',
        companyLeavingDate: 'Present',
        projects: [
            {
                client: "Connectors [Data Sharing Services]",
                clientLogo: "algovisualizer.png",
                clientWebsite: 'https://innovaccer.com/',
                projectRoleDesc: 'Built and managed the connectors that bring data from client systems into our platform. Worked on a Webhook Connector that lets users send JSON, TXT or CSV files directly in Parquet format, landing on a custom path in our cloud. Built database connectors on top of Airbyte for Oracle, MSSQL, Snowflake and Postgres, connecting to client databases and moving their data to our cloud (AWS, Azure, GCP), along with the other operations around them. Also worked on Snowflake-Shared, covering how data is transferred from Snowflake to Snowflake.',
                projectJoiningDate: '01-01-2026',
                projectEndDate: 'Present'
            },

            {
                client: "Data Ingestion Pipeline",
                clientLogo: "algovisualizer.png",
                clientWebsite: 'https://innovaccer.com/',
                projectRoleDesc: 'Built and scaled a high-throughput, production-grade data ingestion pipeline handling 50M+ files in production. Achieved 1M file ingestion in under 35 mins end-to-end through execution flow optimization. Designed an archiving feature for post-ingestion lifecycle management and resolved complex edge cases for reliability at scale.',
                projectJoiningDate: '01-01-2026',
                projectEndDate: 'Present'
            },
            {
                client: "DataStream Platform",
                clientLogo: "algovisualizer.png",
                clientWebsite: 'https://innovaccer.com/',
                projectRoleDesc: 'Built an end-to-end data observability platform that tracks raw data sent by clients, how it is mapped to different file formats, and how it is processed from files into L1 databases. Custom and standard Quality Rules then refine the data as it moves from L1 to L2 databases. The platform surfaces data drop and quality drop at every stage and suggests the likely root cause with approximately 70-80% accuracy, helping data engineers pinpoint problem files and issues faster.',
                projectJoiningDate: '01-01-2026',
                projectEndDate: 'Present'
            },
            {
                client: "Multi-Tenant Microservices Migration",
                clientLogo: "algovisualizer.png",
                clientWebsite: 'https://innovaccer.com/',
                projectRoleDesc: 'Architected and migrated platform microservices from single-tenant to multi-tenant architecture, introducing a scalable Compute Plane and Data Plane model that improved resource utilization, tenant isolation, scalability, and infrastructure cost efficiency.',
                projectJoiningDate: '01-01-2026',
                projectEndDate: 'Present'
            },
            {
                client: "Kafka Pipeline – Snowflake → Databricks → Elasticsearch",
                clientLogo: "algovisualizer.png",
                clientWebsite: 'https://innovaccer.com/',
                projectRoleDesc: 'Architected a production-grade Kafka pipeline with a Snowflake → Databricks → Elasticsearch flow, resolving broker limit issues via dynamic topic configuration and broker-level threshold controls. Optimized payloads with Avro serialization to reduce overhead. Built an overflow routing system directing excess data to AWS, backed by a retry + DLQ strategy for fault tolerance and zero message loss.',
                projectJoiningDate: '01-01-2026',
                projectEndDate: 'Present'
            },
            {
                client: "Agent-Driven Vulnerability Remediation",
                clientLogo: "algovisualizer.png",
                clientWebsite: 'https://innovaccer.com/',
                projectRoleDesc: 'Architected an agent-driven vulnerability remediation workflow to automate SLA-based security fixes across Python, Scala, Java, and Node.js repositories. Integrated UV, Scala CLI, and Claude to analyze cross-dependency relationships and repository context, enabling context-aware dependency upgrades and reducing manual effort while minimizing the risk of breaking downstream dependencies.',
                projectJoiningDate: '01-01-2026',
                projectEndDate: 'Present'
            },        ]
    },
    {
        companyName: "Open Source & Projects",
        companyLogo: "selfemployed.jpg",
        role: "Full Stack Developer – Independent Projects",
        companyOfficialWebsite: 'https://github.com/imgovindjee',
        companyJoiningDate: '06-11-2022',
        companyLeavingDate: '12-31-2025',
        projects: [
            {
                client: "Process Schedulers & File Compressor",
                clientLogo: "schedular.jpg",
                clientWebsite: 'https://github.com/imgovindjee/Process-Scheduler',
                projectRoleDesc: 'Engineered an open-source desktop application implementing and comparing six OS scheduling algorithms in preemptive (LRTF, RR, SRTF) and non-preemptive (FCFS, SJFS, LJFS) modes. PDF File Compressor reduces file size by up to 80–90%, supporting bulk compression (100+ files) per run. Built with GhostScript + Java Swing.',
                projectJoiningDate: '01-24-2024',
                projectEndDate: '04-24-2024'
            },
            {
                client: "Blog Your Voice",
                clientLogo: "blogyourvoice.png",
                clientWebsite: 'https://blog-your-voice.netlify.app/',
                projectRoleDesc: 'Designed a comprehensive posting system supporting 120 unique post drafts per day, improving content management efficiency by enabling quick edits before final publication. Built with React, Node.js, MongoDB, Express, Firebase Auth.',
                projectJoiningDate: '05-04-2024',
                projectEndDate: '06-24-2024'
            },
            {
                client: "Algorithm Visualizer",
                clientLogo: "algovisualizer.png",
                clientWebsite: 'https://algorithm-visualizer-bygovindjee.netlify.app/',
                projectRoleDesc: 'A Web Application exploring and visualizing the working of different Sorting, Path Finding and N-Queen Problems with step-by-step animations.',
                projectJoiningDate: '04-01-2024',
                projectEndDate: '06-17-2024'
            },
            {
                client: "Movix",
                clientLogo: "movix-logo.png",
                clientWebsite: 'https://imgovindjee.github.io/movix/',
                projectRoleDesc: "A React-based website to discover Movies and TV Shows with search, filters, and detailed info pages.",
                projectJoiningDate: '02-01-2024',
                projectEndDate: '03-20-2024'
            },
        ]
    }
]


let awards = [
    {
        awardname: 'LeetCode – 2384+ Max Rating · 4.5 Star Coder · 3,150+ DSA Problems Solved',
        awardDate: '01-01-2023',
        awardNote: 'Solved 3,150+ DSA problems leveraging expertise in Dynamic Programming, Recursion, Graph Theory, and more to achieve optimal solutions under strict constraints.',
        awardLink: 'https://leetcode.com/u/Shree_Govind_Jee/'
    },
    {
        awardname: 'ICCR General Scholarship Scheme (GSS 2022–2026) – Government of India',
        awardDate: '07-13-2022',
        awardNote: 'Received comprehensive financial support covering all educational expenses throughout the 4-year B.Tech program at Delhi Technological University, enabling complete focus on mastering relevant technologies.',
        awardLink: 'https://www.iccr.gov.in/'
    }
]