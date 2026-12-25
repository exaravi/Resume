/* ============================================================
   Naeem Ahmed — Data Galaxy Portfolio
   Global Data Store (no local fetch / no build step required)
   ============================================================ */

/**
 * Set your public GitHub profile URL here.
 * While empty (""), all GitHub buttons across the site are hidden automatically.
 */
const GITHUB_URL = "";

/**
 * Core Profile Information
 */
const PROFILE = {
  name: "Naeem Ahmed",
  initials: "NA",
  photo: "assets/naeem-photo.jpeg",
  location: "Noida, India",
  email: "naeem110597@gmail.com",
  phone: "+91 97198 72800",
  phoneHref: "tel:+919719872800",
  linkedin: "https://www.linkedin.com/in/naeem-ahmed-163538a2/",
  resumePath: "assets/Naeem_Ahmed_Resume.pdf",
  /**
   * Set to false if you remove assets/Naeem_Ahmed_Resume.pdf.
   * While false, the "Download resume" buttons are hidden automatically.
   */
  hasResumeFile: true,
  roles: [
    "Data Analyst",
    "Business Analyst",
    "Power BI Developer",
    "SQL Analyst"
  ],
  summary:
    "Business Analyst with 4+ years of experience supporting US-based technology and digital clients. I work closely with hiring managers and cross-functional teams to gather requirements, define role specifications, and turn pipeline data into clear reports and dashboards. Strong hands-on skills in Power BI, SQL, Excel, and DAX.",
  stats: [
    { value: 4, suffix: "+", label: "Years Experience" },
    { value: 28, suffix: "", label: "Portfolio Projects" },
    { value: 7, suffix: "", label: "Project Categories" }
  ],
  availabilityNote: "Open to Data Analyst, Business Analyst & Power BI roles"
};

/**
 * Category Definitions & Galaxy Color System
 */
const CATEGORIES = [
  { id: "all", label: "All", color: "#7C5CFF", countLabel: "All 28 projects" },
  { id: "excel", label: "Excel", color: "#34E5A4", description: "Spreadsheet modeling, PivotTables, lookup formulas & dynamic dashboards." },
  { id: "sql", label: "SQL", color: "#22D3EE", description: "SQL Server relational schemas, CTEs, window functions & analytical views." },
  { id: "powerbi", label: "Power BI", color: "#FFC857", description: "Star schemas, Power Query, DAX measures & executive drill-through reports." },
  { id: "python-apps", label: "Python Apps", color: "#7C5CFF", isAppDev: true, description: "Application development projects using OOP, SQLite & CRUD (not data analysis)." },
  { id: "python-analysis", label: "Python Analysis", color: "#60A5FA", description: "Exploratory data analysis, RFM segmentation, time series & visualizations." },
  { id: "tableau", label: "Tableau", color: "#FF6B8B", description: "Interactive geo maps, calculated fields, parameters & story points." },
  { id: "ml", label: "Machine Learning", color: "#E879F9", isML: true, description: "Predictive modeling blueprints where all metrics represent target benchmarks." }
];

const FEATURED_IDS = [
  "excel-01",
  "excel-02",
  "sql-01",
  "sql-03",
  "powerbi-01",
  "powerbi-03",
  "analysis-02",
  "ml-01"
];

/**
 * Professional Experience
 */
const EXPERIENCE = [
  {
    id: "exp-akraya",
    role: "Business Analyst, Reporting & Analytics",
    company: "Akraya",
    location: "Noida, India",
    period: "March 2026 to Present",
    current: true,
    accent: "#22D3EE",
    summary: "Driving stakeholder requirement gathering and Power BI recruiting pipeline analytics for enterprise US clients including Adobe, Airbnb, and Netflix.",
    highlights: [
      "Partner with hiring managers and stakeholders at Adobe, Airbnb and Netflix to gather requirements and define role specifications for Business, Marketing and IT positions.",
      "Build and maintain Power BI dashboards tracking interview/submission, hire/submission and offer/interview ratios.",
      "Develop recurring performance reports on productivity and conversion across the recruiting pipeline.",
      "Maintain relationships with internal teams and external vendors.",
      "Document requirements and process standards across concurrent client engagements."
    ],
    tags: ["Power BI", "Stakeholder Management", "Requirements Gathering", "KPI Ratios", "Process Documentation"]
  },
  {
    id: "exp-mindlance",
    role: "Account Executive (Requirements & Pipeline Analytics)",
    company: "Mindlance",
    location: "Noida, India",
    period: "January 2022 to February 2026",
    current: false,
    accent: "#7C5CFF",
    summary: "Translated US client hiring requirements into structured specifications and monitored ATS and Excel pipeline trends across Marketing, IT, and non-IT teams.",
    highlights: [
      "Translated US client requirements into role and skill specifications across Marketing, IT and non-IT functions.",
      "Reviewed requisition and pipeline data in the ATS and Excel to surface trends for hiring managers and leadership.",
      "Led stakeholder calls to clarify needs and align expectations.",
      "Tracked hiring trends and pipeline metrics for planning and process improvement.",
      "Documented and standardized process steps."
    ],
    tags: ["JobDiva (ATS)", "Excel", "Pipeline Analytics", "Client Communication", "Process Improvement"]
  }
];

/**
 * Skill Groups (for expandable cards + 3D tag sphere)
 */
const SKILL_GROUPS = [
  {
    id: "skill-ba",
    name: "Business Analysis",
    color: "#FF6B8B",
    description: "End-to-end stakeholder alignment, requirements engineering, and decision support.",
    skills: [
      "Requirements Gathering",
      "Needs Analysis",
      "Stakeholder Management",
      "Process Documentation",
      "Data-Driven Decision Support",
      "Cross-Functional Collaboration"
    ]
  },
  {
    id: "skill-sql",
    name: "SQL",
    color: "#22D3EE",
    description: "Writing clean analytical queries to join, rank, and aggregate multi-table datasets.",
    skills: [
      "Joins",
      "Window Functions",
      "CASE",
      "Subqueries",
      "Aggregate Functions"
    ]
  },
  {
    id: "skill-powerbi",
    name: "Power BI & Analytics",
    color: "#FFC857",
    description: "Building interactive dashboards, semantic models, DAX calculations, and Excel reports.",
    skills: [
      "Interactive Dashboards",
      "Data Modelling",
      "DAX",
      "Power Query",
      "Advanced Excel"
    ]
  },
  {
    id: "skill-python",
    name: "Python",
    color: "#60A5FA",
    description: "Data wrangling, numerical computation, and visual exploration.",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib"
    ]
  },
  {
    id: "skill-tools",
    name: "Tools & Platforms",
    color: "#34E5A4",
    description: "Operational recruiting systems and everyday cross-functional collaboration tools.",
    skills: [
      "JobDiva (ATS)",
      "Microsoft Suite",
      "MS Teams",
      "Zoom"
    ]
  }
];

/**
 * Education
 */
