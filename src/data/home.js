import * as img from "@/data/images";

export const hero = {
  eyebrow: "TRUSTED BY 10,000+ PROPERTY BUYERS",
  headingLine1: "India\u2019s",
  headingLine2: { accent: "#1", rest: " Real Estate Partner" },
  paragraph:
    "We don't just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.",
  tabs: ["Buy", "Rent", "AI"],
  types: ["Resendential"], // spelling kept as in the Figma file
  whereLabel: "Where",
  wherePlaceholder: "Search by location, project, builder, PIN code, or ask AI...",
  button: "Browse Properties",
  slides: img.heroImages,
};

export const trusted = {
  stripImage: img.trustedDevelopersStrip,
  note: "Our Trusted Developers",
  more: "& 50+ More",
};

export const featured = {
  eyebrow: "Feature Projects",
  title: "Featured Project in Gurgaon",
  sub: "Curated  opportunities  matching your search.",
  viewAll: "View All Projects",
  tabs: ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"],
  projects: [
    { tag: "Luxury", title: "Samsara Vilasa 2.0", location: "Sector 63, Gurgaon", price: "\u20B9 4.97 Cr*", bhk: "3,4 BHK", procession: "Procession: Dec 2027", score: "Increment Score : 9.2/10", image: img.projectImages[0] },
    { tag: "New Launch", title: "Ace The Nest Noida", location: "Sector 22A, Greater Noida", price: "\u20B9 55 Lakhs*", bhk: "1 BHK residences", procession: "Procession: Dec 2026", score: "Increment Score : 9.5/10", image: img.projectImages[1] },
    { tag: "Premium", title: "M3M Capital Gurgaon", location: "Sector 113, Gurugram", price: "\u20B9 2.93 Cr*", bhk: "2,4 BHK residences", procession: "Procession: Dec 2026", score: "Increment Score : 9.8/10", image: img.projectImages[2] },
    { tag: "High ROI", title: "Emaar Urban Oasis", location: "Sector 71, Gurgaon", price: "\u20B9 4 Cr*", bhk: "3,4 BHK residences", procession: "Procession: Dec 2027", score: "Increment Score : 9.5/10", image: img.projectImages[3] },
  ],
};

export const markets = {
  eyebrow: "Explore Market",
  title: "Fastest Growing Real Estate Markets in India",
  text: "Explore high potential cities driving India\u2019s real estate growth and investment returns.",
  cities: [
    { name: "Gurgaon", avg: "\u20B9 16,500/ sq. ft.", image: img.cityImages[0] },
    { name: "Noida", avg: "\u20B9 6,250/ sq. ft.", image: img.cityImages[1] },
    { name: "Pune", avg: "\u20B9 9,200/ sq. ft.", image: img.cityImages[2] },
    { name: "Mumbai", avg: "\u20B9 27,000/ sq. ft.", image: img.cityImages[3] },
    { name: "Bangalore", avg: "\u20B9 11,000/ sq. ft.", image: img.cityImages[4] },
  ],
};

