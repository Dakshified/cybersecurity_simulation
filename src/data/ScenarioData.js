export const SCENARIOS = [
    {
        id: 1,
        title: "Urgent Invoice",
        type: "email",
        difficulty: "Easy",
        psychology: "urgency",
        icon: "mail",
        content: {
            sender: "support@netf1ix-billing.com",
            subject: "Action Required: Payment Failed",
            body: `Dear Customer,
  
  We were unable to process your latest payment. Your subscription is on hold.
  To avoid service interruption, please update your payment method immediately.
  
  [Update Payment Now]
  
  Thank you,
  The Netflix Team`,
            linkText: "Update Payment Now"
        },
        maliciousUrl: "http://netf1ix-secure-update.com.site/login",
        safeUrl: "https://netflix.com/youraccount",
        clues: [
            "Sender domain is 'netf1ix-billing.com' (typo '1' instead of 'l')",
            "Urgency in the message ('immediately')",
            "Link points to a non-Netflix HTTP site"
        ],
        attackChain: [
            { step: 1, text: "Attacker registers typo-squatted domain 'netf1ix-billing.com'" },
            { step: 2, text: "Sends mass emails with 'Urgent' subject lines" },
            { step: 3, text: "User clicks link, redirected to fake login page" },
            { step: 4, text: "Credentials harvested and sold on Dark Web" }
        ],
        preventionTips: [
            "Check the sender's email address carefully for typos.",
            "Log in directly via the official app/website, never via email links.",
            "Enable 2FA to protect your account even if password is stolen."
        ]
    },
    {
        id: 2,
        title: "Package Delivery",
        type: "sms",
        difficulty: "Medium",
        psychology: "curiosity",
        icon: "message",
        content: {
            sender: "+1 (555) 019-2834",
            body: "USP Tracking: Your package #US9923 is pending delivery. Address incomplete. Update here: "
        },
        maliciousUrl: "http://usp-track-delivery.xyz/item",
        clues: [
            "Unsolicited SMS from unknown number",
            "Typosquatting 'USP' instead of 'UPS' or 'USPS'",
            ".xyz TLD is suspicious for official delivery services"
        ],
        attackChain: [
            { step: 1, text: "Attacker uses automated tools to send bulk SMS (Smishing)" },
            { step: 2, text: "Message creates curiosity about a 'pending package'" },
            { step: 3, text: "Link downloads malware or requests small 'fee'" },
            { step: 4, text: "Credit card details stolen during 'fee payment'" }
        ],
        preventionTips: [
            "Don't click links in SMS from unknown numbers.",
            "Verify tracking numbers on the official courier website.",
            "Official services won't ask for personal info via simple HTTP links."
        ]
    },
    {
        id: 3,
        title: "Bank Security Alert",
        type: "browser",
        difficulty: "Hard",
        psychology: "fear",
        icon: "shield",
        content: {
            urlBar: "https://chaase-bank-verify.com/security",
            pageTitle: "Chase Security Check",
            body: "We noticed an unusual login attempt. Please verify your identity."
        },
        maliciousUrl: "https://chaase-bank-verify.com/security",
        clues: [
            "Extra 'a' in 'chaase'",
            "Generic top-level domain usage",
            "Request for sensitive info immediately"
        ],
        attackChain: [
            { step: 1, text: "User searches for bank or clicks alarmist link" },
            { step: 2, text: "Lands on look-alike site (Homograph Attack)" },
            { step: 3, text: "Enters username/password/OTP" },
            { step: 4, text: "Attacker bypasses security and drains funds" }
        ],
        preventionTips: [
            "Bookmark your bank's official login page.",
            "Verify the URL spelling exactly (e.g., 'chase.com').",
            "Banks never ask for passwords/OTPs via email or pop-ups."
        ]
    },
    {
        id: 4,
        title: "UPI Request Fraud",
        type: "upi",
        difficulty: "Medium",
        psychology: "urgency",
        icon: "credit-card",
        content: {
            appName: "PayMate",
            sender: "Rahul Kumar (Electric Bill)",
            amount: "₹4,850",
            note: "Urgent: Bill Due Today!",
            buttonText: "Pay ₹4,850"
        },
        maliciousUrl: "upi://pay?pa=scammer@upi&pn=RahulKumar&am=4850",
        clues: [
            "requesting money instead of sending it",
            "Personal name for a bill payment",
            "Urgency in the note"
        ],
        attackChain: [
            { step: 1, text: "Scammer sends a 'Collect Request' instead of paying" },
            { step: 2, text: "Masks it as a bill or refund verification" },
            { step: 3, text: "User enters UPI PIN thinking they are receiving money" },
            { step: 4, text: "Money is deducted instantly from user's account" }
        ],
        preventionTips: [
            "Remember: You NEVER need to enter a PIN to RECEIVE money.",
            "Verify the VPA (Virtual Payment Address) carefully.",
            "Reject unknown collect requests immediately."
        ]
    },
    {
        id: 5,
        title: "Mega Lottery Win",
        type: "lottery",
        difficulty: "Easy",
        psychology: "greed",
        icon: "gift",
        content: {
            prize: "₹1,00,00,000",
            timer: "05:00",
            body: "Congratulations! You are the lucky winner of the Grand Prize!",
            buttonText: "CLAIM NOW"
        },
        maliciousUrl: "http://win-big-lottery-claim.com",
        clues: [
            "Too good to be true prize",
            "Countdown timer to induce panic",
            "Asking for 'processing fee' likely"
        ],
        attackChain: [
            { step: 1, text: "Pop-up ads or messages promise huge rewards" },
            { step: 2, text: "User hooked by greed and time pressure" },
            { step: 3, text: "Asked to pay a small 'tax' or 'processing fee'" },
            { step: 4, text: "Fee paid, prize never exists, data sold" }
        ],
        preventionTips: [
            "If it sounds too good to be true, it is.",
            "Legitimate lotteries don't ask for fees to claim prizes.",
            "Close such pop-ups immediately."
        ]
    },
    {
        id: 6,
        title: "KYC Update Required",
        type: "kyc",
        difficulty: "Hard",
        psychology: "authority",
        icon: "building",
        content: {
            bankName: "HDFC Bank (Verification)",
            warning: "Your account will be blocked in 24 hours.",
            fields: ["PAN Number", "Aadhaar Linked Mobile", "Date of Birth"]
        },
        maliciousUrl: "https://hdfc-kyc-update-form.net",
        clues: [
            "Threat of account blocking",
            "Unofficial domain (-form.net)",
            "Asking for sensitive details via simple form"
        ],
        attackChain: [
            { step: 1, text: "Attacker mimics bank branding and induces panic" },
            { step: 2, text: "User fears account blockage and complies" },
            { step: 3, text: "Submits sensitive ID proofs (PAN/Aadhaar)" },
            { step: 4, text: "Identity Theft: Loans taken in user's name" }
        ],
        preventionTips: [
            "Banks don't update KYC via third-party links.",
            "Visit the nearest branch for critical updates.",
            "Check the URL: 'hdfcbank.com' vs 'hdfc-update.net'."
        ]
    },
    {
        id: 7,
        title: "Social Media Verification",
        type: "social",
        difficulty: "Medium",
        psychology: "fear",
        icon: "users",
        content: {
            platform: "InstaGram",
            logoColor: "#E1306C",
            heading: "Verify Your Badge",
            body: "We detected a login from a new device. Verify to keep your Blue Tick."
        },
        maliciousUrl: "http://instagram-verify-badge.com",
        clues: [
            "Threat of losing status (Blue Tick)",
            "Phishing for login credentials",
            "Check URL for 'instagram.com'"
        ],
        attackChain: [
            { step: 1, text: "Direct DM or Email mimicking platform support" },
            { step: 2, text: "Threatens loss of status/account to create urgency" },
            { step: 3, text: "User enters credentials on fake portal" },
            { step: 4, text: "Account hijacked and used to scam friends" }
        ],
        preventionTips: [
            "Social platforms don't DM you for password verification.",
            "Check for the 'Blue Badge' on the sender's profile.",
            "Enable 2FA to prevent unauthorized logins."
        ]
    }
];
