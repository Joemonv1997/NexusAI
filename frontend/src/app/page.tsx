"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Section = "chat" | "documents" | "approvals" | "analytics";

type DocumentItem = {
  id: string;
  filename: string;
  content_type?: string;
  size_bytes: number;
  status: "uploaded";
};

type Approval = {
  approval_id: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail || `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "chat" | "book" | "check" | "chart" | "arrow" | "upload";
  className?: string;
}) {
  const paths = {
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5Z" /><path d="M8 7h8M8 11h6" /></>,
    check: <path d="M20 6 9 17l-5-5" />,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    upload: <><path d="M12 16V4M7 9l5-5 5 5M5 20h14" /></>,
  };

  return (
    <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  );
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Home() {
  const [section, setSection] = useState<Section>("chat");
  const [prompt, setPrompt] = useState("");
  const [chatError, setChatError] = useState("");
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [analytics, setAnalytics] = useState<{ feedback_count: number; document_count: number } | null>(null);
  const [status, setStatus] = useState("Checking");
  const fileInput = useRef<HTMLInputElement>(null);

  async function loadDocuments() {
    setDocumentsLoading(true);
    try {
      setDocuments(await api<DocumentItem[]>("/api/v1/documents"));
    } catch {
      setDocuments([]);
    } finally {
      setDocumentsLoading(false);
    }
  }

  async function loadApprovals() {
    try {
      setApprovals(await api<Approval[]>("/api/v1/approvals"));
    } catch {
      setApprovals([]);
    }
  }

  useEffect(() => {
    let active = true;

    async function initialize() {
      const [documentsResult, approvalsResult, healthResult, analyticsResult] =
        await Promise.allSettled([
          api<DocumentItem[]>("/api/v1/documents"),
          api<Approval[]>("/api/v1/approvals"),
          api<{ status: string }>("/health/ready"),
          api<{ feedback_count: number; document_count: number }>("/api/v1/analytics"),
        ]);

      if (!active) return;
      setDocuments(documentsResult.status === "fulfilled" ? documentsResult.value : []);
      setApprovals(approvalsResult.status === "fulfilled" ? approvalsResult.value : []);
      setStatus(healthResult.status === "fulfilled" ? healthResult.value.status : "offline");
      setAnalytics(analyticsResult.status === "fulfilled" ? analyticsResult.value : null);
    }

    void initialize();
    return () => {
      active = false;
    };
  }, []);

  async function submitChat(event: FormEvent) {
    event.preventDefault();
    if (!prompt.trim()) return;
    setChatError("");
    try {
      await api("/api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: prompt }),
      });
    } catch (error) {
      setChatError(error instanceof Error ? error.message : "Chat request failed");
    }
  }

  async function uploadDocument(file: File) {
    const form = new FormData();
    form.append("file", file);
    await api<DocumentItem>("/api/v1/documents", { method: "POST", body: form });
    await loadDocuments();
  }

  async function deleteDocument(id: string) {
    await api(`/api/v1/documents/${id}`, { method: "DELETE" });
    await loadDocuments();
  }

  async function resolveApproval(id: string, action: "approve" | "reject") {
    await api(`/api/v1/approvals/${id}/${action}`, { method: "POST" });
    await loadApprovals();
  }

  const nav = [
    { id: "chat" as const, label: "Chat", icon: "chat" as const },
    { id: "documents" as const, label: "Documents", icon: "book" as const },
    { id: "approvals" as const, label: "Approvals", icon: "check" as const },
    { id: "analytics" as const, label: "Analytics", icon: "chart" as const },
  ];

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#20201d]">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-[248px] flex-col border-r border-[#e5e5df] bg-[#f1f1ed] px-3 py-4 max-md:hidden">
        <div className="mb-7 flex items-center gap-2 px-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#20201d] text-sm font-semibold text-white">N</div>
          <span className="text-[15px] font-semibold tracking-tight">Nexus AI</span>
        </div>
        <nav className="space-y-1">
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`flex h-10 w-full items-center gap-2.5 rounded-lg px-3 text-sm transition ${section === item.id ? "bg-white font-medium shadow-sm" : "text-[#686962] hover:bg-[#e7e7e1]"}`}
            >
              <Icon name={item.icon} className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto border-t border-[#dfdfd8] px-3 pt-4">
          <div className="flex items-center gap-2 text-xs text-[#777870]">
            <span className={`h-2 w-2 rounded-full ${status === "ready" ? "bg-[#69a36e]" : "bg-[#d69a63]"}`} />
            Backend {status}
          </div>
        </div>
      </aside>

      <section className="ml-[248px] min-h-screen max-md:ml-0">
        <header className="sticky top-0 z-10 flex h-[64px] items-center justify-between border-b border-[#e8e8e2] bg-[#f7f7f5]/95 px-8 backdrop-blur max-md:px-4">
          <div className="text-sm font-semibold">Nexus AI</div>
          <nav className="hidden gap-1 max-md:flex">
            {nav.map((item) => (
              <button key={item.id} onClick={() => setSection(item.id)} className={`rounded-md px-2 py-1.5 text-xs ${section === item.id ? "bg-white shadow-sm" : "text-[#777870]"}`}>
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        {section === "chat" && (
          <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-8 pb-16 max-md:px-4">
            <div className="w-full max-w-[720px]">
              <div className="mb-8 text-center">
                <h1 className="text-[32px] font-semibold tracking-[-0.035em]">How can I help you today?</h1>
                <p className="mt-2 text-sm text-[#777870]">Ask across your enterprise knowledge base.</p>
              </div>
              <form onSubmit={submitChat} className="rounded-2xl border border-[#deded7] bg-white p-2 shadow-[0_12px_40px_rgba(40,40,30,.07)]">
                <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Ask a question or describe a task..." className="h-[92px] w-full resize-none rounded-xl px-4 py-3 text-[15px] outline-none placeholder:text-[#aaaA9f]" />
                <div className="flex items-center justify-between px-2 pb-1">
                  <button type="button" onClick={() => setSection("documents")} className="rounded-lg px-2 py-1.5 text-xs font-medium text-[#777870] hover:bg-[#f2f2ee]">+ Add context</button>
                  <button type="submit" aria-label="Send message" className="grid h-9 w-9 place-items-center rounded-lg bg-[#20201d] text-white transition hover:bg-[#383832] disabled:cursor-not-allowed disabled:opacity-30" disabled={!prompt.trim()}>
                    <Icon name="arrow" className="h-4 w-4" />
                  </button>
                </div>
              </form>
              {chatError && <div className="mt-3 rounded-lg border border-[#eadac8] bg-[#fffaf2] px-4 py-3 text-sm text-[#8a6845]">{chatError}</div>}
            </div>
          </div>
        )}

        {section === "documents" && (
          <div className="mx-auto max-w-[980px] px-8 py-8 max-md:px-4">
            <div className="mb-6 flex items-end justify-between">
              <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#92938b]">Knowledge</p><h1 className="mt-1 text-2xl font-semibold tracking-tight">Documents</h1></div>
              <input ref={fileInput} type="file" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadDocument(file); event.target.value = ""; }} />
              <button onClick={() => fileInput.current?.click()} className="flex h-10 items-center gap-2 rounded-lg bg-[#20201d] px-4 text-sm font-medium text-white"><Icon name="upload" className="h-4 w-4" />Upload</button>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#e2e2dc] bg-white">
              {documentsLoading ? (
                <div className="p-8 text-center text-sm text-[#777870]">Loading documents...</div>
              ) : documents.length === 0 ? (
                <div className="p-10 text-center"><Icon name="book" className="mx-auto mb-3 h-7 w-7 text-[#aaaA9f]" /><p className="text-sm font-medium">No documents uploaded</p><p className="mt-1 text-xs text-[#92938b]">Upload a file to build the knowledge base.</p></div>
              ) : (
                <div className="divide-y divide-[#ecece6]">
                  {documents.map((document) => (
                    <div key={document.id} className="flex items-center gap-4 px-5 py-4">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f0f0ea]"><Icon name="book" className="h-4 w-4" /></div>
                      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{document.filename}</p><p className="mt-0.5 text-xs text-[#92938b]">{formatBytes(document.size_bytes)} · {document.status}</p></div>
                      <button onClick={() => void deleteDocument(document.id)} className="rounded-md px-2 py-1 text-xs text-[#a16a55] hover:bg-[#f9efea]">Delete</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {section === "approvals" && (
          <div className="mx-auto max-w-[980px] px-8 py-8 max-md:px-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#92938b]">Governance</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">Pending approvals</h1>
            <div className="mt-6 rounded-xl border border-[#e2e2dc] bg-white p-10 text-center">
              {approvals.length === 0 ? (
                <><Icon name="check" className="mx-auto mb-3 h-7 w-7 text-[#69a36e]" /><p className="text-sm font-medium">No actions require approval</p></>
              ) : approvals.map((approval) => (
                <div key={approval.approval_id} className="flex items-center justify-between border-b py-3 last:border-0">
                  <span className="text-sm">{approval.approval_id}</span>
                  <div className="flex gap-2">
                    <button onClick={() => void resolveApproval(approval.approval_id, "reject")} className="rounded-md border px-3 py-1.5 text-xs">Reject</button>
                    <button onClick={() => void resolveApproval(approval.approval_id, "approve")} className="rounded-md bg-[#20201d] px-3 py-1.5 text-xs text-white">Approve</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "analytics" && (
          <div className="mx-auto max-w-[980px] px-8 py-8 max-md:px-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#92938b]">Operations</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">Analytics</h1>
            <div className="mt-6 grid grid-cols-2 gap-4 max-md:grid-cols-1">
              <div className="rounded-xl border border-[#e2e2dc] bg-white p-6"><p className="text-xs text-[#92938b]">Documents</p><p className="mt-2 text-3xl font-semibold">{analytics?.document_count ?? "—"}</p></div>
              <div className="rounded-xl border border-[#e2e2dc] bg-white p-6"><p className="text-xs text-[#92938b]">Feedback submissions</p><p className="mt-2 text-3xl font-semibold">{analytics?.feedback_count ?? "—"}</p></div>
              <div className="col-span-2 rounded-xl border border-[#e2e2dc] bg-white p-6 max-md:col-span-1"><p className="text-xs text-[#92938b]">Backend status</p><div className="mt-3 flex items-center gap-2 text-sm"><span className={`h-2 w-2 rounded-full ${status === "ready" ? "bg-[#69a36e]" : "bg-[#d69a63]"}`} />{status}</div></div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
