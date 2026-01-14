"use client";

import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import AgentFlowEditor from "@/components/AgentFlowEditor";
import { ArrowRight, Sparkles, Zap, Shield, Bot } from "lucide-react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  // Automatic redirect removed as per user request
  // Users will click "Get Started" to go to dashboard

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 px-4 space-y-10 text-center container mx-auto">
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
              <Sparkles className="mr-2 h-3 w-3 fill-yellow-500 text-yellow-500" />
              v1.0 Public Beta
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Build AI Agents Visually
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Drag, drop, and connect powerful AI nodes to create complex workflows without writing code.
              The most intuitive way to orchestrate LLMs.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
              <Button size="lg" className="h-12 px-8" asChild>
                <Link href="/dashboard">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8">
                View Templates
              </Button>
            </div>
          </div>

          {/* Editor Preview */}
          <div className="mt-16 mx-auto max-w-5xl rounded-xl border bg-card text-card-foreground shadow-xl">
            <div className="p-2 md:p-4">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                </div>
                <div className="text-xs text-muted-foreground font-mono">MyFirstAgent.flow</div>
              </div>
              <AgentFlowEditor />
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 bg-muted/50 border-t">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-background border shadow-sm">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Lightning Fast</h3>
                <p className="text-muted-foreground">Built on Next.js and Convex for real-time performance and instant deployment.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-background border shadow-sm">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Bot className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Advanced Models</h3>
                <p className="text-muted-foreground">Access GPT-4, Gemini, and Claude directly within your visual workflows.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-background border shadow-sm">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Secure by Design</h3>
                <p className="text-muted-foreground">Enterprise-grade security with role-based access control and encrypted credentials.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row mx-auto px-4">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © 2025 AgentBuilder. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}