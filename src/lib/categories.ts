export const CATEGORY_MAP: Record<string, string> = {
    // Engineering
    "Software Engineer": "Engineering",
    "Senior Software Engineer": "Engineering",
    "Staff Engineer": "Engineering",
    "Frontend Developer": "Engineering",
    "Backend Developer": "Engineering",
    "Full Stack Developer": "Engineering",
    "DevOps Engineer": "Engineering",
    "Data Engineer": "Engineering",
    "ML Engineer": "Engineering",
    "Mobile Developer": "Engineering",
    "iOS Developer": "Engineering",
    "Android Developer": "Engineering",
    "Cloud Architect": "Engineering",
    "SRE": "Engineering",
    "QA Engineer": "Engineering",
    "Engineering Manager": "Engineering",
    "VP Engineering": "Engineering",
    "CTO": "Engineering",

    // Product
    "Product Manager": "Product",
    "Senior Product Manager": "Product",
    "Director of Product": "Product",
    "VP Product": "Product",
    "CPO": "Product",
    "Product Analyst": "Product",

    // Design
    "UX Designer": "Design",
    "UI Designer": "Design",
    "Product Designer": "Design",
    "Design Lead": "Design",
    "Creative Director": "Design",
    "UX Researcher": "Design",
    "Visual Designer": "Design",

    // Business / Marketing
    "Marketing Manager": "Business & Marketing",
    "Growth Manager": "Business & Marketing",
    "Content Strategist": "Business & Marketing",
    "Brand Manager": "Business & Marketing",
    "Digital Marketing Manager": "Business & Marketing",
    "CMO": "Business & Marketing",
    "Business Development Manager": "Business & Marketing",
    "Sales Manager": "Business & Marketing",
    "Account Executive": "Business & Marketing",
    "VP Sales": "Business & Marketing",

    // Founders / Leadership
    "CEO": "Founders & Leadership",
    "Co-Founder": "Founders & Leadership",
    "Founder": "Founders & Leadership",
    "Managing Director": "Founders & Leadership",
    "COO": "Founders & Leadership",

    // Data & Analytics
    "Data Scientist": "Data & Analytics",
    "Data Analyst": "Data & Analytics",
    "Business Analyst": "Data & Analytics",
    "Analytics Manager": "Data & Analytics",

    // Finance
    "CFO": "Finance",
    "Financial Analyst": "Finance",
    "Investment Analyst": "Finance",
    "VC Partner": "Finance",
    "Angel Investor": "Finance",

    // HR / People
    "HR Manager": "People & HR",
    "Recruiter": "People & HR",
    "Talent Acquisition": "People & HR",
    "People Operations": "People & HR",

    // Consulting
    "Management Consultant": "Consulting",
    "Strategy Consultant": "Consulting",
    "Principal Consultant": "Consulting",
};

export function getCategory(title: string): string {
    return CATEGORY_MAP[title] || "Other";
}

export const CATEGORY_COLORS: Record<string, string> = {
    "Engineering": "#06b6d4",        // cyan
    "Product": "#8b5cf6",            // violet
    "Design": "#f43f5e",             // rose
    "Business & Marketing": "#f59e0b", // amber
    "Founders & Leadership": "#10b981", // emerald
    "Data & Analytics": "#3b82f6",   // blue
    "Finance": "#6366f1",            // indigo
    "People & HR": "#ec4899",        // pink
    "Consulting": "#14b8a6",         // teal
    "Other": "#94a3b8",              // slate
};

export const ALL_CATEGORIES = Object.keys(CATEGORY_COLORS);
