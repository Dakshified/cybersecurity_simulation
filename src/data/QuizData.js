export const QUIZ_SCENARIOS = [
    {
        id: 1,
        type: "Phishing",
        difficulty: "Easy",
        sender: "HR Departmnt <hr-alerts@compnay-policy-update.com>",
        subject: "Urgent: Mandatory Policy Acknowledgement",
        body: `
            <p>Dear Employee,</p>
            <p>This is a final reminder to acknowledge the new Remote Work Policy.</p>
            <p>Failure to sign by 5:00 PM today will result in temporary account suspension.</p>
            <br>
            <a href="#" style="color: blue; text-decoration: underline;">Click here to sign immediately</a>
            <br><br>
            <p>Regards,<br>HR Team</p>
        `,
        isPhishing: true,
        redFlags: [
            "Sender email domain is suspicious (compnay-policy-update.com)",
            "Typos in sender name ('Departmnt')",
            "Urgency/Threat ('account suspension')",
            "Generic greeting ('Dear Employee')"
        ],
        explanation: "HR emails will come from the official company domain. They will rarely threaten suspension for a policy update."
    },
    {
        id: 2,
        type: "Safe",
        difficulty: "Medium",
        sender: "IT Support <support@company.com>",
        subject: "Scheduled Maintenance Notification",
        body: `
            <p>Hi Team,</p>
            <p>We will be performing scheduled maintenance on the file server this Saturday from 10 PM to 2 AM.</p>
            <p>Service interruption is expected during this window.</p>
            <p>No action is required from your side.</p>
            <br>
            <p>Best,<br>IT Support</p>
        `,
        isPhishing: false,
        redFlags: [],
        explanation: "This email comes from a verified internal domain, informs rather than demands action, and has no suspicious links."
    },
    {
        id: 3,
        type: "Phishing",
        difficulty: "Hard",
        sender: "CEO <ceo-mobile-office@gmail.com>",
        subject: "Quick Task",
        body: `
            <p>Are you available right now?</p>
            <p>I'm in a meeting and can't talk. I need you to purchase some gift cards for a client presentation immediately.</p>
            <p>I will reimburse you later. Please confirm receipt.</p>
            <br>
            <p>Sent from my iPhone</p>
        `,
        isPhishing: true,
        redFlags: [
            "CEO using a personal Gmail address",
            "Request for financial favor (gift cards)",
            "Urgency and inability to verify verbally ('in a meeting')",
            "Bypassing standard procurement procedures"
        ],
        explanation: "CEO Fraud: Executives will never ask employees to buy gift cards via personal email."
    },
    {
        id: 4,
        type: "Phishing",
        difficulty: "Medium",
        sender: "Dropbox Service <no-reply@dropb0x-share.com>",
        subject: "File Shared: Q1_Financials.pdf",
        body: `
            <p>Marketing Team shared a file with you.</p>
            <div style="background: #f0f0f0; padding: 10px; margin: 10px 0;">
                <strong>Q1_Financials.pdf</strong> (2.4 MB)
            </div>
            <a href="#" style="background: #0061FE; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View File</a>
        `,
        isPhishing: true,
        redFlags: [
            "Typosquatting domain ('dropb0x' with a zero)",
            "Generic context (who in Marketing?)",
            "Button leads to unknown external site"
        ],
        explanation: "Always check the browser URL after clicking. Just because it looks like Dropbox doesn't mean it is."
    },
    {
        id: 5,
        type: "Safe",
        difficulty: "Easy",
        sender: "Zoom <no-reply@zoom.us>",
        subject: "Meeting Invitation: Weekly Sync",
        body: `
            <p>You have been invited to a scheduled Zoom meeting.</p>
            <p>Topic: Weekly Team Sync</p>
            <p>Time: Feb 24, 2026 10:00 AM India</p>
            <br>
            <a href="#" style="color: blue;">Join Zoom Meeting</a>
            <p>Meeting ID: 893 234 1234</p>
        `,
        isPhishing: false,
        redFlags: [],
        explanation: "Standard Zoom invite from the official 'zoom.us' domain. The context (Weekly Sync) matches expectations."
    }
];
