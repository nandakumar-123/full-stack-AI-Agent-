"use client";

import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Sparkles, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { TEMPLATE_DATA } from "./templateData";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { toast } from "sonner";

// 30+ Templates Data
const TEMPLATES = [
    // Support
    { title: "Customer Support Bot", description: "Auto-reply to common customer queries using GPT-4.", tag: "Support", color: "bg-blue-100 text-blue-800" },
    { title: "Refund Handler", description: "Process refund requests based on policy.", tag: "Support", color: "bg-blue-100 text-blue-800" },
    { title: "Ticket Triager", description: "Classify and assign support tickets to the right team.", tag: "Support", color: "bg-blue-100 text-blue-800" },
    { title: "Feedback Analyzer", description: "Analyze customer feedback for sentiment and topics.", tag: "Support", color: "bg-blue-100 text-blue-800" },
    { title: "FAQ Generator", description: "Generate FAQs from support conversation history.", tag: "Support", color: "bg-blue-100 text-blue-800" },

    // Sales
    { title: "Lead Qualifier", description: "Analyze incoming leads and score them based on criteria.", tag: "Sales", color: "bg-green-100 text-green-800" },
    { title: "Outreach Personalizer", description: "Personalize cold emails using prospect LinkedIn data.", tag: "Sales", color: "bg-green-100 text-green-800" },
    { title: "Meeting Prep", description: "Compile a briefing doc before sales calls.", tag: "Sales", color: "bg-green-100 text-green-800" },
    { title: "Competitor Tracker", description: "Monitor competitor pricing and feature changes.", tag: "Sales", color: "bg-green-100 text-green-800" },
    { title: "Deal Closer", description: "Generate contract drafts and follow-up emails.", tag: "Sales", color: "bg-green-100 text-green-800" },

    // Marketing
    { title: "Content Generator", description: "Create blog posts and social media captions from a topic.", tag: "Marketing", color: "bg-purple-100 text-purple-800" },
    { title: "Tweet Generator", description: "Turn articles into viral threads.", tag: "Marketing", color: "bg-purple-100 text-purple-800" },
    { title: "SEO Optimizer", description: "Analyze content and suggest SEO improvements.", tag: "Marketing", color: "bg-purple-100 text-purple-800" },
    { title: "Ad Copywriter", description: "Generate high-converting ad copy for Facebook and Google.", tag: "Marketing", color: "bg-purple-100 text-purple-800" },
    { title: "Newsletter Creator", description: "Curate weekly news and format it for newsletters.", tag: "Marketing", color: "bg-purple-100 text-purple-800" },

    // Engineering
    { title: "Code Reviewer", description: "Analyze PRs and suggest improvements automatically.", tag: "Engineering", color: "bg-gray-100 text-gray-800" },
    { title: "Bug Triager", description: "Extract reproduction steps from bug reports.", tag: "Engineering", color: "bg-gray-100 text-gray-800" },
    { title: "Doc Writer", description: "Generate documentation from code comments.", tag: "Engineering", color: "bg-gray-100 text-gray-800" },
    { title: "Test Generator", description: "Write unit tests for provided code snippets.", tag: "Engineering", color: "bg-gray-100 text-gray-800" },
    { title: "Release Note Gen", description: "Compile release notes from commit history.", tag: "Engineering", color: "bg-gray-100 text-gray-800" },

    // HR
    { title: "HR Onboarding", description: "Guide new employees through the onboarding process.", tag: "HR", color: "bg-pink-100 text-pink-800" },
    { title: "Resume Screener", description: "Filter resumes based on job description keywords.", tag: "HR", color: "bg-pink-100 text-pink-800" },
    { title: "Interview Scheduler", description: "Coordinate interview times with candidates.", tag: "HR", color: "bg-pink-100 text-pink-800" },
    { title: "Policy Answer Bot", description: "Answer employee questions about company handbook.", tag: "HR", color: "bg-pink-100 text-pink-800" },
    { title: "Exit Interviewer", description: "Collect and analyze exit interview feedback.", tag: "HR", color: "bg-pink-100 text-pink-800" },

    // Productivity / Data
    { title: "Email Summarizer", description: "Digest daily emails and send a summary to Slack.", tag: "Productivity", color: "bg-yellow-100 text-yellow-800" },
    { title: "Meeting Scheduler", description: "Coordinate times via email and book calendar slots.", tag: "Productivity", color: "bg-yellow-100 text-yellow-800" },
    { title: "Data Extractor", description: "Extract structured data from PDFs and invoices.", tag: "Data", color: "bg-indigo-100 text-indigo-800" },
    { title: "Travel Planner", description: "Plan business travel itineraries and bookings.", tag: "Productivity", color: "bg-yellow-100 text-yellow-800" },
    { title: "Expense Tracker", description: "Categorize expenses from receipts.", tag: "Data", color: "bg-indigo-100 text-indigo-800" },
    { title: "Research Assistant", description: "Summarize academic papers and articles.", tag: "Productivity", color: "bg-yellow-100 text-yellow-800" },
    { title: "Translation Bot", description: "Translate documents between languages.", tag: "Productivity", color: "bg-yellow-100 text-yellow-800" },
    { title: "Simple Gemini Chat", description: "A simple chat agent powered exclusively by Gemini 1.5.", tag: "Support", color: "bg-blue-100 text-blue-800" },
];

