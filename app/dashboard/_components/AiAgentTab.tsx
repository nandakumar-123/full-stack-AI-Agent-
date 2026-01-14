"use client";

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MyAgents from './MyAgents'

function AiAgentTab() {

  return (
    <div className='mt-10'>
      <MyAgents />
    </div>
  )
}

export default AiAgentTab;
