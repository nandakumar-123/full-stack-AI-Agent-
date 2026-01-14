"use client";

import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronRight, Book, Code, Terminal, Zap, ArrowLeft, Layers, Database } from "lucide-react";

export default function DocsPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            <Header />
            <div className="container mx-auto px-4 flex-1 flex flex-col md:flex-row gap-8 py-10">
                {/* Sidebar Navigation */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className='mb-6'>
                        <Button variant="outline" size="sm" asChild className='w-full justify-start'>
                            <Link href="/">
                                <ArrowLeft className='mr-2 h-4 w-4' />
                                Back to Home
                            </Link>
                        </Button>
                    </div>

                    <div className="sticky top-24 space-y-8">
                        <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                                <Book className="h-4 w-4" /> Getting Started
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground border-l ml-2 pl-4">
                                <li><a href="#intro" className="hover:text-primary block transition-colors">Introduction</a></li>
                                <li><a href="#features" className="hover:text-primary block transition-colors">Key Features</a></li>
                                <li><a href="#quickstart" className="hover:text-primary block transition-colors">Quick Start</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                                <Code className="h-4 w-4" /> Core Concepts
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground border-l ml-2 pl-4">
                                <li><a href="#agents" className="hover:text-primary block transition-colors">AI Agents</a></li>
                                <li><a href="#tools" className="hover:text-primary block transition-colors">Tool Integrations</a></li>
                                <li><a href="#templates" className="hover:text-primary block transition-colors">Templates Library</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                                <Terminal className="h-4 w-4" /> Advanced
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground border-l ml-2 pl-4">
                                <li><a href="#api" className="hover:text-primary block transition-colors">API & Webhooks</a></li>
                            </ul>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 max-w-4xl min-w-0 pb-20">
                    <article className="prose prose-slate dark:prose-invert max-w-none">

                        {/* Introduction */}
                        <section id="intro" className="scroll-mt-24">
                            <h1 className="text-4xl font-bold tracking-tight mb-6">Introduction to AgentBuilder</h1>
                            <p className="lead text-xl text-muted-foreground mb-8">
                                AgentBuilder is the fastest way to build, test, and deploy AI agents. Our visual editor allows you to orchestrate complex workflows involving LLMs, APIs, and custom logic without writing a single line of glue code.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mb-10">
                                <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                                    <Zap className="h-8 w-8 text-yellow-500 mb-4" />
                                    <h3 className="font-semibold text-lg mb-2">Visual Flow Editor</h3>
                                    <p className="text-muted-foreground text-sm">Drag and drop nodes to create powerful chains.</p>
                                </div>
                                <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                                    <Layers className="h-8 w-8 text-blue-500 mb-4" />
                                    <h3 className="font-semibold text-lg mb-2">30+ Templates</h3>
                                    <p className="text-muted-foreground text-sm">Start from a proven workflow for Sales, HR, or Support.</p>
                                </div>
                            </div>
                        </section>

                        <hr className="my-10" />

                        {/* Agents */}
                        <section id="agents" className="scroll-mt-24">
                            <h2>AI Agents</h2>
                            <p>
                                The core construction block is the <strong>Agent Node</strong>. Each agent is effectively an LLM instance with:
                            </p>
                            <ul>
                                <li><strong>Model Selection</strong>: Choose between GPT-4o, Claude 3.5 Sonnet, or Gemini 1.5 Pro.</li>
                                <li><strong>System Instructions</strong>: Define the persona and rules (e.g., "You coincide with a senior React engineer").</li>
                                <li><strong>Context</strong>: Agents can read inputs from previous nodes.</li>
                            </ul>
                        </section>

                        {/* Tools */}
                        <section id="tools" className="scroll-mt-24">
                            <h2>Tool Integrations (20+)</h2>
                            <p>
                                Give your agents hands to perform actions in the real world. We support:
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 not-prose">
                                <div className="p-3 border rounded-md text-sm font-medium">✨ Slack</div>
                                <div className="p-3 border rounded-md text-sm font-medium">📧 Gmail</div>
                                <div className="p-3 border rounded-md text-sm font-medium">🐙 GitHub</div>
                                <div className="p-3 border rounded-md text-sm font-medium">🎨 DALL-E 3</div>
                                <div className="p-3 border rounded-md text-sm font-medium">🔍 Google Search</div>
                                <div className="p-3 border rounded-md text-sm font-medium">📄 PDF Reader</div>
                            </div>
                        </section>

                        {/* Templates */}
                        <section id="templates" className="scroll-mt-24">
                            <h2>Template Library</h2>
                            <p>
                                Don't start from scratch. Our <Link href="/templates" className="text-primary underline">Templates page</Link> offers over 30 pre-configured workflows for various industries:
                            </p>
                            <ul>
                                <li><strong>Sales</strong>: Lead Qualifier, Competitor Tracker, Deal Closer.</li>
                                <li><strong>Marketing</strong>: SEO Optimizer, Tweet Generator, Newsletter Creator.</li>
                                <li><strong>Engineering</strong>: Code Reviewer, Bug Triager, Test Generator.</li>
                            </ul>
                            <div className="bg-muted p-4 rounded-lg my-4 not-prose border-l-4 border-primary">
                                <strong>Pro Tip:</strong> You can modify any template after creating it. Use them as a starting point!
                            </div>
                        </section>

                        <hr className="my-10" />

                        {/* QuickStart */}
                        <section id="quickstart" className="scroll-mt-24">
                            <h2>Quick Start Guide</h2>
                            <ol>
                                <li>Go to the <Link href="/dashboard" className="text-primary underline">Dashboard</Link>.</li>
                                <li>Click <strong>"Create New Agent"</strong> or pick a Template.</li>
                                <li>Drag nodes from the sidebar onto the canvas.</li>
                                <li>Connect them using the handle dots.</li>
                                <li>Click <strong>"Run"</strong> to test your workflow!</li>
                            </ol>
                        </section>

                        <div className="bg-primary/5 p-8 rounded-xl my-12 not-prose text-center">
                            <h4 className="font-bold text-2xl mb-2">Ready to build?</h4>
                            <p className="text-muted-foreground mb-6">Create your first agent in under 2 minutes.</p>
                            <div className="flex gap-4 justify-center">
                                <Button size="lg" asChild>
                                    <Link href="/dashboard">Go to Dashboard</Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <Link href="/templates">Browse Templates</Link>
                                </Button>
                            </div>
                        </div>

                    </article>
                </main>
            </div>
        </div>
    );
}
