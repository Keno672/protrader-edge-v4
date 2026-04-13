import { PageHeader } from "@/components/PageHeader";

const lessons = [
  "How the scan works",
  "How ARYA logic confirms a setup",
  "Support and resistance with accumulation",
  "Using news and macro without overtrading",
  "What makes an A+ setup"
];

export default function LearnPage() {
  return (
    <>
      <PageHeader title="Learn" description="Education for the public side should be simple, clean, and useful." />
      <div className="grid three">
        {lessons.map((lesson) => (
          <div key={lesson} className="card">
            <strong>{lesson}</strong>
            <p className="muted">Structured educational content goes here, gated by subscription tier where needed.</p>
          </div>
        ))}
      </div>
    </>
  );
}
