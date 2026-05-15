const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

// ── Helpers ──────────────────────────────────────────────────────────────────
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randDate = () => {
  const d = new Date();
  d.setDate(d.getDate() - rand(1, 60));
  return d.toISOString();
};
const clients = [
  "Acme Corp",
  "TechStart",
  "BigCorp",
  "StartupXYZ",
  "Enterprise Inc",
  "GlobalTech",
  "NewVenture",
];
const descs = [
  "Sales call",
  "Product demo",
  "Discovery call",
  "Follow-up",
  "Onboarding",
  "Support call",
];
const pick = (arr) => arr[rand(0, arr.length - 1)];

function makeSession(i) {
  const started = new Date(Date.now() - rand(1, 60) * 86400000);
  const dur = rand(300, 3600);
  const ended = new Date(started.getTime() + dur * 1000);
  return {
    _id: `cs${i}`,
    user_id: "u2",
    status: "ended",
    client: pick(clients),
    description: pick(descs),
    started_at: started.toISOString(),
    ended_at: ended.toISOString(),
    total_duration_seconds: dur,
    language: ["en"],
    auto_gen_ai_response: false,
    save_transcript: true,
    transcript: null,
    transcript_final: false,
    ai_interactions: rand(0, 10),
    call_framework_id: null,
    participants: [
      { name: "Jane Smith", isUser: true },
      { name: "Client", isUser: false },
    ],
    ended_reason: "user_ended",
    createdAt: started.toISOString(),
    updatedAt: ended.toISOString(),
  };
}

// ── Routes ───────────────────────────────────────────────────────────────────
app.get("/health", (_, res) => res.json({ status: "ok" }));

app.get("/api/auth/profile", (req, res) => {
  const uid = req.headers["x-user-id"] || "u1";
  if (uid === "u1")
    return res.json({
      id: "u1",
      email: "john@example.com",
      firstName: "John",
      lastName: "Doe",
      login_method: "google",
      status: "active",
      is_hintro_admin: false,
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-06-20T14:30:00Z",
    });
  res.json({
    id: "u2",
    email: "om@example.com",
    firstName: "Om",
    lastName: "Shah",
    login_method: "google",
    status: "active",
    is_hintro_admin: false,
    createdAt: "2023-06-10T08:00:00Z",
    updatedAt: "2026-05-01T09:00:00Z",
  });
});

app.get("/api/auth/dashboard", (req, res) => {
  const uid = req.headers["x-user-id"] || "u1";
  if (uid === "u1")
    return res.json({
      user: { id: "u1", firstName: "John", lastName: "Doe" },
      subscription: null,
      usage: {
        kb_files: { used: 0, limit: 100, percentage: 0 },
        vocab_terms: 0,
        notes: 0,
      },
    });
  res.json({
    user: { id: "u2", firstName: "Om", lastName: "Shah" },
    subscription: {
      plan: "professional",
      billing_cycle: "monthly",
      status: "active",
    },
    usage: {
      kb_files: { used: 181, limit: 1000, percentage: 34 },
      vocab_terms: 104,
      notes: 24,
    },
  });
});

app.get("/api/call-sessions/stats", (req, res) => {
  const uid = req.headers["x-user-id"] || "u1";
  if (uid === "u1")
    return res.json({
      totalSessions: 0,
      averageDuration: 0,
      totalAIInteractions: 0,
      lastSession: [],
    });
  res.json({
    totalSessions: rand(1, 200),
    averageDuration: rand(1, 8000),
    totalAIInteractions: rand(1, 70),
    lastSession: [randDate(), randDate(), randDate()],
  });
});

app.get("/api/call-sessions", (req, res) => {
  const uid = req.headers["x-user-id"] || "u1";
  const limit = parseInt(req.query.limit) || 10;
  if (uid === "u1")
    return res.json({
      callSessions: [],
      pagination: {
        page: 1,
        limit,
        totalCount: 0,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false,
      },
    });
  const sessions = Array.from({ length: limit }, (_, i) => makeSession(i + 1));
  res.json({
    callSessions: sessions,
    pagination: {
      page: 1,
      limit,
      totalCount: limit,
      totalPages: 1,
      hasNextPage: false,
      hasPrevPage: false,
    },
  });
});

app.listen(3001, () =>
  console.log("✅ Mock server running at http://localhost:3001"),
);
