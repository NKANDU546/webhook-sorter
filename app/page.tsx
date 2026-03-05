"use client";

import { useState } from "react";

interface ValidationResult {
  success?: boolean;
  message?: string;
  [key: string]: unknown;
}

interface TestResult {
  word: string[];
}

export default function Home() {
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState("");
  const [validating, setValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [testInput, setTestInput] = useState("example");
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [testError, setTestError] = useState<string | null>(null);

  async function handleValidate(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !url) return;
    setValidating(true);
    setValidationResult(null);
    setValidationError(null);
    try {
      const endpoint = `https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task?url=${encodeURIComponent(url)}&email=${encodeURIComponent(email)}`;
      const res = await fetch(endpoint);
      const data = await res.json();
      setValidationResult(data);
    } catch (err) {
      setValidationError(err instanceof Error ? err.message : "Network error occurred");
    } finally {
      setValidating(false);
    }
  }

  async function handleTest(e: React.FormEvent) {
    e.preventDefault();
    if (!testInput) return;
    setTesting(true);
    setTestResult(null);
    setTestError(null);
    try {
      const res = await fetch("/api/sort-string", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: testInput }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setTestResult(data);
    } catch (err) {
      setTestError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setTesting(false);
    }
  }

  const isValidationSuccess =
    validationResult &&
    (validationResult.success === true ||
      JSON.stringify(validationResult).toLowerCase().includes("success"));

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100" style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* Subtle grid background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent w-full" />

      <div className="relative z-10 max-w-2xl mx-auto px-5 py-16">

        {/* Header */}
        <header className="mb-14">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-mono px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            POST /api/sort-string
          </div>
          <h1 className="text-5xl font-black tracking-tight text-white mb-4 leading-none">
            String Sorter<br />
            <span className="text-green-400">Webhook API</span>
          </h1>
          <p className="text-zinc-400 text-base leading-relaxed max-w-md">
            Send a JSON payload with a{" "}
            <code className="text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded text-sm font-mono">data</code>{" "}
            field. Get back characters sorted alphabetically as a{" "}
            <code className="text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded text-sm font-mono">word</code>{" "}
            array.
          </p>
        </header>

        {/* Endpoint reference */}
        <section className="mb-5 rounded-xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-zinc-800">
            <div className="w-2 h-2 rounded-full bg-zinc-600" />
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Endpoint Reference</span>
          </div>
          <div className="p-5 font-mono text-sm space-y-3">
            <div className="flex items-center gap-3">
              <span className="bg-green-500/20 text-green-400 text-xs px-2.5 py-1 rounded font-bold tracking-wide">POST</span>
              <span className="text-zinc-200">/api/sort-string</span>
            </div>
            <div className="h-px bg-zinc-800" />
            <div className="space-y-1.5">
              <p className="text-zinc-600 text-xs">// Request body</p>
              <p className="text-zinc-300">{`{ "data": "example" }`}</p>
            </div>
            <div className="h-px bg-zinc-800" />
            <div className="space-y-1.5">
              <p className="text-zinc-600 text-xs">// Response 200</p>
              <p className="text-green-400">{`{ "word": ["a","e","e","l","m","p","x"] }`}</p>
            </div>
          </div>
        </section>

        {/* Live tester */}
        <section className="mb-5 rounded-xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-zinc-800">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Live API Tester</span>
          </div>
          <div className="p-5">
            <form onSubmit={handleTest}>
              <label className="block text-xs text-zinc-500 font-mono uppercase tracking-wider mb-2">
                Input string
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  placeholder="Type any string..."
                  spellCheck={false}
                  className="flex-1 bg-zinc-950 border border-zinc-700 focus:border-green-500 rounded-lg px-4 py-2.5 text-zinc-100 font-mono text-sm outline-none transition-colors placeholder:text-zinc-600"
                />
                <button
                  type="submit"
                  disabled={testing || !testInput}
                  className="bg-green-500 hover:bg-green-400 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2"
                >
                  {testing ? (
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                  ) : "Run →"}
                </button>
              </div>
            </form>

            {testResult && (
              <div className="mt-4 animate-fade-up bg-zinc-950 border border-zinc-800 rounded-lg p-4 space-y-3">
                <p className="text-xs text-zinc-600 font-mono uppercase tracking-wider">Response</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-4">
                    <span className="text-zinc-600 font-mono text-xs w-12 pt-1 shrink-0">word</span>
                    <div className="flex flex-wrap gap-1.5">
                      {testResult.word.map((ch, i) => (
                        <span
                          key={i}
                          className="w-8 h-8 flex items-center justify-center bg-green-500/10 border border-green-500/25 rounded-md text-green-400 font-mono text-sm font-medium"
                        >
                          {ch === " " ? "·" : ch}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-zinc-600 font-mono text-xs w-12 shrink-0">joined</span>
                    <span className="text-green-400 font-mono text-lg tracking-widest font-semibold">
                      {testResult.word.join("")}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {testError && (
              <div className="mt-4 bg-red-500/10 border border-red-500/25 rounded-lg p-3 text-red-400 font-mono text-sm">
                ✗ {testError}
              </div>
            )}
          </div>
        </section>

        {/* Validator form */}
        <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-zinc-800">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Submit for Validation</span>
          </div>
          <div className="p-5">
            <form onSubmit={handleValidate} className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-500 font-mono uppercase tracking-wider mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-lg px-4 py-2.5 text-zinc-100 font-mono text-sm outline-none transition-colors placeholder:text-zinc-600"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 font-mono uppercase tracking-wider mb-2">
                  API endpoint URL
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://your-app.vercel.app/api/sort-string"
                  required
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-lg px-4 py-2.5 text-zinc-100 font-mono text-sm outline-none transition-colors placeholder:text-zinc-600"
                />
              </div>
              <button
                type="submit"
                disabled={validating || !email || !url}
                className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-950 font-bold text-sm py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {validating ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Validating…
                  </>
                ) : (
                  "Validate Endpoint →"
                )}
              </button>
            </form>

            {validationResult && (
              <div
                className={`mt-4 animate-fade-up border rounded-lg p-4 ${
                  isValidationSuccess
                    ? "bg-green-500/10 border-green-500/30"
                    : "bg-red-500/10 border-red-500/30"
                }`}
              >
                <p className="text-xs font-mono uppercase tracking-wider mb-2 text-zinc-500">
                  Validation Response
                </p>
                <pre className="text-sm font-mono text-zinc-300 whitespace-pre-wrap break-all">
                  {JSON.stringify(validationResult, null, 2)}
                </pre>
              </div>
            )}

            {validationError && (
              <div className="mt-4 bg-red-500/10 border border-red-500/25 rounded-lg p-3 text-red-400 font-mono text-sm">
                ✗ {validationError}
              </div>
            )}
          </div>
        </section>

        <footer className="mt-12 text-center text-zinc-700 font-mono text-xs">
          Next.js App Router · TypeScript · Tailwind CSS
        </footer>
      </div>
    </main>
  );
}