const EDUCATION = {
  degree: "B.Tech in Computer Science & Engineering",
  institution: "Mohammad Ali Jauhar University",
  location: "Rampur, Uttar Pradesh",
  year: "2020"
};

/**
 * Core Projects (from Naeem's resume — NO illustrative badge)
 */
const CORE_PROJECTS = [
  {
    id: "core-ipl-sql",
    title: "IPL Data Analysis using SQL",
    category: "SQL",
    color: "#22D3EE",
    summary:
      "Joins, aggregates, window functions and CASE to analyze team and player performance and summarize match outcomes, trends and top performers.",
    highlights: [
      "Analyzed team and player performance across match records using joins, aggregates, window functions, and CASE statements.",
      "Summarized query results into clear match outcomes, team trends, and top-performer rankings."
    ],
    skills: ["SQL", "Joins", "Aggregates", "Window Functions", "CASE"]
  },
  {
    id: "core-ipl-powerbi",
    title: "IPL Interactive Dashboard and Report",
    category: "Power BI",
    color: "#FFC857",
    summary:
      "Team, player and season performance with filters and visuals, designed for non-technical viewers.",
    highlights: [
      "Explores team, player, and season performance through interactive filters and visuals.",
      "Structured for fast navigation so non-technical viewers can spot insights at a glance."
    ],
    skills: ["Power BI", "Interactive Dashboards", "Filters & Slicers", "Data Storytelling"]
  },
  {
    id: "core-financial-powerbi",
    title: "Financial Analysis Dashboard",
    category: "Power BI",
    color: "#34E5A4",
    summary:
      "Key financial metrics and trends in one view with drill-down.",
    highlights: [
      "Brings key financial metrics and trend indicators together in a unified Power BI view.",
      "Enables stakeholders to drill into the numbers and spot patterns quickly."
    ],
    skills: ["Power BI", "Financial Metrics", "Drill-down", "Trend Analysis"]
  }
];

/**
 * Analytical Process (7 Steps)
 */
const PROCESS_STEPS = [
  {
    step: "01",
    title: "Business problem",
    color: "#FF6B8B",
    description: "Clarify stakeholder goals, decision triggers, bottlenecks, and the exact questions data must answer."
  },
  {
    step: "02",
    title: "Dataset",
    color: "#22D3EE",
    description: "Profile source tables, granularity, date ranges, missing values, duplicates, and domain constraints."
  },
  {
    step: "03",
    title: "Tools",
    color: "#7C5CFF",
    description: "Select the best-fit stack across Excel, SQL Server, Power BI, DAX, Python, Tableau, or Scikit-learn."
  },
  {
    step: "04",
    title: "KPIs",
    color: "#FFC857",
    description: "Define transparent metric formulas such as conversion ratios, margin, attrition rate, AOV, or target F1."
  },
  {
    step: "05",
    title: "Analysis",
    color: "#60A5FA",
    description: "Segment performance, compare periods, test patterns, and build clean visual hierarchies or models."
  },
  {
    step: "06",
    title: "Key findings",
    color: "#34E5A4",
    description: "Distill high-leverage drivers, concentration effects, risks, and outliers into crisp executive takeaways."
  },
  {
    step: "07",
    title: "Outcome",
    color: "#E879F9",
    description: "Deliver actionable dashboards, documented definitions, and clear next steps for stakeholders."
  }
];

/**
 * 28 Portfolio Projects (All figures are ILLUSTRATIVE SCENARIOS)
 * ML metrics are strictly TARGET wording.
 * Python 01-04 are labeled as Application Development, NOT data analysis.
 */
