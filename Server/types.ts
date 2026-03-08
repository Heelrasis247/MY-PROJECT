import React from "react";

export interface TechCategory {
  title: string;
  items: string[];
  icon: React.ReactNode;
}

export interface MetricData {
  time: string;
  latency: number;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}