export default function TemplatesPage() {
    const { user } = useUser();
    const router = useRouter();
    const createAgent = useMutation(api.agent.CreateAgent);
    const getUser = useMutation(api.user.CreateNewUser);

    // Search and Filter State
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [creatingTemplate, setCreatingTemplate] = useState<string | null>(null);

    const categories = ["All", "Support", "Sales", "Marketing", "Engineering", "HR", "Productivity", "Data"];

    // Filter Logic
    const filteredTemplates = TEMPLATES.filter(template => {
        const matchesCategory = selectedCategory === "All" || template.tag === selectedCategory;
        const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            template.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleUseTemplate = async (template: typeof TEMPLATES[0]) => {
        if (!user) {
            toast.error("Please login to create an agent");
            return;
        }

        try {
            setCreatingTemplate(template.title);

            // 1. Ensure user exists
            const convexUser = await getUser({
                name: user.fullName || "User",
                email: user.primaryEmailAddress?.emailAddress || "",
                imageUrl: user.imageUrl || "",
            });

            // 2. Get template data (Fallback to generic if specific missing)
            let data = TEMPLATE_DATA[template.title as keyof typeof TEMPLATE_DATA];
            if (!data) {
                // FALLBACK DATA so creation never fails
                data = {
                    nodes: [
                        { id: '1', type: 'StartNode', position: { x: 100, y: 100 }, data: { label: `Start ${template.tag}` } },
                        { id: '2', type: 'AgentNode', position: { x: 400, y: 100 }, data: { label: `${template.title} Agent`, settings: { model: 'gpt-4o', instruction: `You are a ${template.title}. ${template.description}` } } },
                        { id: '3', type: 'EndNode', position: { x: 800, y: 100 }, data: { label: 'End' } },
                    ],
                    edges: [
                        { id: 'e1-2', source: '1', target: '2' },
                        { id: 'e2-3', source: '2', target: '3' },
                    ]
                };
            }

            // 3. Create Agent
            const newAgentId = crypto.randomUUID();
            await createAgent({
                name: template.title,
                agentId: newAgentId,
                userId: convexUser._id,
                nodes: data.nodes,
                edges: data.edges,
            });

            toast.success("Agent created from template!");
            router.push(`/agent-builder/${newAgentId}`);

        } catch (error) {
            console.error(error);
            toast.error("Failed to create agent");
            setCreatingTemplate(null);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            <Header />
            <main className="flex-1 py-12">
                <div className="container mx-auto px-4">
                    <div className='mb-8'>
                        <Button variant="ghost" asChild className='mb-4 -ml-4 text-muted-foreground'>
                            <Link href="/dashboard">
                                <ArrowLeft className='mr-2 h-4 w-4' />
                                Back to Dashboard
                            </Link>
                        </Button>
                    </div>

                    {/* Hero Header */}
                    <div className="text-center mb-16 space-y-4">
                        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted/50">
                            <Sparkles className="mr-2 h-4 w-4 fill-yellow-500 text-yellow-500" />
                            {TEMPLATES.length}+ Ready to use templates
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                            Jumpstart your AI Agents
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Choose from our library of pre-built workflows. Customized for Sales, Support, Engineering, and more.
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-md mx-auto mt-8 relative">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Search templates..."
                                className="pl-10 h-12 text-base rounded-full shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Filters (Functional) */}
                    <div className="flex flex-wrap justify-center gap-2 mb-10">
                        {categories.map((filter) => (
                            <Button
                                key={filter}
                                variant={selectedCategory === filter ? "default" : "outline"}
                                size="sm"
                                className="rounded-full"
                                onClick={() => setSelectedCategory(filter)}
                            >
                                {filter}
                            </Button>
                        ))}
                    </div>

                    {/* Grid (Filtered) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTemplates.map((template, idx) => (
                            <Card key={idx} className="group hover:shadow-lg transition-all duration-200 border-muted">
                                <CardHeader>
                                    <div className="flex justify-between items-start mb-2">
                                        <Badge variant="secondary" className={template.color}>
                                            {template.tag}
                                        </Badge>
                                    </div>
                                    <CardTitle className="group-hover:text-primary transition-colors">{template.title}</CardTitle>
                                    <CardDescription className="line-clamp-2">{template.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <div className="h-32 bg-muted/30 rounded-lg flex items-center justify-center border border-dashed text-center p-4">
                                        <span className="text-muted-foreground text-xs font-medium">
                                            {template.tag} Workflow
                                            <br />
                                            (Start → AI → End)
                                        </span>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button
                                        className="w-full"
                                        onClick={() => handleUseTemplate(template)}
                                        disabled={creatingTemplate === template.title}
                                    >
                                        {creatingTemplate === template.title ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...
                                            </>
                                        ) : (
                                            "Use Template"
                                        )}
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}

                        {filteredTemplates.length === 0 && (
                            <div className="col-span-full text-center py-20 text-muted-foreground">
                                <p className="text-lg">No templates found matching "{searchQuery}" in {selectedCategory}.</p>
                                <Button variant="link" onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
                                    Clear filters
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