const PORTFOLIO_PROJECTS = [
  /* ---------- EXCEL (01-04) ---------- */
  {
    id: "excel-01",
    code: "Excel 01",
    category: "excel",
    categoryLabel: "Excel",
    title: "Retail Sales & Revenue Performance Analysis",
    overview: "End-to-end retail workbook analyzing sales velocity, regional variance, product concentration, and category profitability across three years of illustrative transactions.",
    businessProblem: "Identify which products and regions drive revenue while exposing underperforming categories that weigh on retail margin.",
    datasetStats: [
      { label: "Transactions", value: "25,000+" },
      { label: "Regions", value: "4" },
      { label: "Categories", value: "12" },
      { label: "Time Span", value: "3 years" }
    ],
    kpis: [
      { label: "Revenue", value: "₹4.8 Cr" },
      { label: "Avg Order Value", value: "₹3,850" },
      { label: "Top 20% Share", value: "~65%" }
    ],
    findings: [
      "Top 20% of products contribute approximately 65% of total revenue.",
      "Reveals clear regional performance gaps and low-profit product categories."
    ],
    outcome: "A structured Excel dashboard empowering merchandising reviews with lookup-driven category and regional slices.",
    skills: ["PivotTables", "XLOOKUP", "SUMIFS", "COUNTIFS", "Conditional Formatting", "Dashboards"],
    resumeDescription: "Built an Excel Retail Sales & Revenue Performance Analysis dashboard covering 25,000+ transactions, 4 regions, and 12 categories (₹4.8 crore revenue, ₹3,850 AOV) using PivotTables, XLOOKUP, and SUMIFS, finding that the top 20% of products generate about 65% of revenue (illustrative project scenario)"
  },
  {
    id: "excel-02",
    code: "Excel 02",
    category: "excel",
    categoryLabel: "Excel",
    title: "HR Workforce & Attrition Analysis",
    overview: "Workforce diagnostics workbook exploring employee exits, tenure, salary bands, satisfaction, and performance across eight departments.",
    businessProblem: "Pinpoint the departments and workforce factors most closely tied to turnover so HR teams can prioritize retention efforts.",
    datasetStats: [
      { label: "Employees", value: "5,000+" },
      { label: "Departments", value: "8" },
      { label: "Roles", value: "15" },
      { label: "Avg Tenure", value: "5.2 yrs" }
    ],
    kpis: [
      { label: "Attrition Rate", value: "16.4%" },
      { label: "Avg Tenure", value: "5.2 yrs" },
      { label: "Top Exit Share", value: "58%" }
    ],
    findings: [
      "Identified departments accounting for 58% of total employee exits.",
      "Evaluated attrition alongside salary, satisfaction, and performance tiers."
    ],
    outcome: "Interactive HR summary enabling managers to isolate high-exit roles and monitor tenure cohorts.",
    skills: ["IF", "IFS", "COUNTIFS", "AVERAGEIFS", "PivotTables", "Charts"],
    resumeDescription: "Created an Excel HR Workforce & Attrition Analysis for 5,000+ employees across 8 departments and 15 roles (5.2 years average tenure, 16.4% attrition) using IF, IFS, COUNTIFS, AVERAGEIFS, and PivotTables to flag departments driving 58% of exits (illustrative project scenario)"
  },
  {
    id: "excel-03",
    code: "Excel 03",
    category: "excel",
    categoryLabel: "Excel",
    title: "Personal Finance & Expense Dashboard",
    overview: "Two-year cashflow tracker monitoring monthly income, categorized spending, savings rate, and expense trends with validated entry sheets.",
    businessProblem: "Gain clear monthly visibility into spending habits and identify the largest drivers limiting long-term savings.",
    datasetStats: [
      { label: "Transactions", value: "12,000+" },
      { label: "Duration", value: "24 months" },
      { label: "Categories", value: "10" },
      { label: "Total Income", value: "₹48 lakh" }
    ],
    kpis: [
      { label: "Total Income", value: "₹48 lakh" },
      { label: "Total Spend", value: "₹36 lakh" },
      { label: "Avg Monthly Savings", value: "₹50,000" }
    ],
    findings: [
      "Housing and lifestyle represent the largest shares of recurring expenditure.",
      "Clear monthly trend visibility highlights seasonal spend fluctuations."
    ],
    outcome: "Error-checked Excel finance tracker using data validation and automated category rollups for recurring budgeting.",
    skills: ["SUMIFS", "IFERROR", "Data Validation", "PivotTables", "Trend Analysis"],
    resumeDescription: "Designed an Excel Personal Finance & Expense Dashboard tracking 12,000+ transactions over 24 months (₹48 lakh income, ₹36 lakh spend, ₹50,000 avg monthly savings) with SUMIFS, IFERROR, and PivotTables to highlight housing and lifestyle cost drivers (illustrative project scenario)"
  },
  {
    id: "excel-04",
    code: "Excel 04",
    category: "excel",
    categoryLabel: "Excel",
    title: "Student Academic Performance Analysis",
    overview: "Cross-institution academic report examining subject scores, student rankings, and attendance relationships across 25 institutions.",
    businessProblem: "Understand how subject performance and attendance patterns differ across student groups to spotlight academic support needs.",
    datasetStats: [
      { label: "Students", value: "3,500+" },
      { label: "Institutions", value: "25" },
      { label: "Subjects", value: "5" },
      { label: "Attendance", value: "82%" }
    ],
    kpis: [
      { label: "Avg Score", value: "74%" },
      { label: "Attendance", value: "82%" },
      { label: "Attendance Gap", value: "18 pts" }
    ],
    findings: [
      "Hypothetical 18-point score gap between high and low attendance groups.",
      "Ranks subjects and highlights performance variation across institutions."
    ],
    outcome: "Reusable ranking workbook combining dynamic formulas with PivotTable drill-downs by subject and school.",
    skills: ["RANK", "AVERAGEIFS", "COUNTIFS", "IF", "PivotTables"],
    resumeDescription: "Developed an Excel Student Academic Performance Analysis for 3,500+ students across 25 institutions and 5 subjects (82% attendance, 74% avg score) using RANK, AVERAGEIFS, and PivotTables showing a hypothetical 18-point attendance-score gap (illustrative project scenario)"
  },

  /* ---------- SQL (01-04) ---------- */
  {
    id: "sql-01",
    code: "SQL 01",
    category: "sql",
    categoryLabel: "SQL",
    title: "E-commerce Database & Customer Analytics",
    overview: "Relational SQL Server analytics layer covering five years of orders, product catalog performance, repeat purchases, cancellations, and customer lifetime value.",
    businessProblem: "Segment high-value customers and track repeat behavior and order cancellations across a large e-commerce schema.",
    datasetStats: [
      { label: "Customers", value: "100,000+" },
      { label: "Orders", value: "250,000+" },
      { label: "Products", value: "15,000+" },
      { label: "Time Span", value: "5 years" }
    ],
    kpis: [
      { label: "Order Value", value: "₹12 Cr" },
      { label: "Top 10% Revenue", value: "42%" },
      { label: "Orders Analyzed", value: "250,000+" }
    ],
    findings: [
      "Top 10% of customers contribute 42% of total revenue.",
      "Surfaces repeat purchase cadence, cancellation patterns, and lifetime value tiers."
    ],
    outcome: "Reusable SQL views and ranked customer cohorts supporting targeted retention and catalog strategy.",
    skills: ["Joins", "CTEs", "Subqueries", "Views", "CASE", "UNION", "RANK", "DENSE_RANK", "LAG"],
    resumeDescription: "Authored SQL Server queries for an E-commerce Database (100,000+ customers, 250,000+ orders, ₹12 crore order value) using CTEs, Views, RANK, DENSE_RANK, and LAG to show the top 10% of customers generating 42% of revenue (illustrative project scenario)"
  },
  {
    id: "sql-02",
    code: "SQL 02",
    category: "sql",
    categoryLabel: "SQL",
    title: "Hospital Operations & Patient Analytics",
    overview: "Multi-table SQL Server analysis tracking appointment scheduling, doctor workloads, department utilization, wait times, and readmissions.",
    businessProblem: "Identify operational bottlenecks causing long wait times, cancellations, and uneven utilization across clinical departments.",
    datasetStats: [
      { label: "Patients", value: "50,000+" },
      { label: "Departments", value: "20" },
      { label: "Doctors", value: "150+" },
      { label: "Appointments", value: "100,000+" }
    ],
    kpis: [
      { label: "Avg Wait Time", value: "38 min" },
      { label: "Cancellation Rate", value: "12%" },
      { label: "Departments", value: "20" }
    ],
    findings: [
      "Maps department utilization ratios and scheduling bottlenecks.",
      "Surfaces patient readmission patterns across clinics and date windows."
    ],
    outcome: "Structured analytical queries enabling operations teams to balance appointment slots and monitor clinic efficiency.",
    skills: ["Multi-table Joins", "CTEs", "Aggregates", "Date Functions", "CASE"],
    resumeDescription: "Built SQL Server operational analytics across 50,000+ patients, 20 departments, 150+ doctors, and 100,000+ appointments (38 min avg wait, 12% cancellations) using multi-table Joins, CTEs, and Date Functions to evaluate utilization and readmissions (illustrative project scenario)"
  },
  {
    id: "sql-03",
    code: "SQL 03",
    category: "sql",
    categoryLabel: "SQL",
    title: "Banking & Loan Default Risk",
    overview: "Portfolio credit risk query suite examining five loan types, borrower risk tiers, repayment behavior, and outstanding balances.",
    businessProblem: "Segment a multi-crore loan portfolio to detect higher-risk borrower profiles and monitor repayment exposure.",
    datasetStats: [
      { label: "Applications", value: "75,000+" },
      { label: "Loan Types", value: "5" },
      { label: "Portfolio Value", value: "₹850 Cr" },
      { label: "Avg Loan Size", value: "₹4.2 lakh" }
    ],
    kpis: [
      { label: "Portfolio", value: "₹850 Cr" },
      { label: "Illustrative Default", value: "8.6%" },
      { label: "Avg Loan", value: "₹4.2 lakh" }
    ],
    findings: [
      "Flags higher-risk loan segments across borrower and product profiles.",
      "Tracks repayment performance and remaining balance concentration."
    ],
    outcome: "Modular SQL risk reporting scripts turning raw application records into segment-level exposure summaries.",
    skills: ["CTEs", "Window Functions", "CASE", "Aggregations", "Joins"],
    resumeDescription: "Analyzed a Banking & Loan Default Risk portfolio in SQL Server (75,000+ applications, ₹850 crore portfolio, ₹4.2 lakh avg loan, 8.6% illustrative default rate) using CTEs, Window Functions, and CASE to surface higher-risk segments (illustrative project scenario)"
  },
  {
    id: "sql-04",
    code: "SQL 04",
    category: "sql",
    categoryLabel: "SQL",
    title: "Employee Payroll & Workforce Database",
    overview: "Structured payroll database with integrity constraints, analytical views, and window-function reports tracking compensation and career progression.",
    businessProblem: "Standardize payroll reporting to compare compensation across departments, monitor salary growth, and study promotion tenure.",
    datasetStats: [
      { label: "Employees", value: "15,000+" },
      { label: "Departments", value: "12" },
      { label: "History Span", value: "36 months" },
      { label: "Annual Payroll", value: "₹180 Cr" }
    ],
    kpis: [
      { label: "Annual Payroll", value: "₹180 Cr" },
      { label: "Salary Growth", value: "8%" },
      { label: "Departments", value: "12" }
    ],
    findings: [
      "Quantifies role and department pay differences across 12 departments.",
      "Highlights employee tenure bands and promotion frequency patterns."
    ],
    outcome: "Constraint-backed SQL Server schema with ranking views ready for compensation audits and leadership reviews.",
    skills: ["Constraints", "CTEs", "Views", "ROW_NUMBER", "RANK", "DENSE_RANK"],
    resumeDescription: "Engineered an Employee Payroll & Workforce SQL Server database covering 15,000+ employees and 36 months (₹180 crore annual payroll, 8% salary growth) with Constraints, Views, ROW_NUMBER, RANK, and DENSE_RANK to examine pay differences and promotions (illustrative project scenario)"
  },

  /* ---------- POWER BI (01-04) ---------- */
  {
    id: "powerbi-01",
    code: "Power BI 01",
    category: "powerbi",
    categoryLabel: "Power BI",
    title: "Global Superstore Executive Dashboard",
    overview: "Star-schema executive Power BI report synthesizing global sales, profit margins, order volume, and discount impact with drill-through navigation.",
    businessProblem: "Give leadership one interactive view to compare regions, track profitability, and understand how discounting affects margins.",
    datasetStats: [
      { label: "Transactions", value: "50,000+" },
      { label: "Regions", value: "4" },
      { label: "Countries", value: "20+" },
      { label: "Sales", value: "₹18 Cr" }
    ],
    kpis: [
      { label: "Sales", value: "₹18 Cr" },
      { label: "Profit", value: "₹2.4 Cr" },
      { label: "Margin", value: "13.3%" },
      { label: "Metric Set", value: "Orders, AOV" }
    ],
    findings: [
      "Identifies top 3 revenue-generating categories alongside regional growth.",
      "Surfaces discount impact and margin trade-offs across countries."
    ],
    outcome: "Executive-ready Power BI model enabling self-service filtering by region, country, and category.",
    skills: ["Power Query", "DAX", "Star Schema", "Drill-through", "Slicers"],
    resumeDescription: "Built a Global Superstore Executive Power BI Dashboard over 50,000+ transactions across 20+ countries (₹18 crore sales, ₹2.4 crore profit, 13.3% margin) using Star Schema, Power Query, DAX, and drill-through visuals to inspect top categories and discount impact (illustrative project scenario)"
  },
  {
    id: "powerbi-02",
    code: "Power BI 02",
    category: "powerbi",
    categoryLabel: "Power BI",
    title: "Hospital Performance Dashboard",
    overview: "Clinical operations Power BI dashboard tracking patient inflow, admissions, length of stay, readmission rates, and billing charges over 12 months.",
    businessProblem: "Monitor hospital throughput and patient readmission KPIs across 15 departments to support capacity planning.",
    datasetStats: [
      { label: "Patients", value: "30,000+" },
      { label: "Departments", value: "15" },
      { label: "Doctors", value: "100+" },
      { label: "Duration", value: "12 months" }
    ],
    kpis: [
      { label: "Avg Stay", value: "4.6 days" },
      { label: "Readmission", value: "11.2%" },
      { label: "KPIs", value: "Patients, Charges" }
    ],
    findings: [
      "Consolidated Patients, Admissions, Readmission Rate, Stay, and Charges KPIs.",
      "Tracks monthly performance changes across departments and physicians."
    ],
    outcome: "Time-intelligence Power BI report giving administrators rapid drill-down into stay length and readmissions.",
    skills: ["Power Query", "DAX", "CALCULATE", "SUMX", "Time Intelligence"],
    resumeDescription: "Designed a Hospital Performance Power BI Dashboard for 30,000+ patients across 15 departments and 100+ doctors (4.6 day avg stay, 11.2% readmission) using Power Query, CALCULATE, SUMX, and Time Intelligence DAX measures (illustrative project scenario)"
  },
  {
    id: "powerbi-03",
    code: "Power BI 03",
    category: "powerbi",
    categoryLabel: "Power BI",
    title: "HR Analytics & Attrition Dashboard",
    overview: "Interactive HR Power BI solution evaluating headcount, attrition drivers, salary, tenure, overtime, and employee satisfaction across 10 departments.",
    businessProblem: "Provide HR leaders with a clear breakdown of where turnover concentrates and which workplace factors correlate with exits.",
    datasetStats: [
      { label: "Employees", value: "10,000+" },
      { label: "Departments", value: "10" },
      { label: "Roles", value: "20+" },
      { label: "Avg Age", value: "36 yrs" }
    ],
    kpis: [
      { label: "Attrition Rate", value: "15.8%" },
      { label: "Avg Age", value: "36 yrs" },
      { label: "KPIs", value: "Headcount, Tenure" }
    ],
    findings: [
      "Highlights high-attrition groups across departments and job roles.",
      "Compares exits against salary, tenure, overtime, and satisfaction dimensions."
    ],
    outcome: "Dynamic DAX-driven dashboard supporting retention reviews across headcount, attrition rate, salary, and tenure.",
    skills: ["DAX", "CALCULATE", "FILTER", "RELATED", "SWITCH"],
    resumeDescription: "Created an HR Analytics & Attrition Power BI Dashboard covering 10,000+ employees, 10 departments, and 20+ roles (15.8% attrition, avg age 36) using CALCULATE, FILTER, RELATED, and SWITCH to isolate high-attrition segments (illustrative project scenario)"
  },
  {
    id: "powerbi-04",
    code: "Power BI 04",
    category: "powerbi",
    categoryLabel: "Power BI",
    title: "Budget vs Actual Dashboard",
    overview: "Financial variance Power BI report spanning 36 months and 12 departments to track budget utilization, overspending, and monthly variance.",
    businessProblem: "Give finance teams timely visibility into departments exceeding or trailing planned budgets across fiscal cycles.",
    datasetStats: [
      { label: "Duration", value: "36 months" },
      { label: "Departments", value: "12" },
      { label: "Budget", value: "₹120 Cr" },
      { label: "Actual", value: "₹114 Cr" }
    ],
    kpis: [
      { label: "Budget", value: "₹120 Cr" },
      { label: "Actual", value: "₹114 Cr" },
      { label: "Utilization", value: "95%" }
    ],
    findings: [
      "Pinpoints department-level overspending and underspending pockets.",
      "Tracks monthly variance and cumulative utilization across 36 months."
    ],
    outcome: "Clean financial scorecard delivering Budget, Actual, Variance, Variance %, and Utilization in one view.",
    skills: ["DAX", "DIVIDE", "Time Intelligence", "Power Query"],
    resumeDescription: "Built a Budget vs Actual Power BI Dashboard covering 36 months and 12 departments (₹120 crore budget, ₹114 crore actual, 95% utilization) with DAX, DIVIDE, Time Intelligence, and Power Query to surface monthly variances (illustrative project scenario)"
  },

  /* ---------- PYTHON APPLICATIONS (01-04) — APP DEV, NOT DATA ANALYSIS ---------- */
  {
    id: "python-01",
    code: "Python 01",
    category: "python-apps",
    categoryLabel: "Python App",
    isAppDev: true,
    title: "Library Management System",
    overview: "Application development project (not data analysis): OOP-based desktop/CLI library software handling book catalog search, issue/return workflows, overdue fines, and SQLite inventory.",
    businessProblem: "Replace manual book ledgers with structured digital tracking for issuing, returning, and calculating overdue fines.",
    datasetStats: [
      { label: "Books", value: "2,000+" },
      { label: "Members", value: "500+" },
      { label: "Type", value: "Application Dev" },
      { label: "Storage", value: "SQLite / Files" }
    ],
    kpis: [
      { label: "Books Tracked", value: "2,000+" },
      { label: "Members", value: "500+" },
      { label: "Workflow", value: "Full CRUD" }
    ],
    findings: [
      "Supports issue and return flows, automated overdue fine calculation, and catalog search.",
      "Persists live inventory records using SQLite and structured file handling."
    ],
    outcome: "Modular Python OOP application demonstrating practical software design and database CRUD fundamentals.",
    skills: ["OOP", "Lists", "Dictionaries", "File Handling", "SQLite", "CRUD"],
    resumeDescription: "Developed a Python Library Management System application (application development, managing 2,000+ books and 500+ members) using OOP, dictionaries, file handling, and SQLite CRUD for issue/return, search, and overdue fines (illustrative project scenario)"
  },
  {
    id: "python-02",
    code: "Python 02",
    category: "python-apps",
    categoryLabel: "Python App",
    isAppDev: true,
    title: "Employee Management System",
    overview: "Application development project (not data analysis): structured Python CRUD system for managing staff profiles, departments, basic payroll calculations, and summary reports.",
    businessProblem: "Streamline employee profile lookup, updates, and basic payroll records without fragile manual spreadsheets.",
    datasetStats: [
      { label: "Profiles", value: "1,000+" },
      { label: "Departments", value: "10+" },
      { label: "Type", value: "Application Dev" },
      { label: "Storage", value: "SQLite" }
    ],
    kpis: [
      { label: "Profiles", value: "1,000+" },
      { label: "Departments", value: "10+" },
      { label: "Modules", value: "Payroll + CRUD" }
    ],
    findings: [
      "Provides add, search, update, and delete workflows across departments.",
      "Generates basic payroll summaries and employee directory reports."
    ],
    outcome: "Clean, maintainable Python utility showcasing OOP encapsulation and relational SQLite persistence.",
    skills: ["OOP", "Functions", "Dictionaries", "SQLite", "CRUD"],
    resumeDescription: "Built a Python Employee Management System application (application development for 1,000+ profiles across 10+ departments) using OOP, functions, dictionaries, and SQLite CRUD covering employee records, basic payroll, and reports (illustrative project scenario)"
  },
  {
    id: "python-03",
    code: "Python 03",
    category: "python-apps",
    categoryLabel: "Python App",
    isAppDev: true,
    title: "Student Result Management System",
    overview: "Application development project (not data analysis): CSV-backed Python utility computing student totals, percentages, grades, class ranks, and academic support flags.",
    businessProblem: "Automate repetitive grading calculations and quickly surface students needing academic assistance.",
    datasetStats: [
      { label: "Students", value: "5,000+" },
      { label: "Subjects", value: "6" },
      { label: "Type", value: "Application Dev" },
      { label: "Format", value: "CSV" }
    ],
    kpis: [
      { label: "Students", value: "5,000+" },
      { label: "Subjects", value: "6" },
      { label: "Outputs", value: "Grades & Ranks" }
    ],
    findings: [
      "Calculates totals, percentages, grades, and ranks across 6 subjects.",
      "Automatically flags students needing additional academic support."
    ],
    outcome: "Repeatable Python script eliminating manual spreadsheet formula errors during result compilation.",
    skills: ["Loops", "Functions", "Lists", "Dictionaries", "CSV"],
    resumeDescription: "Built a Python Student Result Management System application (application development for 5,000+ students and 6 subjects) using loops, functions, dictionaries, and CSV handling to compute grades, ranks, and support flags (illustrative project scenario)"
  },
  {
    id: "python-04",
    code: "Python 04",
    category: "python-apps",
    categoryLabel: "Python App",
    isAppDev: true,
    title: "Inventory & Billing System",
    overview: "Application development project (not data analysis): stock control and invoicing app with SQLite persistence, low-stock checks, and reorder alerts.",
    businessProblem: "Prevent stockouts and billing mistakes by unifying inventory updates, invoice generation, and threshold alerts.",
    datasetStats: [
      { label: "Items", value: "3,000+" },
      { label: "Categories", value: "15+" },
      { label: "Type", value: "Application Dev" },
      { label: "Storage", value: "SQLite / Files" }
    ],
    kpis: [
      { label: "Items Tracked", value: "3,000+" },
      { label: "Categories", value: "15+" },
      { label: "Feature", value: "Reorder Alerts" }
    ],
    findings: [
      "Tracks live stock quantities and generates itemized customer invoices.",
      "Flags low-stock items and triggers reorder threshold alerts automatically."
    ],
    outcome: "Reliable Python CRUD application supporting small-business stock and invoicing workflows.",
    skills: ["OOP", "Functions", "File Handling", "SQLite", "CRUD"],
    resumeDescription: "Developed a Python Inventory & Billing System application (application development tracking 3,000+ items across 15+ categories) with OOP, file handling, and SQLite CRUD for invoicing, stock tracking, and low-stock reorder alerts (illustrative project scenario)"
  },

  /* ---------- PYTHON DATA ANALYSIS (01-04) ---------- */
  {
    id: "analysis-01",
    code: "Analysis 01",
    category: "python-analysis",
    categoryLabel: "Python Analysis",
    title: "Netflix Content & Streaming",
    overview: "Exploratory data analysis in Python examining catalog growth, movie vs TV show mix, country production patterns, maturity ratings, and genre trends.",
    businessProblem: "Understand how a streaming catalog evolved across formats, geographies, and genres over 15+ years.",
    datasetStats: [
      { label: "Titles", value: "8,800+" },
      { label: "Content Types", value: "2" },
      { label: "Countries", value: "70+" },
      { label: "Time Span", value: "15+ years" }
    ],
    kpis: [
      { label: "Titles Analyzed", value: "8,800+" },
      { label: "Countries", value: "70+" },
      { label: "Span", value: "15+ yrs" }
    ],
    findings: [
      "Maps movie versus TV show split alongside annual catalog expansion.",
      "Compares top producing countries, content ratings, and dominant genres."
    ],
    outcome: "Clean EDA notebook pairing Pandas transformations with Matplotlib and Seaborn visual storytelling.",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
    resumeDescription: "Conducted Python EDA on Netflix Content & Streaming data (8,800+ titles, 2 types, 70+ countries, 15+ years) using Pandas, NumPy, Matplotlib, and Seaborn to evaluate movie vs show mix, ratings, genres, and growth (illustrative project scenario)"
  },
  {
    id: "analysis-02",
    code: "Analysis 02",
    category: "python-analysis",
    categoryLabel: "Python Analysis",
    title: "E-commerce Customer Behaviour",
    overview: "Customer segmentation notebook using Pandas joins, aggregations, and RFM scoring to analyze repeat purchase revenue, order value, and buying frequency.",
    businessProblem: "Identify loyal customer cohorts versus at-risk buyers so marketing spend focuses on high-value segments.",
    datasetStats: [
      { label: "Transactions", value: "100,000+" },
      { label: "Customers", value: "25,000+" },
      { label: "Categories", value: "15" },
      { label: "Order Value", value: "₹5 Cr" }
    ],
    kpis: [
      { label: "Total Value", value: "₹5 Cr" },
      { label: "Repeat Revenue", value: "~55%" },
      { label: "Customers", value: "25,000+" }
    ],
    findings: [
      "Repeat customers generate approximately 55% of total revenue.",
      "RFM segmentation clarifies recency, order frequency, and average order value tiers."
    ],
    outcome: "Actionable RFM segmentation table guiding retention campaigns and personalized offers.",
    skills: ["Pandas", "GroupBy", "Merge", "RFM"],
    resumeDescription: "Performed Python E-commerce Customer Behaviour analysis on 100,000+ transactions and 25,000+ customers (₹5 crore value) using Pandas GroupBy, Merge, and RFM segmentation, finding repeat customers drive about 55% of revenue (illustrative project scenario)"
  },
  {
    id: "analysis-03",
    code: "Analysis 03",
    category: "python-analysis",
    categoryLabel: "Python Analysis",
    title: "Public Health & COVID-19 Trends",
    overview: "Multi-region time-series exploration comparing case waves, recovery trends, testing volume, and regional peaks across three years of illustrative data.",
    businessProblem: "Track how public health waves evolve over time across diverse regions to highlight peak pressure periods.",
    datasetStats: [
      { label: "Records", value: "50,000+" },
      { label: "Regions", value: "20" },
      { label: "Time Span", value: "3 years" },
      { label: "Illustrative Cases", value: "2M+" }
    ],
    kpis: [
      { label: "Cases (Illust.)", value: "2M+" },
      { label: "Regions", value: "20" },
      { label: "Time Span", value: "3 yrs" }
    ],
    findings: [
      "Visualizes wave peaks, recovery trajectories, and testing patterns across 20 regions.",
      "Highlights timing differences between regional surges over 3 years."
    ],
    outcome: "Structured time-series notebook translating dense epidemiological logs into readable comparative visuals.",
    skills: ["Time Series", "Pandas", "Seaborn"],
    resumeDescription: "Analyzed Public Health & COVID-19 time-series trends in Python across 50,000+ records, 20 regions, and 3 years (2 million+ illustrative cases) using Pandas and Seaborn to visualize cases, recoveries, testing, and regional peaks (illustrative project scenario)"
  },
  {
    id: "analysis-04",
    code: "Analysis 04",
    category: "python-analysis",
    categoryLabel: "Python Analysis",
    title: "Bike Sharing Demand",
    overview: "Hourly demand analysis engineering time and weather features to reveal commute peaks, weekday versus weekend curves, and seasonal usage shifts.",
    businessProblem: "Understand what drives hourly bike rental spikes to help fleet teams balance dock availability.",
    datasetStats: [
      { label: "Rentals", value: "100,000+" },
      { label: "Hourly Slots", value: "24" },
      { label: "Seasons", value: "4" },
      { label: "Time Span", value: "2 years" }
    ],
    kpis: [
      { label: "Rentals", value: "100,000+" },
      { label: "Hourly Slots", value: "24" },
      { label: "Seasons", value: "4" }
    ],
    findings: [
      "Reveals distinct commute peaks and weekday vs weekend demand shapes.",
      "Examines weather sensitivity and seasonal shifts via correlation analysis."
    ],
    outcome: "Feature-engineered exploratory workbook clarifying peak demand hours for operational planning.",
    skills: ["Correlation", "Feature Engineering", "Seaborn"],
    resumeDescription: "Explored Bike Sharing Demand in Python across 100,000+ rentals, 24 hourly slots, and 4 seasons over 2 years using Correlation, Feature Engineering, and Seaborn to uncover commute peaks, weather effects, and seasonality (illustrative project scenario)"
  },

  /* ---------- TABLEAU (01-04) ---------- */
  {
    id: "tableau-01",
    code: "Tableau 01",
    category: "tableau",
    categoryLabel: "Tableau",
    title: "Superstore Sales & Profitability",
    overview: "Interactive Tableau workbook combining geographic maps, calculated fields, dashboard actions, and story points to uncover loss-making subcategories.",
    businessProblem: "Pinpoint regional disparities and subcategories eroding overall retail profitability across 20+ countries.",
    datasetStats: [
      { label: "Transactions", value: "50,000+" },
      { label: "Regions", value: "4" },
      { label: "Countries", value: "20+" },
      { label: "Sales", value: "₹18 Cr" }
    ],
    kpis: [
      { label: "Sales", value: "₹18 Cr" },
      { label: "Margin", value: "13.3%" },
      { label: "Regions", value: "4" }
    ],
    findings: [
      "Surfaces loss-making subcategories hidden inside overall revenue totals.",
      "Enables interactive regional comparisons using maps and story points."
    ],
    outcome: "Guided Tableau story empowering business reviewers to step directly from global KPIs to unprofitable items.",
    skills: ["Calculated Fields", "Parameters", "Maps", "Actions", "Story Points"],
    resumeDescription: "Built a Tableau Superstore Sales & Profitability story over 50,000+ transactions across 20+ countries (₹18 crore sales, 13.3% margin) using Calculated Fields, Parameters, Maps, Actions, and Story Points to flag loss-making subcategories (illustrative project scenario)"
  },
  {
    id: "tableau-02",
    code: "Tableau 02",
    category: "tableau",
    categoryLabel: "Tableau",
    title: "Population & Demographics",
    overview: "Global demographic visualization mapping three decades of population growth, urbanization patterns, and rapid regional change across six continents.",
    businessProblem: "Turn dense multi-decade country indicators into an intuitive visual atlas for exploring demographic shifts.",
    datasetStats: [
      { label: "Countries", value: "190+" },
      { label: "Continents", value: "6" },
      { label: "Time Span", value: "30 years" },
      { label: "Population", value: "8B+" }
    ],
    kpis: [
      { label: "Population", value: "8B+" },
      { label: "Countries", value: "190+" },
      { label: "Time Span", value: "30 yrs" }
    ],
    findings: [
      "Visualizes global growth trajectories and urbanization trends by continent.",
      "Highlights countries experiencing the most rapid demographic shifts."
    ],
    outcome: "Parameter-driven world map enabling viewers to toggle regions and historical snapshots smoothly.",
    skills: ["Maps", "Parameters", "Time Series"],
    resumeDescription: "Created a Tableau Population & Demographics visualization spanning 190+ countries, 6 continents, and 30 years (8 billion+ population) with Maps, Parameters, and Time Series to compare growth and urbanization trends (illustrative project scenario)"
  },
  {
    id: "tableau-03",
    code: "Tableau 03",
    category: "tableau",
    categoryLabel: "Tableau",
    title: "Airline On-Time Performance",
    overview: "Aviation punctuality dashboard tracking delays, cancellations, carrier rankings, and airport delay hotspots across 12 months of flight records.",
    businessProblem: "Identify which airports and airlines experience recurring delays and cancellations to improve schedule reliability.",
    datasetStats: [
      { label: "Flights", value: "100,000+" },
      { label: "Airlines", value: "15" },
      { label: "Airports", value: "50+" },
      { label: "Duration", value: "12 months" }
    ],
    kpis: [
      { label: "Avg Delay", value: "18 min" },
      { label: "Airlines", value: "15" },
      { label: "Airports", value: "50+" }
    ],
    findings: [
      "Surfaces airport delay hotspots alongside carrier punctuality comparisons.",
      "Links cancellation patterns with airline and geographic views."
    ],
    outcome: "Geo-mapped Tableau dashboard translating flight logs into actionable punctuality insights.",
    skills: ["Calculated Fields", "Geo Maps", "Actions"],
    resumeDescription: "Designed a Tableau Airline On-Time Performance dashboard covering 100,000+ flights, 15 airlines, and 50+ airports over 12 months (18 min avg delay) using Calculated Fields, Geo Maps, and Actions to highlight cancellations and delay hotspots (illustrative project scenario)"
  },
  {
    id: "tableau-04",
    code: "Tableau 04",
    category: "tableau",
    categoryLabel: "Tableau",
    title: "Education Performance & Equity",
    overview: "Multi-year school equity dashboard comparing public versus private outcomes, spending levels, attendance, and pass rates across 20 regions.",
    businessProblem: "Examine how institutional resources and attendance relate to educational outcomes across diverse regions.",
    datasetStats: [
      { label: "School Records", value: "5,000+" },
      { label: "Institutions", value: "500+" },
      { label: "Regions", value: "20" },
      { label: "Time Span", value: "5 years" }
    ],
    kpis: [
      { label: "Attendance", value: "84%" },
      { label: "Institutions", value: "500+" },
      { label: "Regions", value: "20" }
    ],
    findings: [
      "Compares public versus private school outcomes across 20 regions.",
      "Plots spending levels alongside attendance and pass rate indicators."
    ],
    outcome: "Accessible Tableau dashboard equipping reviewers with parameter-driven equity comparisons.",
    skills: ["Maps", "Parameters", "Dashboards"],
    resumeDescription: "Developed a Tableau Education Performance & Equity dashboard for 5,000+ school records, 500+ institutions, and 20 regions over 5 years (84% attendance) using Maps and Parameters to compare public vs private outcomes and pass rates (illustrative project scenario)"
  },

  /* ---------- MACHINE LEARNING (01-04) — ALL METRICS ARE TARGETS ---------- */
  {
    id: "ml-01",
    code: "ML 01",
    category: "ml",
    categoryLabel: "Machine Learning",
    isML: true,
    title: "Customer Churn Prediction",
    overview: "Classification workflow blueprint comparing Logistic Regression, Decision Tree, and Random Forest to flag customers likely to churn. All metrics listed are target benchmarks, not measured results.",
    businessProblem: "Anticipate at-risk customer accounts early so retention teams can intervene proactively.",
    datasetStats: [
      { label: "Records", value: "7,000+" },
      { label: "Attributes", value: "20+" },
      { label: "Task", value: "Classification" },
      { label: "Models", value: "3 algorithms" }
    ],
    kpis: [
      { label: "Target Accuracy", value: "85%" },
      { label: "Target F1", value: "0.80" },
      { label: "Records", value: "7,000+" }
    ],
    models: ["Logistic Regression", "Decision Tree", "Random Forest"],
    findings: [
      "Benchmark design compares linear baseline vs tree-based ensembles.",
      "Evaluated strictly against target accuracy (85%) and target F1 (0.80) goals."
    ],
    outcome: "Repeatable Scikit-learn classification blueprint structured for churn scoring and evaluation.",
    skills: ["Scikit-learn", "Classification Metrics", "Logistic Regression", "Decision Tree", "Random Forest"],
    resumeDescription: "Designed a Customer Churn Prediction ML workflow (7,000+ records, 20+ attributes) comparing Logistic Regression, Decision Tree, and Random Forest with Scikit-learn against target accuracy 85% and target F1 0.80 (illustrative project scenario)"
  },
  {
    id: "ml-02",
    code: "ML 02",
    category: "ml",
    categoryLabel: "Machine Learning",
    isML: true,
    title: "House Price Prediction",
    overview: "Regression modeling blueprint estimating residential property prices across five locations. All metrics listed are target benchmarks, not measured results.",
    businessProblem: "Provide consistent price estimates from property features to support valuation benchmarking.",
    datasetStats: [
      { label: "Records", value: "20,000+" },
      { label: "Attributes", value: "10+" },
      { label: "Locations", value: "5" },
      { label: "Task", value: "Regression" }
    ],
    kpis: [
      { label: "Target R²", value: "0.85" },
      { label: "Target MAE", value: "₹8 lakh" },
      { label: "Locations", value: "5" }
    ],
    models: ["Linear Regression", "Decision Tree", "Random Forest"],
    findings: [
      "Compares Linear Regression, Decision Tree, and Random Forest estimators.",
      "Tracked against target R² (0.85) and target MAE (₹8 lakh) benchmarks."
    ],
    outcome: "Structured regression evaluation pipeline balancing interpretability with error metrics (MAE, RMSE, R²).",
    skills: ["MAE", "RMSE", "R²", "Linear Regression", "Decision Tree", "Random Forest"],
    resumeDescription: "Outlined a House Price Prediction regression workflow (20,000+ records, 10+ attributes, 5 locations) comparing Linear Regression, Decision Tree, and Random Forest toward target R² 0.85 and target MAE ₹8 lakh (illustrative project scenario)"
  },
  {
    id: "ml-03",
    code: "ML 03",
    category: "ml",
    categoryLabel: "Machine Learning",
    isML: true,
    title: "Loan Default Prediction",
    overview: "Credit-risk classification blueprint focused on catching potential defaults with confusion matrix, precision, and recall tracking. All metrics are target benchmarks.",
    businessProblem: "Prioritize recall on risky loan applications while maintaining balanced decision thresholds.",
    datasetStats: [
      { label: "Applications", value: "50,000+" },
      { label: "Attributes", value: "15+" },
      { label: "Task", value: "Classification" },
      { label: "Models", value: "3 algorithms" }
    ],
    kpis: [
      { label: "Target ROC-AUC", value: "0.85" },
      { label: "Target Recall", value: "75%" },
      { label: "Applications", value: "50,000+" }
    ],
    models: ["Logistic Regression", "Decision Tree", "Random Forest"],
    findings: [
      "Emphasizes recall and confusion-matrix trade-offs for credit risk screening.",
      "Structured around target ROC-AUC (0.85) and target recall (75%) goals."
    ],
    outcome: "Risk-scoring model evaluation plan clarifying precision vs recall trade-offs across three classifiers.",
    skills: ["Confusion Matrix", "Precision", "Recall", "Logistic Regression", "Decision Tree", "Random Forest"],
    resumeDescription: "Planned a Loan Default Prediction classification workflow (50,000+ applications, 15+ attributes) evaluating Logistic Regression, Decision Tree, and Random Forest using confusion matrix, precision, and recall toward target ROC-AUC 0.85 and target recall 75% (illustrative project scenario)"
  },
  {
    id: "ml-04",
    code: "ML 04",
    category: "ml",
    categoryLabel: "Machine Learning",
    isML: true,
    title: "Student Performance Prediction",
    overview: "Educational regression workflow engineering student features to estimate exam marks. All metrics listed are target benchmarks, not measured results.",
    businessProblem: "Estimate expected academic scores early to highlight learners who may benefit from timely intervention.",
    datasetStats: [
      { label: "Records", value: "10,000+" },
      { label: "Attributes", value: "12+" },
      { label: "Task", value: "Regression" },
      { label: "Models", value: "3 algorithms" }
    ],
    kpis: [
      { label: "Target R²", value: "0.82" },
      { label: "Target MAE", value: "5 marks" },
      { label: "Records", value: "10,000+" }
    ],
    models: ["Linear Regression", "Decision Tree", "Random Forest"],
    findings: [
      "Pairs feature engineering with comparative regression modeling.",
      "Benchmark targets set at target R² (0.82) and target MAE (5 marks)."
    ],
    outcome: "Transparent regression pipeline documenting feature design and target error evaluation criteria.",
    skills: ["Regression", "Feature Engineering", "Linear Regression", "Decision Tree", "Random Forest"],
    resumeDescription: "Scoped a Student Performance Prediction regression pipeline (10,000+ records, 12+ attributes) combining feature engineering with Linear Regression, Decision Tree, and Random Forest toward target R² 0.82 and target MAE 5 marks (illustrative project scenario)"
  }
];

