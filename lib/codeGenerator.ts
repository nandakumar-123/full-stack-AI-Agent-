
export function generateCodeFromAgent(agent: any) {
    if (!agent || !agent.nodes) return "No agent data found.";

    let code = `import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

def main():
    print("Starting ${agent.name || 'Agent'} Workflow...")
`;

    // 1. Sort nodes by flow (naive approach: Start -> Next)
    // Find Start Node
    const startNode = agent.nodes.find((n: any) => n.type === 'StartNode');
    if (!startNode) return "# Error: No StartNode found in workflow.";

    let currentNodeId = startNode.id;
    let steps = [];
    const visited = new Set();

    while (currentNodeId) {
        if (visited.has(currentNodeId)) break; // Prevent Infinite Loop
        visited.add(currentNodeId);

        const node = agent.nodes.find((n: any) => n.id === currentNodeId);
        if (!node) break;

        // Generate Code for Node
        if (node.type === 'AgentNode') {
            const model = node.data?.settings?.model || 'gemini-1.5-flash';
            const instruction = node.data?.settings?.instruction || 'You are a helpful assistant.';
            steps.push(`
    # Node: ${node.data.label} (${model})
    print("\\n--- Executing Step: ${node.data.label} ---")
    model = genai.GenerativeModel('${model}')
    chat = model.start_chat(history=[
        {"role": "user", "parts": "${instruction}"}
    ])
    response = chat.send_message("Please proceed with your task.")
    print("Agent Output:", response.text)
`);
        } else if (node.type === 'ApiNode') {
            steps.push(`
    # Node: ${node.data.label} (API)
    print("\\n--- Executing API: ${node.data.label} ---")
    # TODO: Implement API logic here
    print("API executed.")
`);
        }

        // Find Next Node
        const edge = agent.edges.find((e: any) => e.source === currentNodeId);
        if (edge) {
            currentNodeId = edge.target;
        } else {
            currentNodeId = null;
        }
    }

    code += steps.join("\n");

    code += `
    print("\\nWorkflow Completed.")

if __name__ == "__main__":
    main()
`;

    return code;
}
