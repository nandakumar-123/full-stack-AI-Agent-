
export const TEMPLATE_DATA = {
    "Customer Support Bot": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 }, data: { label: 'Start' } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Support Agent', settings: { model: 'gpt-4o', instruction: 'You are a helpful customer support agent. Answer questions politely.' } } },
            { id: '3', type: 'EndNode', position: { x: 800, y: 100 }, data: { label: 'End' } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
        ]
    },
    "Lead Qualifier": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 }, data: { label: 'New Lead' } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Qualifier', settings: { model: 'gpt-4-turbo', instruction: 'Analyze the lead data. Score from 0-100 based on budget and role.' } } },
            { id: '3', type: 'ifElseNode', position: { x: 700, y: 100 }, data: { label: 'Score > 70?' } },
            { id: '4', type: 'ApiNode', position: { x: 1000, y: 0 }, data: { label: 'Update CRM', bgColor: '#0052CC' } }, // Jira/CRM color
            { id: '5', type: 'EndNode', position: { x: 1000, y: 200 }, data: { label: 'Discard' } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4', label: 'Yes' },
            { id: 'e3-5', source: '3', target: '5', label: 'No' },
        ]
    },
    "Content Generator": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Blog Writer', settings: { model: 'claude-3-5-sonnet', instruction: 'Write a blog post about the given topic.' } } },
            { id: '3', type: 'AgentNode', position: { x: 700, y: 100 }, data: { label: 'Social Media Agent', settings: { model: 'gpt-4o', instruction: 'Generate 3 tweets based on the blog post.' } } },
            { id: '4', type: 'EndNode', position: { x: 1000, y: 100 } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4' },
        ]
    },
    "Email Summarizer": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 }, data: { label: 'Email Trigger' } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Summarizer', settings: { model: 'gemini-pro-1.5', instruction: 'Summarize the email content into 3 bullet points.' } } },
            { id: '3', type: 'ApiNode', position: { x: 700, y: 100 }, data: { label: 'Send to Slack', bgColor: '#36C5F0' } },
            { id: '4', type: 'EndNode', position: { x: 1000, y: 100 } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4' },
        ]
    },
    "Code Reviewer": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 }, data: { label: 'PR Webhook' } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Reviewer', settings: { model: 'claude-3-5-sonnet', instruction: 'Review the code diff for bugs and security issues.' } } },
            { id: '3', type: 'ApiNode', position: { x: 700, y: 100 }, data: { label: 'Post Comment', bgColor: '#181717' } }, // Github black
            { id: '4', type: 'EndNode', position: { x: 1000, y: 100 } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4' },
        ]
    },
    "HR Onboarding": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 50, y: 150 } },
            { id: '2', type: 'ApiNode', position: { x: 300, y: 50 }, data: { label: 'Create Email', bgColor: '#FFE4C2' } },
            { id: '3', type: 'ApiNode', position: { x: 300, y: 250 }, data: { label: 'Add to Slack', bgColor: '#36C5F0' } },
            { id: '4', type: 'AgentNode', position: { x: 600, y: 150 }, data: { label: 'Welcome Guide', settings: { instruction: 'Generate a personalized welcome message.' } } },
            { id: '5', type: 'ApiNode', position: { x: 900, y: 150 }, data: { label: 'Send Email', bgColor: '#FFE4C2' } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e1-3', source: '1', target: '3' },
            { id: 'e2-4', source: '2', target: '4' },
            { id: 'e3-4', source: '3', target: '4' },
            { id: 'e4-5', source: '4', target: '5' },
        ]
    },
    "Data Extractor": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 } },
            { id: '2', type: 'ApiNode', position: { x: 350, y: 100 }, data: { label: 'PDF Reader', bgColor: '#FF0000' } },
            { id: '3', type: 'AgentNode', position: { x: 600, y: 100 }, data: { label: 'Extractor', settings: { output: 'json', schema: '{ "invoice_id": "string", "amount": "number" }', instruction: 'Extract invoice details as JSON.' } } },
            { id: '4', type: 'ApiNode', position: { x: 900, y: 100 }, data: { label: 'Update Sheet', bgColor: '#0F9D58' } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4' },
        ]
    },
    "Meeting Scheduler": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Scheduler', settings: { instruction: 'Find a common time slot from the availability provided.' } } },
            { id: '3', type: 'ApiNode', position: { x: 700, y: 100 }, data: { label: 'Send Invite', bgColor: '#FFE4C2' } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
        ]
    },
    "Tweet Generator": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Tweeter', settings: { model: 'gpt-4o', instruction: 'Write a viral tweet about AI agents.' } } },
            { id: '3', type: 'EndNode', position: { x: 700, y: 100 } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
        ]
    },
    "Simple Gemini Chat": {
        nodes: [
            { id: '1', type: 'StartNode', position: { x: 100, y: 100 }, data: { label: 'Start' } },
            { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: 'Gemini Agent', settings: { model: 'gemini-1.5-pro', instruction: 'You are a helpful AI assistant powered by Google Gemini. Answer questions concisely.' } } },
            { id: '3', type: 'EndNode', position: { x: 700, y: 100 }, data: { label: 'End' } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
        ]
    }
};