/**
 * Category Chart.js Datasets — STRICTLY from the figures above (no invented data!)
 */
const CATEGORY_CHARTS = [
  {
    id: "excel",
    title: "Excel — Record Volume",
    subtitle: "Illustrative rows/entities per workbook",
    unit: "records",
    color: "#34E5A4",
    labels: ["Excel 01\nRetail Txns", "Excel 02\nEmployees", "Excel 03\nFinance Txns", "Excel 04\nStudents"],
    values: [25000, 5000, 12000, 3500],
    type: "bar"
  },
  {
    id: "sql",
    title: "SQL — Primary Table Rows",
    subtitle: "Illustrative record scale per database",
    unit: "rows",
    color: "#22D3EE",
    labels: ["SQL 01\nOrders", "SQL 02\nAppointments", "SQL 03\nApplications", "SQL 04\nEmployees"],
    values: [250000, 100000, 75000, 15000],
    type: "bar"
  },
  {
    id: "powerbi",
    title: "Power BI — Headline Rates (%)",
    subtitle: "Illustrative KPI percentages per report",
    unit: "%",
    color: "#FFC857",
    labels: ["PBI 01\nMargin", "PBI 02\nReadmission", "PBI 03\nAttrition", "PBI 04\nUtilization"],
    values: [13.3, 11.2, 15.8, 95],
    type: "bar"
  },
  {
    id: "python-apps",
    title: "Python Apps — Records Managed",
    subtitle: "App dev (not analysis) · illustrative scale",
    unit: "records",
    color: "#7C5CFF",
    labels: ["Py 01\nBooks", "Py 02\nProfiles", "Py 03\nStudents", "Py 04\nItems"],
    values: [2000, 1000, 5000, 3000],
    type: "bar"
  },
  {
    id: "python-analysis",
    title: "Python Analysis — Dataset Size",
    subtitle: "Illustrative records analyzed per study",
    unit: "records",
    color: "#60A5FA",
    labels: ["An 01\nTitles", "An 02\nTxns", "An 03\nRecords", "An 04\nRentals"],
    values: [8800, 100000, 50000, 100000],
    type: "bar"
  },
  {
    id: "tableau",
    title: "Tableau — Record Scale",
    subtitle: "Illustrative · Tab 02: 190+ countries (8B+ pop.)",
    unit: "records",
    color: "#FF6B8B",
    labels: ["Tab 01\nSuperstore Txns", "Tab 03\nFlights", "Tab 04\nSchool Records"],
    values: [50000, 100000, 5000],
    type: "bar"
  },
  {
    id: "ml",
    title: "ML — Target Metrics (0–100)",
    subtitle: "Target goals only, not measured results",
    unit: "target",
    color: "#E879F9",
    labels: ["ML 01\nTarget Acc%", "ML 01\nTarget F1×100", "ML 02\nTarget R²×100", "ML 03\nTarget AUC×100", "ML 03\nTarget Rec%", "ML 04\nTarget R²×100"],
    values: [85, 80, 85, 85, 75, 82],
    type: "bar"
  }
];
