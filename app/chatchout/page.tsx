// app/chatchout/page.tsx
import type { Metadata } from "next";
import KnowledgeAssistantClient from "./KnowledgeAssistantClient";

export const metadata: Metadata = {
  title: "Knowledge Assistant - InsightAI",
  description: "Enterprise Knowledge Assistant",
};

export default function KnowledgeAssistantPage() {
  return <KnowledgeAssistantClient />;
}