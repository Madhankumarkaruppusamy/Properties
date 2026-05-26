/**
 * Advanta Properties — Mock Property Data
 * Replace with a real API / backend later.
 */
const PROPERTIES = [
    {
        id: 1,
        slug: "thennampalayam",
        title: "Avina Enclave - Thennampalayam",
        location: "2 KM From Coimbatore - Avinashi Road",
        price: 2500000,
        category: "Plot",
        area: 1200,
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format",
        description: "The project offers excellent accessibility while maintaining a calm and secure environment. Surrounded by reputed institutions like KPR Engineering College, healthcare facilities such as Royal Care and KMCH Hospital, and essential amenities, it ensures convenience in everyday living.",
        agent: "Advanta Advisory",
        agentPhone: "+91 9876543210",
        video: "../assets/video/thennampalayam_video.mp4"
    },
    {
        id: 2,
        slug: "somanur",
        title: "Seyon Enclave - Somanur",
        location: "2 KM From Coimbatore - Avinashi Road",
        price: 3200000,
        category: "Plot",
        area: 1500,
        featured: true,
        image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=1000&auto=format",
        description: "The project offers excellent accessibility while maintaining a calm and secure environment. Surrounded by reputed institutions like KPR Engineering College, healthcare facilities such as Royal Care and KMCH Hospital, and essential amenities, it ensures convenience in everyday living.",
        agent: "Advanta Advisory",
        agentPhone: "+91 9876543210",
        video: "../assets/video/thennampalayam_video.mp4"
    },
    {
        id: 3,
        slug: "kallipalayam",
        title: "Magizh Enclave - Kallipalayam",
        location: "2 KM From Coimbatore - Sathy Road",
        price: 2800000,
        category: "Plot",
        area: 1800,
        featured: false,
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format",
        description: "Conveniently located near NH-948 and The Indian Public School, it offers both accessibility and peace. With DTCP and RERA approvals, buyers can trust the investment and access up to 90% bank loan support.",
        locationAdvantage: {
            mapHub: "Kallipalayam Hub",
            hubLocation: "Coimbatore",
            mapIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.915121799758!2d77.03781407355712!3d11.119699252771184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f90021f54163%3A0x8c3252cc942655fe!2sAdvanta%20-%20Magizh%20Enclave!5e0!3m2!1sen!2sin!4v1775541257533!5m2!1sen!2sin",
            primary: [
                { name: "TIPS Mani Campus", type: "Education", icon: "graduation-cap", dist: "1 KM", time: "3 Mins" },
                { name: "Adithya Tech", type: "University", icon: "building-2", dist: "1.5 KM", time: "5 Mins" },
                { name: "NH-948 Highway", type: "Sathy Road", icon: "route", dist: "2 KM", time: "6 Mins" },
                { name: "Kumaran Hospital", type: "Healthcare", icon: "stethoscope", dist: "3 KM", time: "8 Mins" }
            ],
            secondary: [
                { type: "Healthcare", name: "KMCH Hospital", dist: "2.5 KM", time: "7 Mins" },
                { type: "IT & Business", name: "SVB Tech Park", dist: "4.5 KM", time: "10 Mins" },
                { type: "Education", name: "SNS Engineering", dist: "5 KM", time: "12 Mins" },
                { type: "Upcoming", name: "Tanny IT Park", dist: "Launching Soon", time: "" }
            ]
        },
        agent: "Advanta Advisory",
        agentPhone: "+91 9876543210",
        video: "../assets/video/thennampalayam_video.mp4"
    }
];

const TESTIMONIALS = [
    {
        name: "Suresh Kumar",
        role: "INVESTOR & RESIDENT",
        text: "The location was the main reason we invested. Everything is nearby, especially the schools for my children. Advanta team made it effortless.",
        initials: "SK",
        color: "#ffe088"
    },
    {
        name: "Priya Raman",
        role: "PROPERTY OWNER",
        text: "Documentation was smooth and transparent. Being a first-time buyer, I was worried about the legalities, but they handled everything.",
        initials: "PR",
        color: "#d1e4fb"
    },
    {
        name: "Anand Narayan",
        role: "REAL ESTATE PORTFOLIO",
        text: "The appreciation in this zone is incredible. Within 6 months, we've seen significant value growth. Highly recommended for investors.",
        initials: "AN",
        color: "#c0ecdd"
    }
];

const AGENTS = [
    { name: "James Mwangi", role: "Senior Sales Agent", phone: "+254 712 000 001", email: "james@advantaproperties.in", initials: "JM" },
    { name: "Grace Wanjiku", role: "Rental Specialist", phone: "+254 712 000 002", email: "grace@advantaproperties.in", initials: "GW" },
    { name: "Peter Kamau", role: "Commercial Property", phone: "+254 712 000 003", email: "peter@advantaproperties.in", initials: "PK" },
    { name: "Alice Njeri", role: "Land & Development", phone: "+254 712 000 004", email: "alice@advantaproperties.in", initials: "AN" }
];
