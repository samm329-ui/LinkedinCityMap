import { Profile } from "./types";

export const USER_CITY = "Bengaluru";

export const DUMMY_PROFILES: Profile[] = [
    // Bengaluru (8)
    { id: "1", name: "Arjun Mehta", linkedin: "https://www.linkedin.com/in/arjun-mehta/", title: "Senior Software Engineer", city: "Bengaluru", category: "Engineering" },
    { id: "2", name: "Priya Sharma", linkedin: "https://www.linkedin.com/in/priya-sharma/", title: "Product Manager", city: "Bengaluru", category: "Product" },
    { id: "3", name: "Rahul Iyer", linkedin: "https://www.linkedin.com/in/rahul-iyer/", title: "UX Designer", city: "Bengaluru", category: "Design" },
    { id: "4", name: "Sneha Reddy", linkedin: "https://www.linkedin.com/in/sneha-reddy/", title: "Data Scientist", city: "Bengaluru", category: "Data & Analytics" },
    { id: "5", name: "Karthik Nair", linkedin: "https://www.linkedin.com/in/karthik-nair/", title: "DevOps Engineer", city: "Bengaluru", category: "Engineering" },
    { id: "6", name: "Ananya Gupta", linkedin: "https://www.linkedin.com/in/ananya-gupta/", title: "ML Engineer", city: "Bengaluru", category: "Engineering" },
    { id: "7", name: "Vikram Joshi", linkedin: "https://www.linkedin.com/in/vikram-joshi/", title: "Co-Founder", city: "Bengaluru", category: "Founders & Leadership" },
    { id: "8", name: "Deepa Krishnan", linkedin: "https://www.linkedin.com/in/deepa-krishnan/", title: "Engineering Manager", city: "Bengaluru", category: "Engineering" },

    // Mumbai (5)
    { id: "9", name: "Rohan Patel", linkedin: "https://www.linkedin.com/in/rohan-patel/", title: "Founder", city: "Mumbai", category: "Founders & Leadership" },
    { id: "10", name: "Neha Desai", linkedin: "https://www.linkedin.com/in/neha-desai/", title: "Marketing Manager", city: "Mumbai", category: "Business & Marketing" },
    { id: "11", name: "Aditya Kapoor", linkedin: "https://www.linkedin.com/in/aditya-kapoor/", title: "Investment Analyst", city: "Mumbai", category: "Finance" },
    { id: "12", name: "Meera Bhat", linkedin: "https://www.linkedin.com/in/meera-bhat/", title: "Product Designer", city: "Mumbai", category: "Design" },
    { id: "13", name: "Sanjay Kulkarni", linkedin: "https://www.linkedin.com/in/sanjay-kulkarni/", title: "VP Sales", city: "Mumbai", category: "Business & Marketing" },

    // Delhi (4)
    { id: "14", name: "Amit Saxena", linkedin: "https://www.linkedin.com/in/amit-saxena/", title: "CEO", city: "Delhi", category: "Founders & Leadership" },
    { id: "15", name: "Pooja Verma", linkedin: "https://www.linkedin.com/in/pooja-verma/", title: "HR Manager", city: "Delhi", category: "People & HR" },
    { id: "16", name: "Rajesh Kumar", linkedin: "https://www.linkedin.com/in/rajesh-kumar/", title: "Management Consultant", city: "Delhi", category: "Consulting" },
    { id: "17", name: "Shreya Agarwal", linkedin: "https://www.linkedin.com/in/shreya-agarwal/", title: "Frontend Developer", city: "Delhi", category: "Engineering" },

    // Hyderabad (3)
    { id: "18", name: "Suresh Rao", linkedin: "https://www.linkedin.com/in/suresh-rao/", title: "Cloud Architect", city: "Hyderabad", category: "Engineering" },
    { id: "19", name: "Lavanya Reddy", linkedin: "https://www.linkedin.com/in/lavanya-reddy/", title: "Data Analyst", city: "Hyderabad", category: "Data & Analytics" },
    { id: "20", name: "Pranav Goud", linkedin: "https://www.linkedin.com/in/pranav-goud/", title: "Full Stack Developer", city: "Hyderabad", category: "Engineering" },

    // San Francisco (6)
    { id: "21", name: "Michael Chen", linkedin: "https://www.linkedin.com/in/michael-chen/", title: "Staff Engineer", city: "San Francisco", category: "Engineering" },
    { id: "22", name: "Sarah Kim", linkedin: "https://www.linkedin.com/in/sarah-kim/", title: "Product Manager", city: "San Francisco", category: "Product" },
    { id: "23", name: "David Park", linkedin: "https://www.linkedin.com/in/david-park/", title: "VC Partner", city: "San Francisco", category: "Finance" },
    { id: "24", name: "Emily Rodriguez", linkedin: "https://www.linkedin.com/in/emily-rodriguez/", title: "Design Lead", city: "San Francisco", category: "Design" },
    { id: "25", name: "James Liu", linkedin: "https://www.linkedin.com/in/james-liu/", title: "Co-Founder", city: "San Francisco", category: "Founders & Leadership" },
    { id: "26", name: "Lisa Wang", linkedin: "https://www.linkedin.com/in/lisa-wang/", title: "Growth Manager", city: "San Francisco", category: "Business & Marketing" },

    // New York (5)
    { id: "27", name: "Alex Thompson", linkedin: "https://www.linkedin.com/in/alex-thompson/", title: "Financial Analyst", city: "New York", category: "Finance" },
    { id: "28", name: "Rachel Green", linkedin: "https://www.linkedin.com/in/rachel-green/", title: "Brand Manager", city: "New York", category: "Business & Marketing" },
    { id: "29", name: "Chris Martinez", linkedin: "https://www.linkedin.com/in/chris-martinez/", title: "Senior Software Engineer", city: "New York", category: "Engineering" },
    { id: "30", name: "Jordan Lee", linkedin: "https://www.linkedin.com/in/jordan-lee/", title: "Creative Director", city: "New York", category: "Design" },
    { id: "31", name: "Taylor Swift", linkedin: "https://www.linkedin.com/in/taylor-swift-pm/", title: "Senior Product Manager", city: "New York", category: "Product" },

    // London (5)
    { id: "32", name: "Oliver Wright", linkedin: "https://www.linkedin.com/in/oliver-wright/", title: "Managing Director", city: "London", category: "Founders & Leadership" },
    { id: "33", name: "Emma Clarke", linkedin: "https://www.linkedin.com/in/emma-clarke/", title: "Strategy Consultant", city: "London", category: "Consulting" },
    { id: "34", name: "Harry Patel", linkedin: "https://www.linkedin.com/in/harry-patel/", title: "Backend Developer", city: "London", category: "Engineering" },
    { id: "35", name: "Sophia Bennett", linkedin: "https://www.linkedin.com/in/sophia-bennett/", title: "Recruiter", city: "London", category: "People & HR" },
    { id: "36", name: "William Jones", linkedin: "https://www.linkedin.com/in/william-jones/", title: "Angel Investor", city: "London", category: "Finance" },

    // Singapore (4)
    { id: "37", name: "Wei Lin Tan", linkedin: "https://www.linkedin.com/in/wei-lin-tan/", title: "Senior Software Engineer", city: "Singapore", category: "Engineering" },
    { id: "38", name: "Priscilla Lim", linkedin: "https://www.linkedin.com/in/priscilla-lim/", title: "Product Manager", city: "Singapore", category: "Product" },
    { id: "39", name: "Jason Ng", linkedin: "https://www.linkedin.com/in/jason-ng/", title: "CEO", city: "Singapore", category: "Founders & Leadership" },
    { id: "40", name: "Michelle Teo", linkedin: "https://www.linkedin.com/in/michelle-teo/", title: "UX Designer", city: "Singapore", category: "Design" },

    // Dubai (3)
    { id: "41", name: "Ahmed Al-Rashid", linkedin: "https://www.linkedin.com/in/ahmed-al-rashid/", title: "Business Development Manager", city: "Dubai", category: "Business & Marketing" },
    { id: "42", name: "Fatima Hassan", linkedin: "https://www.linkedin.com/in/fatima-hassan/", title: "Founder", city: "Dubai", category: "Founders & Leadership" },
    { id: "43", name: "Omar Khalil", linkedin: "https://www.linkedin.com/in/omar-khalil/", title: "Data Engineer", city: "Dubai", category: "Engineering" },

    // Tokyo (3)
    { id: "44", name: "Yuki Tanaka", linkedin: "https://www.linkedin.com/in/yuki-tanaka/", title: "Mobile Developer", city: "Tokyo", category: "Engineering" },
    { id: "45", name: "Kenji Watanabe", linkedin: "https://www.linkedin.com/in/kenji-watanabe/", title: "Product Designer", city: "Tokyo", category: "Design" },
    { id: "46", name: "Sakura Yamamoto", linkedin: "https://www.linkedin.com/in/sakura-yamamoto/", title: "Data Scientist", city: "Tokyo", category: "Data & Analytics" },

    // Berlin (3)
    { id: "47", name: "Max Mueller", linkedin: "https://www.linkedin.com/in/max-mueller/", title: "Full Stack Developer", city: "Berlin", category: "Engineering" },
    { id: "48", name: "Anna Schmidt", linkedin: "https://www.linkedin.com/in/anna-schmidt/", title: "UX Researcher", city: "Berlin", category: "Design" },
    { id: "49", name: "Lukas Weber", linkedin: "https://www.linkedin.com/in/lukas-weber/", title: "Co-Founder", city: "Berlin", category: "Founders & Leadership" },

    // Sydney (3)
    { id: "50", name: "Liam O'Brien", linkedin: "https://www.linkedin.com/in/liam-obrien/", title: "DevOps Engineer", city: "Sydney", category: "Engineering" },
    { id: "51", name: "Chloe Wilson", linkedin: "https://www.linkedin.com/in/chloe-wilson/", title: "Marketing Manager", city: "Sydney", category: "Business & Marketing" },
    { id: "52", name: "Nathan Brown", linkedin: "https://www.linkedin.com/in/nathan-brown/", title: "Software Engineer", city: "Sydney", category: "Engineering" },

    // Toronto (3)
    { id: "53", name: "Maya Singh", linkedin: "https://www.linkedin.com/in/maya-singh/", title: "Product Manager", city: "Toronto", category: "Product" },
    { id: "54", name: "Ethan Tremblay", linkedin: "https://www.linkedin.com/in/ethan-tremblay/", title: "Backend Developer", city: "Toronto", category: "Engineering" },
    { id: "55", name: "Ava Patel", linkedin: "https://www.linkedin.com/in/ava-patel/", title: "Business Analyst", city: "Toronto", category: "Data & Analytics" },

    // Seoul (2)
    { id: "56", name: "Joon Park", linkedin: "https://www.linkedin.com/in/joon-park/", title: "ML Engineer", city: "Seoul", category: "Engineering" },
    { id: "57", name: "Soo-Yeon Kim", linkedin: "https://www.linkedin.com/in/soo-yeon-kim/", title: "Visual Designer", city: "Seoul", category: "Design" },

    // Lagos (2)
    { id: "58", name: "Chidi Okafor", linkedin: "https://www.linkedin.com/in/chidi-okafor/", title: "Founder", city: "Lagos", category: "Founders & Leadership" },
    { id: "59", name: "Amina Bello", linkedin: "https://www.linkedin.com/in/amina-bello/", title: "Software Engineer", city: "Lagos", category: "Engineering" },

    // São Paulo (2)
    { id: "60", name: "Lucas Silva", linkedin: "https://www.linkedin.com/in/lucas-silva/", title: "Full Stack Developer", city: "São Paulo", category: "Engineering" },
    { id: "61", name: "Beatriz Costa", linkedin: "https://www.linkedin.com/in/beatriz-costa/", title: "Product Manager", city: "São Paulo", category: "Product" },

    // Paris (2)
    { id: "62", name: "Pierre Dubois", linkedin: "https://www.linkedin.com/in/pierre-dubois/", title: "Strategy Consultant", city: "Paris", category: "Consulting" },
    { id: "63", name: "Camille Martin", linkedin: "https://www.linkedin.com/in/camille-martin/", title: "UI Designer", city: "Paris", category: "Design" },

    // Austin (2)
    { id: "64", name: "Jake Williams", linkedin: "https://www.linkedin.com/in/jake-williams/", title: "iOS Developer", city: "Austin", category: "Engineering" },
    { id: "65", name: "Megan Taylor", linkedin: "https://www.linkedin.com/in/megan-taylor/", title: "Content Strategist", city: "Austin", category: "Business & Marketing" },

    // Seattle (2)
    { id: "66", name: "Ryan Cooper", linkedin: "https://www.linkedin.com/in/ryan-cooper/", title: "Cloud Architect", city: "Seattle", category: "Engineering" },
    { id: "67", name: "Jennifer Chang", linkedin: "https://www.linkedin.com/in/jennifer-chang/", title: "Senior Product Manager", city: "Seattle", category: "Product" },

    // Nairobi (2)
    { id: "68", name: "Grace Wanjiku", linkedin: "https://www.linkedin.com/in/grace-wanjiku/", title: "Android Developer", city: "Nairobi", category: "Engineering" },
    { id: "69", name: "Daniel Otieno", linkedin: "https://www.linkedin.com/in/daniel-otieno/", title: "Founder", city: "Nairobi", category: "Founders & Leadership" },

    // Amsterdam (2)
    { id: "70", name: "Jan de Vries", linkedin: "https://www.linkedin.com/in/jan-de-vries/", title: "Data Engineer", city: "Amsterdam", category: "Engineering" },
    { id: "71", name: "Sophie van Berg", linkedin: "https://www.linkedin.com/in/sophie-van-berg/", title: "Growth Manager", city: "Amsterdam", category: "Business & Marketing" },

    // Hong Kong (2)
    { id: "72", name: "Kevin Leung", linkedin: "https://www.linkedin.com/in/kevin-leung/", title: "Investment Analyst", city: "Hong Kong", category: "Finance" },
    { id: "73", name: "Vivian Chan", linkedin: "https://www.linkedin.com/in/vivian-chan/", title: "Account Executive", city: "Hong Kong", category: "Business & Marketing" },

    // Cape Town (1)
    { id: "74", name: "Thabo Ndlovu", linkedin: "https://www.linkedin.com/in/thabo-ndlovu/", title: "Frontend Developer", city: "Cape Town", category: "Engineering" },

    // Pune (2)
    { id: "75", name: "Ruchi Jain", linkedin: "https://www.linkedin.com/in/ruchi-jain/", title: "QA Engineer", city: "Pune", category: "Engineering" },
    { id: "76", name: "Manish Tiwari", linkedin: "https://www.linkedin.com/in/manish-tiwari/", title: "SRE", city: "Pune", category: "Engineering" },

    // Buenos Aires (1)
    { id: "77", name: "Mateo Fernandez", linkedin: "https://www.linkedin.com/in/mateo-fernandez/", title: "Backend Developer", city: "Buenos Aires", category: "Engineering" },

    // Bangkok (1)
    { id: "78", name: "Nattapong Siri", linkedin: "https://www.linkedin.com/in/nattapong-siri/", title: "Digital Marketing Manager", city: "Bangkok", category: "Business & Marketing" },

    // Mexico City (1)
    { id: "79", name: "Carlos Ramirez", linkedin: "https://www.linkedin.com/in/carlos-ramirez/", title: "Software Engineer", city: "Mexico City", category: "Engineering" },

    // Dublin (1)
    { id: "80", name: "Sean Murphy", linkedin: "https://www.linkedin.com/in/sean-murphy/", title: "Principal Consultant", city: "Dublin", category: "Consulting" },

    // Lisbon (1)
    { id: "81", name: "Ana Oliveira", linkedin: "https://www.linkedin.com/in/ana-oliveira/", title: "Product Designer", city: "Lisbon", category: "Design" },

    // Chennai (2)
    { id: "82", name: "Ganesh Raman", linkedin: "https://www.linkedin.com/in/ganesh-raman/", title: "VP Engineering", city: "Chennai", category: "Engineering" },
    { id: "83", name: "Divya Sundar", linkedin: "https://www.linkedin.com/in/divya-sundar/", title: "Talent Acquisition", city: "Chennai", category: "People & HR" },

    // Shanghai (1)
    { id: "84", name: "Zhang Wei", linkedin: "https://www.linkedin.com/in/zhang-wei/", title: "CTO", city: "Shanghai", category: "Engineering" },

    // Bogotá (1)
    { id: "85", name: "Sofia Herrera", linkedin: "https://www.linkedin.com/in/sofia-herrera/", title: "UX Designer", city: "Bogotá", category: "Design" },
];
