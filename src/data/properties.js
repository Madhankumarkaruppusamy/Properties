/**
 * Advanta Properties — Mock Property Data
 * Replace with a real API / backend later.
 */
const PROPERTIES = [
    {
        id: 1,
        title: "Modern 4-Bedroom Villa",
        location: "Karen, Nairobi",
        price: 28000000,
        type: "buy",
        category: "house",
        beds: 4,
        baths: 3,
        area: 320,
        featured: true,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "A stunning contemporary villa in the prestigious Karen neighbourhood. Set on half an acre with landscaped gardens, a sparkling pool, and high-end finishes throughout.",
        agent: "James Mwangi",
        agentPhone: "+254 712 000 001"
    },
    {
        id: 2,
        title: "Luxury 3-Bed Apartment",
        location: "Westlands, Nairobi",
        price: 85000,
        type: "rent",
        category: "apartment",
        beds: 3,
        baths: 2,
        area: 180,
        featured: true,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "High-floor apartment with panoramic city views, fully fitted kitchen, private parking, and access to rooftop gym and pool.",
        agent: "Grace Wanjiku",
        agentPhone: "+254 712 000 002"
    },
    {
        id: 3,
        title: "Prime Commercial Space",
        location: "CBD, Nairobi",
        price: 5500000,
        type: "buy",
        category: "commercial",
        beds: 0,
        baths: 2,
        area: 240,
        featured: false,
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Ground-floor retail space on a busy street. Ideal for a bank, pharmacy, or showroom. High footfall area.",
        agent: "Peter Kamau",
        agentPhone: "+254 712 000 003"
    },
    {
        id: 4,
        title: "Half Acre Plot — Thika Road",
        location: "Ruiru, Kiambu",
        price: 4800000,
        type: "buy",
        category: "land",
        beds: 0,
        baths: 0,
        area: 2000,
        featured: false,
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Serviced plot with title deed ready for transfer. Water, electricity and tarmac road access. Ideal for residential development.",
        agent: "Alice Njeri",
        agentPhone: "+254 712 000 004"
    },
    {
        id: 5,
        title: "Cosy Studio Apartment",
        location: "Kilimani, Nairobi",
        price: 35000,
        type: "rent",
        category: "apartment",
        beds: 1,
        baths: 1,
        area: 55,
        featured: true,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Newly renovated studio with modern finishes, high-speed internet, secure parking, and 24-hour security.",
        agent: "Grace Wanjiku",
        agentPhone: "+254 712 000 002"
    },
    {
        id: 6,
        title: "5-Bedroom Town House",
        location: "Runda, Nairobi",
        price: 45000000,
        type: "buy",
        category: "house",
        beds: 5,
        baths: 4,
        area: 480,
        featured: false,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Exclusive gated estate townhouse with DSQ, fully landscaped garden, backup generator and borehole.",
        agent: "James Mwangi",
        agentPhone: "+254 712 000 001"
    }
];

const TESTIMONIALS = [
    {
        name: "Sarah Kamau",
        role: "First-time Homebuyer",
        text: "Advanta Properties made buying my first home an absolute breeze. Their agents were patient, transparent and genuinely cared about finding me the right place.",
        rating: 5,
        initials: "SK"
    },
    {
        name: "David Otieno",
        role: "Property Investor",
        text: "I've worked with many agencies and Advanta stands out. Their market knowledge is excellent and they consistently find off-market deals.",
        rating: 5,
        initials: "DO"
    },
    {
        name: "Fatuma Hassan",
        role: "Business Owner",
        text: "Found the perfect commercial space through Advanta. The process was smooth from viewing to signing. Highly recommend!",
        rating: 5,
        initials: "FH"
    }
];

const AGENTS = [
    { name: "James Mwangi", role: "Senior Sales Agent", phone: "+254 712 000 001", email: "james@advantaproperties.co.ke", initials: "JM" },
    { name: "Grace Wanjiku", role: "Rental Specialist", phone: "+254 712 000 002", email: "grace@advantaproperties.co.ke", initials: "GW" },
    { name: "Peter Kamau", role: "Commercial Property", phone: "+254 712 000 003", email: "peter@advantaproperties.co.ke", initials: "PK" },
    { name: "Alice Njeri", role: "Land & Development", phone: "+254 712 000 004", email: "alice@advantaproperties.co.ke", initials: "AN" }
];
