// Emergency Contact Database for Cyber Awareness Simulator

export const HELPLINES = [
    {
        id: 'govt',
        title: "Government Cyber Crime Portal",
        description: "Official Govt of India portal for reporting all cyber crimes.",
        contacts: [
            { label: "National Helpline", value: "1930", type: "phone", action: "tel:1930" },
            { label: "Official Portal", value: "cybercrime.gov.in", type: "link", action: "https://cybercrime.gov.in" }
        ],
        color: "var(--neon-pink)",
        icon: "landmark"
    },
    {
        id: 'banks',
        title: "Bank Emergency Hotlines",
        description: "Immediately call here to block cards/accounts if scammed.",
        subcategories: [
            {
                name: "State Bank of India (SBI)",
                contacts: [
                    { label: "Card Blocking", value: "1800 11 2211", type: "phone", action: "tel:1800112211" },
                    { label: "Report Fraud", value: "report.phishing@sbi.co.in", type: "email", action: "mailto:report.phishing@sbi.co.in" }
                ]
            },
            {
                name: "HDFC Bank",
                contacts: [
                    { label: "Customer Care", value: "1800 202 6161", type: "phone", action: "tel:18002026161" },
                    { label: "Report Email", value: "report.phishing@hdfcbank.com", type: "email", action: "mailto:report.phishing@hdfcbank.com" }
                ]
            },
            {
                name: "ICICI Bank",
                contacts: [
                    { label: "Fraud Helpline", value: "1800 266 2", type: "phone", action: "tel:18002662" },
                    { label: "Report Email", value: "antiphishing@icicibank.com", type: "email", action: "mailto:antiphishing@icicibank.com" }
                ]
            },
            {
                name: "Axis Bank",
                contacts: [
                    { label: "Helpline", value: "1860 419 5555", type: "phone", action: "tel:18604195555" }
                ]
            }
        ],
        color: "var(--neon-cyan)",
        icon: "building"
    },
    {
        id: 'social',
        title: "Social Media Recovery",
        description: "Official forms to recover hacked accounts.",
        contacts: [
            { label: "Instagram Hacked", value: "instagram.com/hacked", type: "link", action: "https://www.instagram.com/hacked/" },
            { label: "Facebook Compromised", value: "facebook.com/hacked", type: "link", action: "https://www.facebook.com/hacked" },
            { label: "WhatsApp Support", value: "whatsapp.com/contact", type: "link", action: "https://www.whatsapp.com/contact/" },
            { label: "Telegram Support", value: "telegram.org/support", type: "link", action: "https://telegram.org/support" }
        ],
        color: "var(--neon-green)",
        icon: "share"
    }
];