export const insights = {
  eyebrow: "Market Intelligence",
  title: "Insights That Move Markets",
  text: "Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate.",
  items: [
    { tag: "Market Insights", title: "Regional Plan 2041: A New Era for NCR", text: "Featured by United News of India...", source: "The Economic Times", image: img.insightImages[0] },
    { tag: "Market Insights", title: "What Really Determines Real Estate Returns Today", text: "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.", source: "The Economic Times", image: img.insightImages[1] },
    { tag: "Market Insights", title: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%", text: "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment destinations.", source: "The Economic Times", image: img.insightImages[2] },
    { tag: "Market Insights", title: "North Chennai's New Momentum", text: "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.", source: "The Economic Times", image: img.insightImages[3] },
  ],
};

export const awards = {
  eyebrow: "AWARD &  RECOGNITION",
  title: "A Decade of Trust. A Legacy of Excellence.",
  text: "Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards.",
  cta: "Click here To View All",
  items: [
    { tag: "Award", title: "Excellent Iconic Real Estate Consultancy", text: "Awarded at ET Now Business Conclave & Awards", source: "Economic Times", image: img.awardImages[0] },
    { tag: "Award", title: "Excellence in Real Estate Consultancy (2025)", text: "Awarded in ET Leadership Excellence Awards (North)", source: "Media Coverage", image: img.awardImages[1] },
    { tag: "Award", title: "Emerging Proptech Brand of the Year", text: "Awarded at ET Young Industry Leaders Awards 2025", source: "Economic Times", image: img.awardImages[2], rotate: 90 },
    { tag: "Media Coverage", title: "Excellence in Real Estate Advisory Services (2024)", text: "Awarded in Times Realty & Infrastructure Conclave", source: "Economic Times", image: img.awardImages[3] },
  ],
};

export const consultation = {
  eyebrow: "YOUR JOURNEY START HERE",
  title: "Schedule a Free Consultation",
  text: "A home is more than just a place, it's where your story begins. We're here to listen, guide, and make your dream home a reality, step by step.",
  cta: "Contact Us",
  bg: img.consultationBg,
};

export const why = {
  eyebrow: "WHY INVESTOXPERT",
  title: "Why Thousands Trust InvestoXpert",
  text: "Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence.",
  link: "Know more about us",
  cards: [
    { icon: "shield", tint: "pink", title: "Verified Network", text: "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects." },
    { icon: "rupee", tint: "green", title: "Strategic Advisory", text: "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans." },
    { icon: "chart", tint: "blue", title: "Research-Led Insights", text: "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance" },
    { icon: "handHeart", tint: "yellow", title: "End-to-End Assistance", text: "From property selection to post-sales support, we stay with you throughout your investment journey." },
  ],
};

export const presence = {
  eyebrow: "OUR PRESENCE",
  title: "Across Cities. United by Expertise.",
  text: "Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.",
  offices: [
    { type: "Head Office", city: "Noida HQ", address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305", image: img.officeImages[0] },
    { type: "Experience Centre", city: "Gurgaon", address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018", image: img.officeImages[1] },
    { type: "Experience Centre", city: "Dubai", address: "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE", image: img.officeImages[2] },
    { type: "Experience Centre", city: "Mumbai (Thane West)", address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607", image: img.officeImages[3] },
    { type: "Head Office", city: "Pune", address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045", image: img.officeImages[4] },
    { type: "Head Office", city: "Bangalore", address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043", image: img.officeImages[5] },
    { type: "Head Office", city: "Hyderabad", address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072", image: img.officeImages[6] },
    { type: "Head Office", city: "Kolkata", address: "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156", image: img.officeImages[7] },
  ],
  hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  phone: "+91 98800 83870",
  email: "info@investoxpert.com",
  stats: [
    { icon: "building", value: "8", title: "Experience Centres", text: "Across India's key markets" },
    { icon: "users", value: "200+", title: "Investment Advisors", text: "Certified real estate experts" },
    { icon: "handshake", value: "5,000+", title: "Client Meetings", text: "Successful consultations" },
    { icon: "pin", title: "Pan India Presence", text: "Strong footprint. Local expertise. National reach." },
  ],
};

export const stories = {
  eyebrow: "VIDEO TESTIMONIALS",
  title: "Their Stories Say It Best",
  text: "Hear from the families and investors who trusted us with one of life's most important decisions.",
  link: "Watch All Stories",
  main: {
    quote: "\u201CBuying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.\u201D",
    author: "Rahul & Nisha Malhotra",
    role: "Homebuyers, Noida",
  },
  side: [
    { name: "Vikram Mehta", city: "Mumbai", image: img.testimonialImages.thumbs[0] },
    { name: "Rahul Sharma", city: "Gurugram", image: img.testimonialImages.thumbs[1] },
    { name: "Rajeev Mehta", city: "Pune", image: img.testimonialImages.thumbs[2] },
  ],
  thumb: img.testimonialImages.main,
};

export const events = {
  eyebrow: "PAST EVENTS",
  title: "Meet, Learn & Grow Together",
  text: "We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions.",
  cta: "View All Events",
  items: [
    { name: "MAPPC 2025", city: "Delhi", attendees: "150+ Attendees", image: img.eventImages[0] },
    { name: "InvestoXpert Property Expo", city: "Noida", attendees: "250+ Attendees", image: img.eventImages[1] },
    { name: "Maha Property Day 2025", city: "Noida", attendees: "500+ Attendees", image: img.eventImages[2] },
    { name: "Maha Property Day", city: "Noida", attendees: "500+ Attendees", image: img.eventImages[3] },
  ],
};

export const journey = {
  eyebrow: "OUR INVESTMENT JOURNEY",
  title: "Buy Your Dream Home with Confidence",
  text: "Finding the right home doesn't have to be complicated. Our team guides you from property search to home ownership.",
  banner: img.journeyImages.banner,
  commitTitle: "OUR COMMITMENT. YOUR GROWTH.",
  commitText: "Our experts guide you through every stage with clear advice, honest support, and complete transparency.",
  steps: [
    { n: "01", icon: "home", title: "Select Property", sub: "Find Your Perfect Match", text: "Browse verified properties and choose the one that fits your needs and budget.", image: img.journeyImages.steps[0] },
    { n: "02", icon: "users", title: "Meet Our Expert", sub: "Guidance Every Step Of The Way", text: "Get expert advice to help you make the right decision with confidence.", image: img.journeyImages.steps[1] },
    { n: "03", icon: "building", title: "Visit Property", sub: "See It For Yourself", text: "Schedule a visit and experience the property firsthand before making your choice.", image: img.journeyImages.steps[2] },
    { n: "04", icon: "rupee", title: "Loan Assistance", sub: "Easy Financing Options", text: "We help you find the right home loan with guidance throughout the process.", image: img.journeyImages.steps[3] },
    { n: "05", icon: "doc", title: "Book Your Home", sub: "Make It Yours", text: "Complete the paperwork with our support and book your new home.", image: img.journeyImages.steps[4] },
    { n: "06", icon: "headset", title: "Customer Support", sub: "We're Here for You", text: "Even after your purchase, we're here to help with any questions or assistance you need.", image: img.journeyImages.steps[5] },
  ],
};

export const standFor = {
  title: "What We Stand For",
  sub: "Guiding every interaction, every relationship, every outcome.",
  image: img.teamImage,
  values: [
    { icon: "shield", title: "Integrity", text: "We believe every relationship begins with trust. That's why transparency guides every recommendation we make." },
    { icon: "doc", title: "Accountability", text: "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset." },
    { icon: "handshake", title: "Client Commitment", text: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind." },
    { icon: "trophy", title: "Excellence", text: "We continuously raise our standards and strive for exceptional execution in everything we do." },
  ],
};

export const dream = {
  title: "Your dream home is just one connection away",
  text: "A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.",
  cta: "Connect With Us Now",
  image: img.familyImage,
};

export const faq = {
  eyebrow: "Frequently Asked Questions",
  title: "Every Great Investment Starts with a Conversation",
  accent: "A Conversation",
  text: "Whether you're buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.",
  buttons: [
    { label: "SCHEDULE A FREE CONSULTATION", icon: "calendar", primary: true },
    { label: "TALK TO AN INVESTMENT ADVISOR", icon: "phone", primary: false },
  ],
  stillTitle: "Still have questions?",
  stillText: "Explore answers to some of the most common queries from investors like you.",
  stillLink: "VIEW ALL FAQs",
  image: img.conversationImage,
  // Answer copy is not visible in the Figma frame. Confirm with the design.
  items: [
    { q: "How does InvestXpert help me choose the right property?", a: "Our advisors understand your budget, location preference and investment goal, then shortlist verified projects that fit them." },
    { q: "Do you charge any fees for consultation?", a: "Your first consultation with our advisor is free. We tell you about any charges before you commit." },
    { q: "Can I get expert guidance for NRI investments?", a: "Yes. Our advisors help NRIs with project selection, documentation, site visits and post-purchase support." },
    { q: "How do I schedule a site visit or consultation?", a: "Call us, message us on WhatsApp, or share your details through any enquiry form and our team will confirm a time." },
    { q: "What documents are required to book a property?", a: "Typically your ID proof, address proof, PAN card and payment proof. Requirements can differ by developer." },
  ],
};

export const footer = {
  description:
    "InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate solutions to fulfill myriad requirements of customers.",
  contactHeading: "Contact Us",
  address: "C-67,2nd Floor, Sector 63, Noida, Uttar Pradesh 201301(U.P)",
  callLine: "CALL US: 9880083870",
  mailLine: "MAIL US: info@investoxpert.com",
  linksHeading: "Contact Us",
  links: [
    { label: "Home", href: "/" },
    { label: "Careers", href: "#" },
    { label: "About Us", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  resourcesHeading: "Resources",
  resources: [
    { label: "Privacy Policy", href: "#" },
    { label: "Blog", href: "#" },
  ],
};
