"use client";

import React from 'react';
import CreateAgentSection from './_components/CreateAgentSection';
import AiAgentTab from './_components/AiAgentTab';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, LayoutTemplate } from 'lucide-react';
import Header from '@/components/Header';

const Dashboard = () => {
    return (
        <div className='min-h-screen bg-gray-50/50 flex flex-col w-full'>
            <Header />

            <main className='flex-1 px-8 py-8 w-full'>
                <div className='flex items-center justify-between mb-6'>
                    <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                        <Link href="/">
                            <ArrowLeft className='mr-2 h-4 w-4' />
                            Back to Home
                        </Link>
                    </Button>

                    <Button variant="outline" size="sm" asChild className="hidden md:flex">
                        <Link href="/templates">
                            <LayoutTemplate className='mr-2 h-4 w-4' />
                            Browse Templates
                        </Link>
                    </Button>
                </div>

                <div className='space-y-8'>
                    {/* Hero Section */}
                    <CreateAgentSection />

                    {/* Agents Grid */}
                    <div className='bg-background rounded-xl border p-6 shadow-sm'>
                        <div className="flex items-center justify-between mb-6 border-b pb-4">
                            <h2 className="text-xl font-bold tracking-tight">Your Agents</h2>
                            <Button variant="link" asChild className="md:hidden">
                                <Link href="/templates">Templates</Link>
                            </Button>
                        </div>
                        <AiAgentTab />
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Dashboard;