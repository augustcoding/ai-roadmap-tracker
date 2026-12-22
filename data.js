// Study tracker data (generated). Structure and topic titles follow the CampusX AI Engineering Roadmap.
// Descriptions are original summaries, not copied from the site.
window.ROADMAP = {
 "meta": {
  "title": "AI Engineering Roadmap",
  "subtitle": "Study tracker",
  "source": "https://ai-engineer-roadmap-2026.vercel.app/",
  "sourceName": "CampusX AI Engineering Roadmap",
  "note": "Unofficial study tracker. Topic list and structure follow the CampusX AI Engineering Roadmap; descriptions are original summaries."
 },
 "phases": [
  {
   "id": 1,
   "name": "Foundations",
   "short": "Software, LLM basics, orchestration, prompting"
  },
  {
   "id": 2,
   "name": "Retrieval",
   "short": "Embeddings, vector search, RAG"
  },
  {
   "id": 3,
   "name": "Agentic",
   "short": "Agents and context engineering"
  },
  {
   "id": 4,
   "name": "Evaluation & Trust",
   "short": "Evals and AI security"
  },
  {
   "id": 5,
   "name": "Production",
   "short": "System design, LLMOps, managed platforms"
  },
  {
   "id": 6,
   "name": "Frontier & Proof",
   "short": "Multimodal, fine-tuning, projects"
  },
  {
   "id": 7,
   "name": "Interview",
   "short": "Interview preparation"
  }
 ],
 "levels": [
  {
   "n": 0,
   "phase": 1,
   "title": "Software Engineering Fundamentals",
   "summary": "Build, debug, test, and deploy real software before adding LLMs — the engineering base everything else rests on.",
   "prereq": "Nothing — this is the start",
   "weights": {
    "interview": 9,
    "job": 10
   },
   "modules": [
    {
     "id": "M0.1",
     "anchor": "m0-1",
     "name": "Python for AI Engineering",
     "sessions": 4,
     "topics": [
      {
       "id": "L0-M0.1-t0",
       "title": "Clean, idiomatic Python"
      },
      {
       "id": "L0-M0.1-t1",
       "title": "Core data structures"
      },
      {
       "id": "L0-M0.1-t2",
       "title": "Type hints & typed models"
      },
      {
       "id": "L0-M0.1-t3",
       "title": "Mutability, scope & failure modes"
      },
      {
       "id": "L0-M0.1-t4",
       "title": "Files, paths, env vars & serialization"
      },
      {
       "id": "L0-M0.1-t5",
       "title": "Sync vs async execution"
      },
      {
       "id": "L0-M0.1-t6",
       "title": "Environments & dependencies with uv"
      },
      {
       "id": "L0-M0.1-t7",
       "title": "Modules & packages"
      },
      {
       "id": "L0-M0.1-t8",
       "title": "Unit tests and debugging"
      }
     ]
    },
    {
     "id": "M0.2",
     "anchor": "m0-2",
     "name": "The Web: HTTP, REST & JSON",
     "sessions": 3,
     "topics": [
      {
       "id": "L0-M0.2-t0",
       "title": "The HTTP request/response cycle"
      },
      {
       "id": "L0-M0.2-t1",
       "title": "Methods & idempotency"
      },
      {
       "id": "L0-M0.2-t2",
       "title": "Status codes"
      },
      {
       "id": "L0-M0.2-t3",
       "title": "Headers, params, bodies & cookies"
      },
      {
       "id": "L0-M0.2-t4",
       "title": "Working with JSON"
      },
      {
       "id": "L0-M0.2-t5",
       "title": "RESTful resource design"
      },
      {
       "id": "L0-M0.2-t6",
       "title": "Authentication basics"
      },
      {
       "id": "L0-M0.2-t7",
       "title": "Inspecting APIs with curl & Postman"
      }
     ]
    },
    {
     "id": "M0.3",
     "anchor": "m0-3",
     "name": "Building APIs with FastAPI",
     "sessions": 3,
     "topics": [
      {
       "id": "L0-M0.3-t0",
       "title": "Routes, parameters & response models"
      },
      {
       "id": "L0-M0.3-t1",
       "title": "Validation with Pydantic"
      },
      {
       "id": "L0-M0.3-t2",
       "title": "Dependency injection"
      },
      {
       "id": "L0-M0.3-t3",
       "title": "Status codes & error responses"
      },
      {
       "id": "L0-M0.3-t4",
       "title": "Clean exception handling"
      },
      {
       "id": "L0-M0.3-t5",
       "title": "Generated OpenAPI docs"
      },
      {
       "id": "L0-M0.3-t6",
       "title": "Sync vs async endpoints"
      },
      {
       "id": "L0-M0.3-t7",
       "title": "Calling external services without blocking"
      },
      {
       "id": "L0-M0.3-t8",
       "title": "Startup, config & middleware"
      },
      {
       "id": "L0-M0.3-t9",
       "title": "Testing endpoints"
      }
     ]
    },
    {
     "id": "M0.4",
     "anchor": "m0-4",
     "name": "Data & Persistence Basics",
     "sessions": 2,
     "topics": [
      {
       "id": "L0-M0.4-t0",
       "title": "Relational data modeling"
      },
      {
       "id": "L0-M0.4-t1",
       "title": "SQL with PostgreSQL"
      },
      {
       "id": "L0-M0.4-t2",
       "title": "Indexes & query performance"
      },
      {
       "id": "L0-M0.4-t3",
       "title": "Connecting a database to the app"
      },
      {
       "id": "L0-M0.4-t4",
       "title": "Credentials outside source code"
      }
     ]
    },
    {
     "id": "M0.5",
     "anchor": "m0-5",
     "name": "Git & Collaboration",
     "sessions": 2,
     "topics": [
      {
       "id": "L0-M0.5-t0",
       "title": "Repos, commits, branches & remotes"
      },
      {
       "id": "L0-M0.5-t1",
       "title": "The branch → PR → merge workflow"
      },
      {
       "id": "L0-M0.5-t2",
       "title": "Commit messages & history"
      },
      {
       "id": "L0-M0.5-t3",
       "title": "Resolving merge conflicts"
      },
      {
       "id": "L0-M0.5-t4",
       "title": "Keeping secrets out with .gitignore"
      },
      {
       "id": "L0-M0.5-t5",
       "title": "Writing a README"
      },
      {
       "id": "L0-M0.5-t6",
       "title": "Code review & protected branches"
      }
     ]
    },
    {
     "id": "M0.6",
     "anchor": "m0-6",
     "name": "AI-Assisted Software Development",
     "sessions": 5,
     "topics": [
      {
       "id": "L0-M0.6-t0",
       "title": "Autocomplete → assistants → agents"
      },
      {
       "id": "L0-M0.6-t1",
       "title": "AI-assisted engineering vs vibe coding"
      },
      {
       "id": "L0-M0.6-t2",
       "title": "Explore, implement & debug with an agent"
      },
      {
       "id": "L0-M0.6-t3",
       "title": "The verification loop"
      },
      {
       "id": "L0-M0.6-t4",
       "title": "Minimum useful context"
      },
      {
       "id": "L0-M0.6-t5",
       "title": "CLAUDE.md as project memory"
      },
      {
       "id": "L0-M0.6-t6",
       "title": "Spec-driven development & planning"
      },
      {
       "id": "L0-M0.6-t7",
       "title": "Slash commands & Skills"
      },
      {
       "id": "L0-M0.6-t8",
       "title": "Skills worth building"
      },
      {
       "id": "L0-M0.6-t9",
       "title": "Delegating to subagents"
      },
      {
       "id": "L0-M0.6-t10",
       "title": "External systems through MCP"
      },
      {
       "id": "L0-M0.6-t11",
       "title": "Hooks for deterministic checks"
      },
      {
       "id": "L0-M0.6-t12",
       "title": "Plugins as capability bundles"
      },
      {
       "id": "L0-M0.6-t13",
       "title": "Skills that transfer across agents"
      }
     ]
    },
    {
     "id": "M0.7",
     "anchor": "m0-7",
     "name": "Containers & Deployment",
     "sessions": 2,
     "topics": [
      {
       "id": "L0-M0.7-t0",
       "title": "App vs environment vs machine"
      },
      {
       "id": "L0-M0.7-t1",
       "title": "Containers & images"
      },
      {
       "id": "L0-M0.7-t2",
       "title": "Writing and running a Dockerfile"
      },
      {
       "id": "L0-M0.7-t3",
       "title": "Layers, logs & startup failures"
      },
      {
       "id": "L0-M0.7-t4",
       "title": "Containerizing a FastAPI app"
      },
      {
       "id": "L0-M0.7-t5",
       "title": "Deploying to a public URL"
      },
      {
       "id": "L0-M0.7-t6",
       "title": "Production env vars & secrets"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L0-cap0",
     "anchor": "ship-m0-8",
     "title": "Capstone: Ship a No-AI REST Service",
     "topics": [
      {
       "id": "L0-cap0-t0",
       "title": "The full no-AI stack"
      },
      {
       "id": "L0-cap0-t1",
       "title": "Choosing a realistic domain"
      },
      {
       "id": "L0-cap0-t2",
       "title": "REST endpoints with persistent CRUD"
      },
      {
       "id": "L0-cap0-t3",
       "title": "An external API integration"
      },
      {
       "id": "L0-cap0-t4",
       "title": "Handling every failure path"
      },
      {
       "id": "L0-cap0-t5",
       "title": "Tests, config & logging"
      },
      {
       "id": "L0-cap0-t6",
       "title": "Clean repo and README"
      },
      {
       "id": "L0-cap0-t7",
       "title": "Docker packaging & deployment"
      },
      {
       "id": "L0-cap0-t8",
       "title": "Verifying the deployed API"
      },
      {
       "id": "L0-cap0-t9",
       "title": "Coding agent during the build"
      },
      {
       "id": "L0-cap0-t10",
       "title": "Diff review before accepting"
      },
      {
       "id": "L0-cap0-t11",
       "title": "Validating generated code"
      },
      {
       "id": "L0-cap0-t12",
       "title": "Explain it without the agent"
      },
      {
       "id": "L0-cap0-t13",
       "title": "Document one AI failure"
      }
     ],
     "result": "A deployed no-AI REST service that someone else can clone, run, test, and inspect over HTTP."
    }
   ]
  },
  {
   "n": 1,
   "phase": 1,
   "title": "LLM 101",
   "summary": "Understand how LLMs work under the hood, what they can and cannot do, and how to pick the right model.",
   "prereq": "None",
   "weights": {
    "interview": 8,
    "job": 7
   },
   "modules": [
    {
     "id": "M1.1",
     "anchor": "m1-1",
     "name": "What an LLM Actually Is",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.1-t0",
       "title": "Next-token prediction"
      },
      {
       "id": "L1-M1.1-t1",
       "title": "What an LLM is not"
      },
      {
       "id": "L1-M1.1-t2",
       "title": "Why one model does many tasks"
      },
      {
       "id": "L1-M1.1-t3",
       "title": "Where capability comes from"
      }
     ]
    },
    {
     "id": "M1.2",
     "anchor": "m1-2",
     "name": "Tokenization",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.2-t0",
       "title": "Characters, words & tokens"
      },
      {
       "id": "L1-M1.2-t1",
       "title": "Tokenizing across languages & code"
      },
      {
       "id": "L1-M1.2-t2",
       "title": "Why tokens drive cost and latency"
      }
     ]
    },
    {
     "id": "M1.3",
     "anchor": "m1-3",
     "name": "Inside an LLM: Embeddings, Attention & Transformers",
     "sessions": 3,
     "topics": [
      {
       "id": "L1-M1.3-t0",
       "title": "From token IDs to embeddings"
      },
      {
       "id": "L1-M1.3-t1",
       "title": "What parameter counts mean"
      },
      {
       "id": "L1-M1.3-t2",
       "title": "Why bigger is not automatically better"
      },
      {
       "id": "L1-M1.3-t3",
       "title": "The intuition behind attention"
      },
      {
       "id": "L1-M1.3-t4",
       "title": "Queries, keys, values & causal attention"
      },
      {
       "id": "L1-M1.3-t5",
       "title": "Dense models"
      },
      {
       "id": "L1-M1.3-t6",
       "title": "Mixture-of-Experts & routing"
      },
      {
       "id": "L1-M1.3-t7",
       "title": "Total vs active parameters"
      },
      {
       "id": "L1-M1.3-t8",
       "title": "What MoE changes in practice"
      },
      {
       "id": "L1-M1.3-t9",
       "title": "Reading MoE model cards"
      }
     ]
    },
    {
     "id": "M1.4",
     "anchor": "m1-4",
     "name": "How LLMs Learn",
     "sessions": 2,
     "topics": [
      {
       "id": "L1-M1.4-t0",
       "title": "Pretraining & self-supervision"
      },
      {
       "id": "L1-M1.4-t1",
       "title": "What pretraining teaches"
      },
      {
       "id": "L1-M1.4-t2",
       "title": "Memorization vs generalization"
      },
      {
       "id": "L1-M1.4-t3",
       "title": "The post-training pipeline"
      },
      {
       "id": "L1-M1.4-t4",
       "title": "SFT, RLHF & preference optimization"
      },
      {
       "id": "L1-M1.4-t5",
       "title": "Why chat models behave as they do"
      }
     ]
    },
    {
     "id": "M1.5",
     "anchor": "m1-5",
     "name": "How LLM Inference Works",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.5-t0",
       "title": "What happens after you send a prompt"
      },
      {
       "id": "L1-M1.5-t1",
       "title": "Prefill vs decode"
      },
      {
       "id": "L1-M1.5-t2",
       "title": "Tokens, TTFT & total latency"
      },
      {
       "id": "L1-M1.5-t3",
       "title": "KV caching"
      },
      {
       "id": "L1-M1.5-t4",
       "title": "Why inference mechanics drive cost"
      }
     ]
    },
    {
     "id": "M1.6",
     "anchor": "m1-6",
     "name": "Sampling & Generation Parameters",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.6-t0",
       "title": "From probabilities to a chosen token"
      },
      {
       "id": "L1-M1.6-t1",
       "title": "Temperature, top-p, top-k & penalties"
      },
      {
       "id": "L1-M1.6-t2",
       "title": "Matching randomness to the task"
      },
      {
       "id": "L1-M1.6-t3",
       "title": "Differences across model APIs"
      }
     ]
    },
    {
     "id": "M1.7",
     "anchor": "m1-7",
     "name": "Reasoning Models & Test-Time Compute",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.7-t0",
       "title": "Why some models think longer"
      },
      {
       "id": "L1-M1.7-t1",
       "title": "Test-time compute & thinking budgets"
      },
      {
       "id": "L1-M1.7-t2",
       "title": "Where reasoning helps"
      },
      {
       "id": "L1-M1.7-t3",
       "title": "Where reasoning is unnecessary"
      },
      {
       "id": "L1-M1.7-t4",
       "title": "The quality / cost / latency trade-off"
      },
      {
       "id": "L1-M1.7-t5",
       "title": "Prompting reasoning models"
      }
     ]
    },
    {
     "id": "M1.8",
     "anchor": "m1-8",
     "name": "The Context Window",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.8-t0",
       "title": "What occupies the context window"
      },
      {
       "id": "L1-M1.8-t1",
       "title": "Context ≠ knowledge ≠ memory"
      },
      {
       "id": "L1-M1.8-t2",
       "title": "What goes wrong in long contexts"
      },
      {
       "id": "L1-M1.8-t3",
       "title": "Why a big window is not enough"
      }
     ]
    },
    {
     "id": "M1.9",
     "anchor": "m1-9",
     "name": "LLM Capabilities & Failure Modes",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.9-t0",
       "title": "Common strengths"
      },
      {
       "id": "L1-M1.9-t1",
       "title": "Common failure modes"
      },
      {
       "id": "L1-M1.9-t2",
       "title": "Why hallucination happens"
      },
      {
       "id": "L1-M1.9-t3",
       "title": "Asking \"how reliably?\" instead of \"can it?\""
      }
     ]
    },
    {
     "id": "M1.10",
     "anchor": "m1-10",
     "name": "Understanding the Model Landscape",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.10-t0",
       "title": "Closed and API models"
      },
      {
       "id": "L1-M1.10-t1",
       "title": "Open-weight models"
      },
      {
       "id": "L1-M1.10-t2",
       "title": "Managed platforms & hosted open weights"
      },
      {
       "id": "L1-M1.10-t3",
       "title": "Other useful distinctions"
      },
      {
       "id": "L1-M1.10-t4",
       "title": "There is no universally best LLM"
      },
      {
       "id": "L1-M1.10-t5",
       "title": "Knowledge cutoffs"
      },
      {
       "id": "L1-M1.10-t6",
       "title": "Versions, snapshots & deprecations"
      },
      {
       "id": "L1-M1.10-t7",
       "title": "Open-weight licensing"
      }
     ]
    },
    {
     "id": "M1.11",
     "anchor": "m1-11",
     "name": "Benchmarks & Leaderboards",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.11-t0",
       "title": "What a benchmark is"
      },
      {
       "id": "L1-M1.11-t1",
       "title": "Benchmarks quoted on model cards"
      },
      {
       "id": "L1-M1.11-t2",
       "title": "Kinds of leaderboard"
      },
      {
       "id": "L1-M1.11-t3",
       "title": "Why rank does not transfer"
      },
      {
       "id": "L1-M1.11-t4",
       "title": "What inflates published scores"
      },
      {
       "id": "L1-M1.11-t5",
       "title": "From leaderboard to shortlist"
      }
     ]
    },
    {
     "id": "M1.12",
     "anchor": "m1-12",
     "name": "Choosing the Right Model",
     "sessions": 1,
     "topics": [
      {
       "id": "L1-M1.12-t0",
       "title": "Eight dimensions for model choice"
      },
      {
       "id": "L1-M1.12-t1",
       "title": "Capability"
      },
      {
       "id": "L1-M1.12-t2",
       "title": "Quality"
      },
      {
       "id": "L1-M1.12-t3",
       "title": "Latency"
      },
      {
       "id": "L1-M1.12-t4",
       "title": "Cost"
      },
      {
       "id": "L1-M1.12-t5",
       "title": "Context"
      },
      {
       "id": "L1-M1.12-t6",
       "title": "Modalities"
      },
      {
       "id": "L1-M1.12-t7",
       "title": "Privacy & deployment"
      },
      {
       "id": "L1-M1.12-t8",
       "title": "Product features"
      },
      {
       "id": "L1-M1.12-t9",
       "title": "Reading model cards & pricing pages"
      },
      {
       "id": "L1-M1.12-t10",
       "title": "Why benchmarks alone are not enough"
      },
      {
       "id": "L1-M1.12-t11",
       "title": "The selection workflow"
      }
     ]
    }
   ],
   "capstones": []
  },
  {
   "n": 2,
   "phase": 1,
   "title": "Working with LLM APIs (Orchestration)",
   "summary": "Turn single model calls into dependable workflows: messages, streaming, structured output, tools, concurrency, error handling, and observability.",
   "prereq": "Level 1 · LLM 101",
   "weights": {
    "interview": 8,
    "job": 10
   },
   "modules": [
    {
     "id": "M2.1",
     "anchor": "m2-1",
     "name": "First API calls & conversation state",
     "sessions": 2,
     "topics": [
      {
       "id": "L2-M2.1-t0",
       "title": "Messages, roles & usage metadata"
      },
      {
       "id": "L2-M2.1-t1",
       "title": "APIs are stateless"
      },
      {
       "id": "L2-M2.1-t2",
       "title": "Application state vs model context"
      },
      {
       "id": "L2-M2.1-t3",
       "title": "Managing API keys safely"
      },
      {
       "id": "L2-M2.1-t4",
       "title": "Inspecting the full response object"
      }
     ]
    },
    {
     "id": "M2.2",
     "anchor": "m2-2",
     "name": "Streaming",
     "sessions": 1,
     "topics": [
      {
       "id": "L2-M2.2-t0",
       "title": "Rendering output incrementally"
      },
      {
       "id": "L2-M2.2-t1",
       "title": "TTFT & perceived latency"
      },
      {
       "id": "L2-M2.2-t2",
       "title": "Accumulating and interrupting streams"
      }
     ]
    },
    {
     "id": "M2.3",
     "anchor": "m2-3",
     "name": "LangChain fundamentals",
     "sessions": 2,
     "topics": [
      {
       "id": "L2-M2.3-t0",
       "title": "Why orchestration libraries exist"
      },
      {
       "id": "L2-M2.3-t1",
       "title": "Models, templates & output parsers"
      },
      {
       "id": "L2-M2.3-t2",
       "title": "Working across providers"
      },
      {
       "id": "L2-M2.3-t3",
       "title": "Composing pipelines with runnables"
      },
      {
       "id": "L2-M2.3-t4",
       "title": "Raw SDK vs LangChain"
      },
      {
       "id": "L2-M2.3-t5",
       "title": "LangChain is a layer, not the model"
      }
     ]
    },
    {
     "id": "M2.4",
     "anchor": "m2-4",
     "name": "Structured outputs",
     "sessions": 2,
     "topics": [
      {
       "id": "L2-M2.4-t0",
       "title": "Schema-constrained generation"
      },
      {
       "id": "L2-M2.4-t1",
       "title": "Defining schemas"
      },
      {
       "id": "L2-M2.4-t2",
       "title": "Provider-native vs framework support"
      },
      {
       "id": "L2-M2.4-t3",
       "title": "Validating before use"
      },
      {
       "id": "L2-M2.4-t4",
       "title": "Syntactic validity vs semantic correctness"
      },
      {
       "id": "L2-M2.4-t5",
       "title": "Generate → validate → repair"
      }
     ]
    },
    {
     "id": "M2.5",
     "anchor": "m2-5",
     "name": "Function / tool calling",
     "sessions": 3,
     "topics": [
      {
       "id": "L2-M2.5-t0",
       "title": "Who chooses and who executes"
      },
      {
       "id": "L2-M2.5-t1",
       "title": "Defining a tool"
      },
      {
       "id": "L2-M2.5-t2",
       "title": "The full tool-calling loop"
      },
      {
       "id": "L2-M2.5-t3",
       "title": "Tool-call IDs & returning results"
      },
      {
       "id": "L2-M2.5-t4",
       "title": "Provider APIs vs LangChain tools"
      },
      {
       "id": "L2-M2.5-t5",
       "title": "Sequential, repeated & parallel calls"
      },
      {
       "id": "L2-M2.5-t6",
       "title": "Tool failures & malformed arguments"
      }
     ]
    },
    {
     "id": "M2.6",
     "anchor": "m2-6",
     "name": "Designing good tools",
     "sessions": 1,
     "topics": [
      {
       "id": "L2-M2.6-t0",
       "title": "Names, descriptions & types"
      },
      {
       "id": "L2-M2.6-t1",
       "title": "Ambiguous & overlapping tools"
      },
      {
       "id": "L2-M2.6-t2",
       "title": "Too many undifferentiated tools"
      },
      {
       "id": "L2-M2.6-t3",
       "title": "Treating arguments as untrusted"
      },
      {
       "id": "L2-M2.6-t4",
       "title": "Tool descriptions are context"
      }
     ]
    },
    {
     "id": "M2.7",
     "anchor": "m2-7",
     "name": "Multi-step LLM workflows",
     "sessions": 1,
     "topics": [
      {
       "id": "L2-M2.7-t0",
       "title": "Beyond prompt → model → answer"
      },
      {
       "id": "L2-M2.7-t1",
       "title": "Sequential, routed & fan-out patterns"
      },
      {
       "id": "L2-M2.7-t2",
       "title": "When to split a task"
      },
      {
       "id": "L2-M2.7-t3",
       "title": "Building by hand, then composing"
      },
      {
       "id": "L2-M2.7-t4",
       "title": "Workflows vs agents"
      }
     ]
    },
    {
     "id": "M2.8",
     "anchor": "m2-8",
     "name": "Async, concurrency & batching",
     "sessions": 1,
     "topics": [
      {
       "id": "L2-M2.8-t0",
       "title": "When concurrency helps"
      },
      {
       "id": "L2-M2.8-t1",
       "title": "Running requests concurrently"
      },
      {
       "id": "L2-M2.8-t2",
       "title": "Bounded concurrency & rate limits"
      },
      {
       "id": "L2-M2.8-t3",
       "title": "Async and batch execution"
      },
      {
       "id": "L2-M2.8-t4",
       "title": "The throughput / cost trade-off"
      }
     ]
    },
    {
     "id": "M2.9",
     "anchor": "m2-9",
     "name": "Robustness: retries, timeouts & fallbacks",
     "sessions": 2,
     "topics": [
      {
       "id": "L2-M2.9-t0",
       "title": "Common API failures"
      },
      {
       "id": "L2-M2.9-t1",
       "title": "What to retry and what to fail fast"
      },
      {
       "id": "L2-M2.9-t2",
       "title": "Backoff, jitter, timeouts & degradation"
      },
      {
       "id": "L2-M2.9-t3",
       "title": "Model and provider fallbacks"
      },
      {
       "id": "L2-M2.9-t4",
       "title": "Failures at the LLM and tool levels"
      },
      {
       "id": "L2-M2.9-t5",
       "title": "Where reliability logic belongs"
      }
     ]
    },
    {
     "id": "M2.10",
     "anchor": "m2-10",
     "name": "Cost, usage & observability",
     "sessions": 1,
     "topics": [
      {
       "id": "L2-M2.10-t0",
       "title": "What to record per request"
      },
      {
       "id": "L2-M2.10-t1",
       "title": "Interactions as traces"
      },
      {
       "id": "L2-M2.10-t2",
       "title": "Finding the failing step"
      },
      {
       "id": "L2-M2.10-t3",
       "title": "Tracing a full workflow"
      },
      {
       "id": "L2-M2.10-t4",
       "title": "Logging you can actually debug with"
      }
     ]
    },
    {
     "id": "M2.11",
     "anchor": "m2-11",
     "name": "Other orchestration frameworks",
     "sessions": 2,
     "topics": [
      {
       "id": "L2-M2.11-t0",
       "title": "LangChain is one approach among many"
      },
      {
       "id": "L2-M2.11-t1",
       "title": "LlamaIndex"
      },
      {
       "id": "L2-M2.11-t2",
       "title": "Graph & state-machine orchestration"
      },
      {
       "id": "L2-M2.11-t3",
       "title": "LangGraph"
      },
      {
       "id": "L2-M2.11-t4",
       "title": "DSPy"
      },
      {
       "id": "L2-M2.11-t5",
       "title": "Comparing orchestration approaches"
      },
      {
       "id": "L2-M2.11-t6",
       "title": "Choosing one for your application"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L2-cap0",
     "anchor": "ship-m2-12",
     "title": "Capstone: streaming tool-using assistant",
     "topics": [
      {
       "id": "L2-cap0-t0",
       "title": "A streaming assistant with real tools"
      },
      {
       "id": "L2-cap0-t1",
       "title": "Sequential or parallel tool use"
      },
      {
       "id": "L2-cap0-t2",
       "title": "Structured outputs, retries & timeouts"
      },
      {
       "id": "L2-cap0-t3",
       "title": "Recording usage, latency & cost"
      },
      {
       "id": "L2-cap0-t4",
       "title": "Building on LangChain, explaining the raw calls"
      },
      {
       "id": "L2-cap0-t5",
       "title": "LLM + software + tools + reliability"
      }
     ],
     "result": "A streaming assistant that can use tools end to end."
    }
   ]
  },
  {
   "n": 3,
   "phase": 1,
   "title": "Prompt Engineering",
   "summary": "Write prompts that make model behavior more consistent and predictable.",
   "prereq": "Level 2 · Working with LLM APIs (Orchestration)",
   "weights": {
    "interview": 5,
    "job": 8
   },
   "modules": [
    {
     "id": "M3.1",
     "anchor": "m3-1",
     "name": "Anatomy of a prompt",
     "sessions": 1,
     "topics": [
      {
       "id": "L3-M3.1-t0",
       "title": "The parts of a prompt"
      },
      {
       "id": "L3-M3.1-t1",
       "title": "Roles & instruction priority"
      },
      {
       "id": "L3-M3.1-t2",
       "title": "Separating instructions from data"
      }
     ]
    },
    {
     "id": "M3.2",
     "anchor": "m3-2",
     "name": "Zero-shot & few-shot prompting",
     "sessions": 2,
     "topics": [
      {
       "id": "L3-M3.2-t0",
       "title": "When examples are needed"
      },
      {
       "id": "L3-M3.2-t1",
       "title": "Designing few-shot examples"
      },
      {
       "id": "L3-M3.2-t2",
       "title": "Example quality, diversity & order"
      },
      {
       "id": "L3-M3.2-t3",
       "title": "Few-shot vs fine-tuning"
      }
     ]
    },
    {
     "id": "M3.3",
     "anchor": "m3-3",
     "name": "Reasoning & decomposition",
     "sessions": 1,
     "topics": [
      {
       "id": "L3-M3.3-t0",
       "title": "When to prompt for reasoning"
      },
      {
       "id": "L3-M3.3-t1",
       "title": "When reasoning is unnecessary"
      },
      {
       "id": "L3-M3.3-t2",
       "title": "Decomposing complex tasks"
      },
      {
       "id": "L3-M3.3-t3",
       "title": "Prompting reasoning models"
      }
     ]
    },
    {
     "id": "M3.4",
     "anchor": "m3-4",
     "name": "System prompt design",
     "sessions": 2,
     "topics": [
      {
       "id": "L3-M3.4-t0",
       "title": "What belongs in a system prompt"
      },
      {
       "id": "L3-M3.4-t1",
       "title": "Stable rules vs task instructions"
      },
      {
       "id": "L3-M3.4-t2",
       "title": "Handling missing or out-of-scope input"
      },
      {
       "id": "L3-M3.4-t3",
       "title": "Lightweight behavioural guardrails"
      }
     ]
    },
    {
     "id": "M3.5",
     "anchor": "m3-5",
     "name": "Controlling output",
     "sessions": 1,
     "topics": [
      {
       "id": "L3-M3.5-t0",
       "title": "Controlling style, length & format"
      },
      {
       "id": "L3-M3.5-t1",
       "title": "When prompting is not enough"
      },
      {
       "id": "L3-M3.5-t2",
       "title": "Semantic instruction vs format enforcement"
      }
     ]
    },
    {
     "id": "M3.6",
     "anchor": "m3-6",
     "name": "Prompt reliability & debugging",
     "sessions": 2,
     "topics": [
      {
       "id": "L3-M3.6-t0",
       "title": "Diagnosing prompt failures"
      },
      {
       "id": "L3-M3.6-t1",
       "title": "Building a small test set"
      },
      {
       "id": "L3-M3.6-t2",
       "title": "Comparing versions on the same examples"
      },
      {
       "id": "L3-M3.6-t3",
       "title": "Reducing variance & regressions"
      }
     ]
    },
    {
     "id": "M3.7",
     "anchor": "m3-7",
     "name": "Prompt versioning, cost & caching",
     "sessions": 1,
     "topics": [
      {
       "id": "L3-M3.7-t0",
       "title": "Versioning prompts like code"
      },
      {
       "id": "L3-M3.7-t1",
       "title": "Comparing on quality, latency & cost"
      },
      {
       "id": "L3-M3.7-t2",
       "title": "Trimming unnecessary context"
      },
      {
       "id": "L3-M3.7-t3",
       "title": "Prompt caching & reusable prefixes"
      }
     ]
    },
    {
     "id": "M3.8",
     "anchor": "m3-8",
     "name": "Prompt injection basics",
     "sessions": 1,
     "topics": [
      {
       "id": "L3-M3.8-t0",
       "title": "What prompt injection is"
      },
      {
       "id": "L3-M3.8-t1",
       "title": "Recognising override attempts"
      },
      {
       "id": "L3-M3.8-t2",
       "title": "Wording is not a security boundary"
      },
      {
       "id": "L3-M3.8-t3",
       "title": "Deeper defences come later"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L3-cap0",
     "anchor": "ship-l3 capstone",
     "title": "Optimize a Real Prompt",
     "topics": [
      {
       "id": "L3-cap0-t0",
       "title": "Choosing a realistic task"
      },
      {
       "id": "L3-cap0-t1",
       "title": "A test set and competing prompt versions"
      },
      {
       "id": "L3-cap0-t2",
       "title": "Correctness"
      },
      {
       "id": "L3-cap0-t3",
       "title": "Instruction following"
      },
      {
       "id": "L3-cap0-t4",
       "title": "Output-format adherence"
      },
      {
       "id": "L3-cap0-t5",
       "title": "Consistency"
      },
      {
       "id": "L3-cap0-t6",
       "title": "Token usage"
      },
      {
       "id": "L3-cap0-t7",
       "title": "Latency & cost"
      },
      {
       "id": "L3-cap0-t8",
       "title": "Choosing on measurement, not intuition"
      }
     ],
     "result": "A real prompt improved through a measured, iterative process."
    }
   ]
  },
  {
   "n": 4,
   "phase": 2,
   "title": "RAG",
   "summary": "Build the retrieval layer — ingestion, chunking, embeddings, vector search, hybrid search — and ground models in your own data.",
   "prereq": "Level 3 · Prompt Engineering",
   "weights": {
    "interview": 10,
    "job": 9
   },
   "modules": [
    {
     "id": "M4.1",
     "anchor": "m4-1",
     "name": "Data ingestion & document processing",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.1-t0",
       "title": "Extracting from PDFs, HTML & DOCX"
      },
      {
       "id": "L4-M4.1-t1",
       "title": "Cleaning while keeping structure"
      },
      {
       "id": "L4-M4.1-t2",
       "title": "Duplicates, updates & re-indexing"
      }
     ]
    },
    {
     "id": "M4.2",
     "anchor": "m4-2",
     "name": "Chunking strategies",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.2-t0",
       "title": "Why documents must be split"
      },
      {
       "id": "L4-M4.2-t1",
       "title": "Fixed, recursive, structural & semantic"
      },
      {
       "id": "L4-M4.2-t2",
       "title": "Size, overlap, boundaries & metadata"
      },
      {
       "id": "L4-M4.2-t3",
       "title": "Precise chunks vs context-rich chunks"
      }
     ]
    },
    {
     "id": "M4.3",
     "anchor": "m4-3",
     "name": "Embeddings fundamentals",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.3-t0",
       "title": "What an embedding represents"
      },
      {
       "id": "L4-M4.3-t1",
       "title": "Generating embeddings"
      },
      {
       "id": "L4-M4.3-t2",
       "title": "Choosing an embedding model"
      },
      {
       "id": "L4-M4.3-t3",
       "title": "Vector spaces cannot be mixed"
      }
     ]
    },
    {
     "id": "M4.4",
     "anchor": "m4-4",
     "name": "Similarity & semantic search",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.4-t0",
       "title": "Cosine, dot product & Euclidean"
      },
      {
       "id": "L4-M4.4-t1",
       "title": "Semantic search from scratch"
      },
      {
       "id": "L4-M4.4-t2",
       "title": "Semantic similarity vs keyword match"
      },
      {
       "id": "L4-M4.4-t3",
       "title": "Where semantic search fails"
      }
     ]
    },
    {
     "id": "M4.5",
     "anchor": "m4-5",
     "name": "Vector databases & ANN search",
     "sessions": 3,
     "topics": [
      {
       "id": "L4-M4.5-t0",
       "title": "Storing vectors in pgvector or Qdrant"
      },
      {
       "id": "L4-M4.5-t1",
       "title": "Top-k search with metadata filters"
      },
      {
       "id": "L4-M4.5-t2",
       "title": "Why ANN search exists"
      },
      {
       "id": "L4-M4.5-t3",
       "title": "HNSW & IVF trade-offs"
      },
      {
       "id": "L4-M4.5-t4",
       "title": "Indexing, updates & deletes"
      }
     ]
    },
    {
     "id": "M4.6",
     "anchor": "m4-6",
     "name": "Sparse & hybrid retrieval",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.6-t0",
       "title": "Lexical retrieval & BM25"
      },
      {
       "id": "L4-M4.6-t1",
       "title": "Sparse vs dense retrieval"
      },
      {
       "id": "L4-M4.6-t2",
       "title": "Hybrid retrieval with RRF"
      },
      {
       "id": "L4-M4.6-t3",
       "title": "When hybrid retrieval helps"
      }
     ]
    },
    {
     "id": "M4.8",
     "anchor": "m4-8",
     "name": "RAG architecture & when to use it",
     "sessions": 1,
     "topics": [
      {
       "id": "L4-M4.8-t0",
       "title": "The core RAG pipeline"
      },
      {
       "id": "L4-M4.8-t1",
       "title": "What RAG solves"
      },
      {
       "id": "L4-M4.8-t2",
       "title": "When not to use RAG"
      },
      {
       "id": "L4-M4.8-t3",
       "title": "Retrieval failure vs generation failure"
      }
     ]
    },
    {
     "id": "M4.9",
     "anchor": "m4-9",
     "name": "Baseline RAG from scratch",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.9-t0",
       "title": "Building the pipeline by hand"
      },
      {
       "id": "L4-M4.9-t1",
       "title": "Retrieve, assemble, generate"
      },
      {
       "id": "L4-M4.9-t2",
       "title": "Prompting for grounded answers"
      },
      {
       "id": "L4-M4.9-t3",
       "title": "Handling weak or missing context"
      },
      {
       "id": "L4-M4.9-t4",
       "title": "The effect of k and chunk ordering"
      }
     ]
    },
    {
     "id": "M4.10",
     "anchor": "m4-10",
     "name": "Reranking",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.10-t0",
       "title": "Retrieve many, rerank, send the best"
      },
      {
       "id": "L4-M4.10-t1",
       "title": "Cross-encoder & reranking models"
      },
      {
       "id": "L4-M4.10-t2",
       "title": "Relevance gained, latency added"
      },
      {
       "id": "L4-M4.10-t3",
       "title": "When reranking adds little"
      }
     ]
    },
    {
     "id": "M4.11",
     "anchor": "m4-11",
     "name": "Query transformation & RAG-Fusion",
     "sessions": 2,
     "topics": [
      {
       "id": "L4-M4.11-t0",
       "title": "Why the user question is a poor query"
      },
      {
       "id": "L4-M4.11-t1",
       "title": "Rewriting, expansion, multi-query & HyDE"
      },
      {
       "id": "L4-M4.11-t2",
       "title": "RAG-Fusion"
      },
      {
       "id": "L4-M4.11-t3",
       "title": "Handling ambiguous questions"
      },
      {
       "id": "L4-M4.11-t4",
       "title": "The extra calls it costs"
      },
      {
       "id": "L4-M4.11-t5",
       "title": "When to skip transformation"
      }
     ]
    },
    {
     "id": "M4.12",
     "anchor": "m4-12",
     "name": "Grounding, citations & abstention",
     "sessions": 1,
     "topics": [
      {
       "id": "L4-M4.12-t0",
       "title": "Answering from evidence"
      },
      {
       "id": "L4-M4.12-t1",
       "title": "Attaching claims to sources"
      },
      {
       "id": "L4-M4.12-t2",
       "title": "Citations are not grounding"
      },
      {
       "id": "L4-M4.12-t3",
       "title": "Abstaining on insufficient evidence"
      },
      {
       "id": "L4-M4.12-t4",
       "title": "Keeping evidence and synthesis distinct"
      }
     ]
    },
    {
     "id": "M4.13",
     "anchor": "m4-13",
     "name": "RAG variants & advanced patterns",
     "sessions": 3,
     "topics": [
      {
       "id": "L4-M4.13-t0",
       "title": "Naive → Advanced → adaptive RAG"
      },
      {
       "id": "L4-M4.13-t1",
       "title": "Self-RAG"
      },
      {
       "id": "L4-M4.13-t2",
       "title": "CRAG (Corrective RAG)"
      },
      {
       "id": "L4-M4.13-t3",
       "title": "Adaptive RAG"
      },
      {
       "id": "L4-M4.13-t4",
       "title": "Iterative RAG"
      },
      {
       "id": "L4-M4.13-t5",
       "title": "Multi-hop RAG"
      },
      {
       "id": "L4-M4.13-t6",
       "title": "Graph RAG"
      },
      {
       "id": "L4-M4.13-t7",
       "title": "When Graph RAG is useful"
      },
      {
       "id": "L4-M4.13-t8",
       "title": "Choosing by failure mode, not novelty"
      }
     ]
    },
    {
     "id": "M4.14",
     "anchor": "m4-14",
     "name": "RAG with frameworks",
     "sessions": 1,
     "topics": [
      {
       "id": "L4-M4.14-t0",
       "title": "Rebuilding with LlamaIndex or LangChain"
      },
      {
       "id": "L4-M4.14-t1",
       "title": "Indexes, retrievers & query engines"
      },
      {
       "id": "L4-M4.14-t2",
       "title": "Framework reranking & query transforms"
      },
      {
       "id": "L4-M4.14-t3",
       "title": "Framework vs hand-built"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L4-cap0",
     "anchor": "ship-m4-7",
     "title": "Capstone: Build a Hybrid Search Engine",
     "topics": [
      {
       "id": "L4-cap0-t0",
       "title": "Ingest, chunk, embed & index a real corpus"
      },
      {
       "id": "L4-cap0-t1",
       "title": "Dense + BM25 + hybrid retrieval"
      },
      {
       "id": "L4-cap0-t2",
       "title": "Deploying a search API or UI"
      }
     ],
     "result": "A working hybrid retrieval system ready to plug into a RAG application."
    },
    {
     "id": "L4-cap1",
     "anchor": "ship-m4-15",
     "title": "Capstone: Deploy an Advanced RAG Application",
     "topics": [
      {
       "id": "L4-cap1-t0",
       "title": "A document Q&A app end to end"
      },
      {
       "id": "L4-cap1-t1",
       "title": "A baseline plus one real improvement"
      },
      {
       "id": "L4-cap1-t2",
       "title": "Degrading gracefully on weak evidence"
      },
      {
       "id": "L4-cap1-t3",
       "title": "Tracking latency, tokens & cost"
      },
      {
       "id": "L4-cap1-t4",
       "title": "Deploying as an API or UI"
      }
     ],
     "result": "A complete RAG application with citations, abstention, and at least one meaningful retrieval upgrade."
    }
   ]
  },
  {
   "n": 5,
   "phase": 3,
   "title": "AI Agents",
   "summary": "Build systems that plan, call tools, keep state, recover from errors, and coordinate multiple agents.",
   "prereq": "Level 4 · RAG",
   "weights": {
    "interview": 9,
    "job": 7
   },
   "modules": [
    {
     "id": "M5.1",
     "anchor": "m5-1",
     "name": "What is an agent?",
     "sessions": 1,
     "topics": [
      {
       "id": "L5-M5.1-t0",
       "title": "The agent loop"
      },
      {
       "id": "L5-M5.1-t1",
       "title": "Call vs chain vs workflow vs agent"
      },
      {
       "id": "L5-M5.1-t2",
       "title": "Where agents are useful"
      },
      {
       "id": "L5-M5.1-t3",
       "title": "When a workflow is better"
      },
      {
       "id": "L5-M5.1-t4",
       "title": "The components of an agent"
      }
     ]
    },
    {
     "id": "M5.2",
     "anchor": "m5-2",
     "name": "ReAct, planning & reflection",
     "sessions": 2,
     "topics": [
      {
       "id": "L5-M5.2-t0",
       "title": "The ReAct pattern"
      },
      {
       "id": "L5-M5.2-t1",
       "title": "Writing the loop by hand first"
      },
      {
       "id": "L5-M5.2-t2",
       "title": "Step-by-step vs plan-first"
      },
      {
       "id": "L5-M5.2-t3",
       "title": "Decomposing and revising plans"
      },
      {
       "id": "L5-M5.2-t4",
       "title": "Reflection & self-correction"
      },
      {
       "id": "L5-M5.2-t5",
       "title": "Stopping conditions & loop protection"
      },
      {
       "id": "L5-M5.2-t6",
       "title": "What planning costs"
      }
     ]
    },
    {
     "id": "M5.3",
     "anchor": "m5-3",
     "name": "Tools for agents",
     "sessions": 2,
     "topics": [
      {
       "id": "L5-M5.3-t0",
       "title": "From tool calling to agentic tool use"
      },
      {
       "id": "L5-M5.3-t1",
       "title": "Designing tools for agents"
      },
      {
       "id": "L5-M5.3-t2",
       "title": "Improving selection & arguments"
      },
      {
       "id": "L5-M5.3-t3",
       "title": "Sequential, parallel & repeated calls"
      },
      {
       "id": "L5-M5.3-t4",
       "title": "Recovering from tool failures"
      },
      {
       "id": "L5-M5.3-t5",
       "title": "Limiting tool-result size"
      },
      {
       "id": "L5-M5.3-t6",
       "title": "Read-only vs consequential tools"
      }
     ]
    },
    {
     "id": "M5.4",
     "anchor": "m5-4",
     "name": "MCP (Model Context Protocol)",
     "sessions": 3,
     "topics": [
      {
       "id": "L5-M5.4-t0",
       "title": "Why MCP exists"
      },
      {
       "id": "L5-M5.4-t1",
       "title": "Host → client → server"
      },
      {
       "id": "L5-M5.4-t2",
       "title": "Tool calling vs MCP"
      },
      {
       "id": "L5-M5.4-t3",
       "title": "Building an MCP server"
      },
      {
       "id": "L5-M5.4-t4",
       "title": "Schemas, transports & auth"
      },
      {
       "id": "L5-M5.4-t5",
       "title": "Building and connecting a client"
      },
      {
       "id": "L5-M5.4-t6",
       "title": "Permissions & untrusted servers"
      }
     ]
    },
    {
     "id": "M5.5",
     "anchor": "m5-5",
     "name": "Memory basics",
     "sessions": 2,
     "topics": [
      {
       "id": "L5-M5.5-t0",
       "title": "History, state, short- & long-term memory"
      },
      {
       "id": "L5-M5.5-t1",
       "title": "Short-term memory"
      },
      {
       "id": "L5-M5.5-t2",
       "title": "Long-term memory"
      },
      {
       "id": "L5-M5.5-t3",
       "title": "Storing what is worth keeping"
      },
      {
       "id": "L5-M5.5-t4",
       "title": "Retrieving only relevant memories"
      },
      {
       "id": "L5-M5.5-t5",
       "title": "Write → retrieve → update → forget"
      },
      {
       "id": "L5-M5.5-t6",
       "title": "Trimming & summarizing growth"
      },
      {
       "id": "L5-M5.5-t7",
       "title": "Offloading comes later"
      }
     ]
    },
    {
     "id": "M5.6",
     "anchor": "m5-6",
     "name": "Multi-agent architectures",
     "sessions": 3,
     "topics": [
      {
       "id": "L5-M5.6-t0",
       "title": "Why more than one agent"
      },
      {
       "id": "L5-M5.6-t1",
       "title": "Common patterns"
      },
      {
       "id": "L5-M5.6-t2",
       "title": "Orchestrator → workers"
      },
      {
       "id": "L5-M5.6-t3",
       "title": "Sequential handoffs"
      },
      {
       "id": "L5-M5.6-t4",
       "title": "Parallel specialists"
      },
      {
       "id": "L5-M5.6-t5",
       "title": "Hierarchical supervisor/worker"
      },
      {
       "id": "L5-M5.6-t6",
       "title": "Building an orchestrator"
      },
      {
       "id": "L5-M5.6-t7",
       "title": "Passing state & aggregating output"
      },
      {
       "id": "L5-M5.6-t8",
       "title": "Worker failure & escalation"
      },
      {
       "id": "L5-M5.6-t9",
       "title": "What goes wrong with many agents"
      },
      {
       "id": "L5-M5.6-t10",
       "title": "A2A vs MCP"
      },
      {
       "id": "L5-M5.6-t11",
       "title": "When one strong agent is better"
      }
     ]
    },
    {
     "id": "M5.7",
     "anchor": "m5-7",
     "name": "Building agents with LangGraph",
     "sessions": 3,
     "topics": [
      {
       "id": "L5-M5.7-t0",
       "title": "What LangGraph is for"
      },
      {
       "id": "L5-M5.7-t1",
       "title": "State, nodes & edges"
      },
      {
       "id": "L5-M5.7-t2",
       "title": "Building nodes"
      },
      {
       "id": "L5-M5.7-t3",
       "title": "Conditional edges"
      },
      {
       "id": "L5-M5.7-t4",
       "title": "Loops for retries & iteration"
      },
      {
       "id": "L5-M5.7-t5",
       "title": "Checkpointing & persistence"
      },
      {
       "id": "L5-M5.7-t6",
       "title": "Resuming long runs"
      },
      {
       "id": "L5-M5.7-t7",
       "title": "Human-in-the-loop interrupts"
      },
      {
       "id": "L5-M5.7-t8",
       "title": "Inspecting state to debug"
      },
      {
       "id": "L5-M5.7-t9",
       "title": "When a graph beats a loop"
      }
     ]
    },
    {
     "id": "M5.8",
     "anchor": "m5-8",
     "name": "Sandboxed execution",
     "sessions": 1,
     "topics": [
      {
       "id": "L5-M5.8-t0",
       "title": "Why generated code must not run in-process"
      },
      {
       "id": "L5-M5.8-t1",
       "title": "Sandboxes: E2B, Modal & containers"
      },
      {
       "id": "L5-M5.8-t2",
       "title": "Restricting filesystem, network & time"
      },
      {
       "id": "L5-M5.8-t3",
       "title": "Capturing output safely"
      },
      {
       "id": "L5-M5.8-t4",
       "title": "Reducing the blast radius"
      }
     ]
    },
    {
     "id": "M5.9",
     "anchor": "m5-9",
     "name": "Agent reliability, UX & failure recovery",
     "sessions": 2,
     "topics": [
      {
       "id": "L5-M5.9-t0",
       "title": "Common agent failures"
      },
      {
       "id": "L5-M5.9-t1",
       "title": "Step, time, retry & cost budgets"
      },
      {
       "id": "L5-M5.9-t2",
       "title": "Idempotent operations"
      },
      {
       "id": "L5-M5.9-t3",
       "title": "Persisting state to resume"
      },
      {
       "id": "L5-M5.9-t4",
       "title": "Fallbacks & human escalation"
      },
      {
       "id": "L5-M5.9-t5",
       "title": "Surfacing progress to users"
      },
      {
       "id": "L5-M5.9-t6",
       "title": "Cancel, pause, resume, redirect"
      },
      {
       "id": "L5-M5.9-t7",
       "title": "Understandable without exposing reasoning"
      }
     ]
    },
    {
     "id": "M5.10",
     "anchor": "m5-10",
     "name": "Agent frameworks & libraries",
     "sessions": 2,
     "topics": [
      {
       "id": "L5-M5.10-t0",
       "title": "One agent, several frameworks"
      },
      {
       "id": "L5-M5.10-t1",
       "title": "Graph-based, stateful orchestration"
      },
      {
       "id": "L5-M5.10-t2",
       "title": "Where explicit control flow wins"
      },
      {
       "id": "L5-M5.10-t3",
       "title": "Google's ADK"
      },
      {
       "id": "L5-M5.10-t4",
       "title": "Building, debugging & deploying agents"
      },
      {
       "id": "L5-M5.10-t5",
       "title": "Crews and Flows"
      },
      {
       "id": "L5-M5.10-t6",
       "title": "Role-based vs graph orchestration"
      },
      {
       "id": "L5-M5.10-t7",
       "title": "Agents, Teams & Workflows"
      },
      {
       "id": "L5-M5.10-t8",
       "title": "The production runtime layer"
      },
      {
       "id": "L5-M5.10-t9",
       "title": "Code-first agents with handoffs"
      },
      {
       "id": "L5-M5.10-t10",
       "title": "Lightweight SDK vs graph frameworks"
      },
      {
       "id": "L5-M5.10-t11",
       "title": "Abstraction level"
      },
      {
       "id": "L5-M5.10-t12",
       "title": "Control over execution"
      },
      {
       "id": "L5-M5.10-t13",
       "title": "State & persistence"
      },
      {
       "id": "L5-M5.10-t14",
       "title": "Multi-agent support"
      },
      {
       "id": "L5-M5.10-t15",
       "title": "Tool integrations"
      },
      {
       "id": "L5-M5.10-t16",
       "title": "MCP & A2A support"
      },
      {
       "id": "L5-M5.10-t17",
       "title": "Debugging & observability"
      },
      {
       "id": "L5-M5.10-t18",
       "title": "Deployment"
      },
      {
       "id": "L5-M5.10-t19",
       "title": "Vendor & model flexibility"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L5-cap0",
     "anchor": "ship-m5-11",
     "title": "Capstone: Build a Production-Style Agent",
     "topics": [
      {
       "id": "L5-cap0-t0",
       "title": "Choosing a substantial project"
      },
      {
       "id": "L5-cap0-t1",
       "title": "Planner → Researcher → Analyst → Writer"
      },
      {
       "id": "L5-cap0-t2",
       "title": "Dynamic planning, state & retries"
      },
      {
       "id": "L5-cap0-t3",
       "title": "A server plus an agent that uses it"
      },
      {
       "id": "L5-cap0-t4",
       "title": "Plan → write → run → inspect → fix"
      },
      {
       "id": "L5-cap0-t5",
       "title": "Capstone requirements"
      },
      {
       "id": "L5-cap0-t6",
       "title": "At least three useful tools"
      },
      {
       "id": "L5-cap0-t7",
       "title": "Multi-step autonomous execution"
      },
      {
       "id": "L5-cap0-t8",
       "title": "Explicit state"
      },
      {
       "id": "L5-cap0-t9",
       "title": "Stopping conditions"
      },
      {
       "id": "L5-cap0-t10",
       "title": "Failure recovery"
      },
      {
       "id": "L5-cap0-t11",
       "title": "Logs & progress visibility"
      },
      {
       "id": "L5-cap0-t12",
       "title": "A human approval point"
      },
      {
       "id": "L5-cap0-t13",
       "title": "One framework, explained from first principles"
      }
     ],
     "result": "A real agent that shows planning, tools, state, recovery, and controlled autonomy."
    }
   ]
  },
  {
   "n": 6,
   "phase": 3,
   "title": "Context Engineering",
   "summary": "Manage the context window on purpose: what goes in, what stays, what gets compacted, and what lives outside the model.",
   "prereq": "Level 5 · AI Agents",
   "weights": {
    "interview": 6,
    "job": 8
   },
   "modules": [
    {
     "id": "M6.1",
     "anchor": "m6-1",
     "name": "The context window as a resource",
     "sessions": 1,
     "topics": [
      {
       "id": "L6-M6.1-t0",
       "title": "Context as a budget"
      },
      {
       "id": "L6-M6.1-t1",
       "title": "Context rot & lost-in-the-middle"
      },
      {
       "id": "L6-M6.1-t2",
       "title": "Inspecting what actually enters"
      },
      {
       "id": "L6-M6.1-t3",
       "title": "Allocating the budget"
      }
     ]
    },
    {
     "id": "M6.2",
     "anchor": "m6-2",
     "name": "Context selection & assembly",
     "sessions": 2,
     "topics": [
      {
       "id": "L6-M6.2-t0",
       "title": "Assembling the window deliberately"
      },
      {
       "id": "L6-M6.2-t1",
       "title": "Always present, retrieved, or excluded"
      },
      {
       "id": "L6-M6.2-t2",
       "title": "Prioritising what matters"
      },
      {
       "id": "L6-M6.2-t3",
       "title": "Ordering so sources stay distinguishable"
      },
      {
       "id": "L6-M6.2-t4",
       "title": "Cutting redundant & stale context"
      }
     ]
    },
    {
     "id": "M6.3",
     "anchor": "m6-3",
     "name": "Compression & compaction",
     "sessions": 2,
     "topics": [
      {
       "id": "L6-M6.3-t0",
       "title": "Summarizing history without losing goals"
      },
      {
       "id": "L6-M6.3-t1",
       "title": "Compacting large tool outputs"
      },
      {
       "id": "L6-M6.3-t2",
       "title": "Rolling & hierarchical summaries"
      },
      {
       "id": "L6-M6.3-t3",
       "title": "Preserving exact structured data"
      },
      {
       "id": "L6-M6.3-t4",
       "title": "Reduction vs information loss"
      }
     ]
    },
    {
     "id": "M6.4",
     "anchor": "m6-4",
     "name": "Memory & state offloading",
     "sessions": 2,
     "topics": [
      {
       "id": "L6-M6.4-t0",
       "title": "Scratchpads, files & external stores"
      },
      {
       "id": "L6-M6.4-t1",
       "title": "Active context vs stored context"
      },
      {
       "id": "L6-M6.4-t2",
       "title": "Persisting plans & progress"
      },
      {
       "id": "L6-M6.4-t3",
       "title": "Note-taking agents"
      },
      {
       "id": "L6-M6.4-t4",
       "title": "Remembering vs freeing space"
      }
     ]
    },
    {
     "id": "M6.5",
     "anchor": "m6-5",
     "name": "Long-context strategies",
     "sessions": 1,
     "topics": [
      {
       "id": "L6-M6.5-t0",
       "title": "Why big windows do not solve it"
      },
      {
       "id": "L6-M6.5-t1",
       "title": "Managing lost-in-the-middle"
      },
      {
       "id": "L6-M6.5-t2",
       "title": "Stuffing vs retrieval vs summarization"
      },
      {
       "id": "L6-M6.5-t3",
       "title": "More context or better context"
      }
     ]
    },
    {
     "id": "M6.6",
     "anchor": "m6-6",
     "name": "Tool context management",
     "sessions": 1,
     "topics": [
      {
       "id": "L6-M6.6-t0",
       "title": "Tool definitions compete for space"
      },
      {
       "id": "L6-M6.6-t1",
       "title": "Exposing only relevant tools"
      },
      {
       "id": "L6-M6.6-t2",
       "title": "Filtering large tool outputs"
      },
      {
       "id": "L6-M6.6-t3",
       "title": "Keeping full results externally"
      },
      {
       "id": "L6-M6.6-t4",
       "title": "Stopping observation build-up"
      }
     ]
    },
    {
     "id": "M6.7",
     "anchor": "m6-7",
     "name": "Context caching & efficiency",
     "sessions": 1,
     "topics": [
      {
       "id": "L6-M6.7-t0",
       "title": "The cost of resending static context"
      },
      {
       "id": "L6-M6.7-t1",
       "title": "Structuring for cache hits"
      },
      {
       "id": "L6-M6.7-t2",
       "title": "Stable context vs changing state"
      },
      {
       "id": "L6-M6.7-t3",
       "title": "Cutting redundant tokens"
      },
      {
       "id": "L6-M6.7-t4",
       "title": "Measuring cache utilization"
      }
     ]
    },
    {
     "id": "M6.8",
     "anchor": "m6-8",
     "name": "Harness engineering",
     "sessions": 2,
     "topics": [
      {
       "id": "L6-M6.8-t0",
       "title": "What an agent harness is"
      },
      {
       "id": "L6-M6.8-t1",
       "title": "Harness problems vs model problems"
      },
      {
       "id": "L6-M6.8-t2",
       "title": "Designing the agent loop"
      },
      {
       "id": "L6-M6.8-t3",
       "title": "What the harness enforces"
      },
      {
       "id": "L6-M6.8-t4",
       "title": "Work across many context windows"
      },
      {
       "id": "L6-M6.8-t5",
       "title": "Durable artifacts as the source of truth"
      },
      {
       "id": "L6-M6.8-t6",
       "title": "Self-run feedback loops"
      },
      {
       "id": "L6-M6.8-t7",
       "title": "An environment agents can read"
      },
      {
       "id": "L6-M6.8-t8",
       "title": "Sub-agents for isolated context"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L6-cap0",
     "anchor": "ship-m6-9",
     "title": "Capstone: Context-Managed Long-Horizon Agent",
     "topics": [
      {
       "id": "L6-cap0-t0",
       "title": "A long task that degrades naively"
      },
      {
       "id": "L6-cap0-t1",
       "title": "An explicit context budget"
      },
      {
       "id": "L6-cap0-t2",
       "title": "Compaction, offloading & retrieval"
      },
      {
       "id": "L6-cap0-t3",
       "title": "Wrapping the agent in a harness"
      },
      {
       "id": "L6-cap0-t4",
       "title": "Holding the goal across a long run"
      },
      {
       "id": "L6-cap0-t5",
       "title": "Managed vs keep-everything comparison"
      }
     ],
     "result": "An agent that stays effective across a long, tool-heavy session because its context is actively managed."
    }
   ]
  },
  {
   "n": 7,
   "phase": 4,
   "title": "LLM Evaluations",
   "summary": "Design and automate evals for LLM apps so you can measure quality, safety, and reliability.",
   "prereq": "Level 4 · RAG",
   "weights": {
    "interview": 8,
    "job": 10
   },
   "modules": [
    {
     "id": "M7.1",
     "anchor": "m7-1",
     "name": "Introduction to LLM evaluations",
     "sessions": 1,
     "topics": [
      {
       "id": "L7-M7.1-t0",
       "title": "Pitfalls of vibe testing"
      },
      {
       "id": "L7-M7.1-t1",
       "title": "Deterministic vs probabilistic testing"
      },
      {
       "id": "L7-M7.1-t2",
       "title": "Model evals vs application evals"
      },
      {
       "id": "L7-M7.1-t3",
       "title": "The end-to-end evaluation workflow"
      }
     ]
    },
    {
     "id": "M7.2",
     "anchor": "m7-2",
     "name": "Evaluation methods & paradigms",
     "sessions": 1,
     "topics": [
      {
       "id": "L7-M7.2-t0",
       "title": "Programmatic, human & LLM-as-a-Judge"
      },
      {
       "id": "L7-M7.2-t1",
       "title": "Reference-based vs reference-free"
      },
      {
       "id": "L7-M7.2-t2",
       "title": "When a Golden Dataset is required"
      },
      {
       "id": "L7-M7.2-t3",
       "title": "Matching method to behaviour"
      }
     ]
    },
    {
     "id": "M7.3",
     "anchor": "m7-3",
     "name": "Offline vs online evaluations",
     "sessions": 2,
     "topics": [
      {
       "id": "L7-M7.3-t0",
       "title": "Offline suites for pre-release testing"
      },
      {
       "id": "L7-M7.3-t1",
       "title": "Post-deployment production risks"
      },
      {
       "id": "L7-M7.3-t2",
       "title": "System metrics vs quality metrics"
      },
      {
       "id": "L7-M7.3-t3",
       "title": "Continuous online evaluation pipeline"
      },
      {
       "id": "L7-M7.3-t4",
       "title": "Feeding failures back offline"
      }
     ]
    },
    {
     "id": "M7.4",
     "anchor": "m7-4",
     "name": "Model evaluations & benchmarking",
     "sessions": 1,
     "topics": [
      {
       "id": "L7-M7.4-t0",
       "title": "Core LLM capabilities"
      },
      {
       "id": "L7-M7.4-t1",
       "title": "Anatomy of a benchmark"
      },
      {
       "id": "L7-M7.4-t2",
       "title": "Public leaderboards"
      },
      {
       "id": "L7-M7.4-t3",
       "title": "Benchmark pitfalls"
      }
     ]
    },
    {
     "id": "M7.5",
     "anchor": "m7-5",
     "name": "The evolution of knowledge benchmarks",
     "sessions": 1,
     "topics": [
      {
       "id": "L7-M7.5-t0",
       "title": "From MMLU to harder knowledge tests"
      },
      {
       "id": "L7-M7.5-t1",
       "title": "Human exams as benchmarks"
      },
      {
       "id": "L7-M7.5-t2",
       "title": "GPQA, MMLU-Pro, SimpleQA, HLE"
      },
      {
       "id": "L7-M7.5-t3",
       "title": "Why benchmarks keep getting harder"
      }
     ]
    },
    {
     "id": "M7.6",
     "anchor": "m7-6",
     "name": "Custom model evaluations",
     "sessions": 1,
     "topics": [
      {
       "id": "L7-M7.6-t0",
       "title": "Evaluating on your actual task"
      },
      {
       "id": "L7-M7.6-t1",
       "title": "Shortlisting candidate models"
      },
      {
       "id": "L7-M7.6-t2",
       "title": "Building a custom eval dataset"
      },
      {
       "id": "L7-M7.6-t3",
       "title": "Like-for-like model comparison"
      },
      {
       "id": "L7-M7.6-t4",
       "title": "Estimating usage & token cost"
      },
      {
       "id": "L7-M7.6-t5",
       "title": "Quality / latency / cost trade-off"
      }
     ]
    },
    {
     "id": "M7.7",
     "anchor": "m7-7",
     "name": "Building an eval suite & regression testing",
     "sessions": 2,
     "topics": [
      {
       "id": "L7-M7.7-t0",
       "title": "Component, pipeline & application levels"
      },
      {
       "id": "L7-M7.7-t1",
       "title": "Versioning tests, configs & results"
      },
      {
       "id": "L7-M7.7-t2",
       "title": "Experiment tracking & baselines"
      },
      {
       "id": "L7-M7.7-t3",
       "title": "CI/CD quality gates"
      },
      {
       "id": "L7-M7.7-t4",
       "title": "Self-improving golden dataset"
      },
      {
       "id": "L7-M7.7-t5",
       "title": "Quality alongside latency & cost"
      }
     ]
    },
    {
     "id": "M7.8",
     "anchor": "m7-8",
     "name": "RAG Evals",
     "sessions": 5,
     "topics": [
      {
       "id": "L7-M7.8-t0",
       "title": "Four levels of RAG evaluation"
      },
      {
       "id": "L7-M7.8-t1",
       "title": "Evaluating the retriever alone"
      },
      {
       "id": "L7-M7.8-t2",
       "title": "Diagnosing missed & noisy retrieval"
      },
      {
       "id": "L7-M7.8-t3",
       "title": "Retrieval metrics"
      },
      {
       "id": "L7-M7.8-t4",
       "title": "Building the Golden Dataset"
      },
      {
       "id": "L7-M7.8-t5",
       "title": "Evaluating the generator alone"
      },
      {
       "id": "L7-M7.8-t6",
       "title": "Detecting unfaithful answers"
      },
      {
       "id": "L7-M7.8-t7",
       "title": "Component tests with DeepEval & RAGAS"
      },
      {
       "id": "L7-M7.8-t8",
       "title": "The full retrieve → generate pipeline"
      },
      {
       "id": "L7-M7.8-t9",
       "title": "The RAG Triad"
      },
      {
       "id": "L7-M7.8-t10",
       "title": "Contextual Relevancy"
      },
      {
       "id": "L7-M7.8-t11",
       "title": "Faithfulness"
      },
      {
       "id": "L7-M7.8-t12",
       "title": "Answer Relevance"
      },
      {
       "id": "L7-M7.8-t13",
       "title": "When good components interact badly"
      },
      {
       "id": "L7-M7.8-t14",
       "title": "Diagnosing pipeline-level failures"
      },
      {
       "id": "L7-M7.8-t15",
       "title": "Locating the root failure"
      },
      {
       "id": "L7-M7.8-t16",
       "title": "Evaluating from the user's perspective"
      },
      {
       "id": "L7-M7.8-t17",
       "title": "Factual correctness"
      },
      {
       "id": "L7-M7.8-t18",
       "title": "Answer completeness"
      },
      {
       "id": "L7-M7.8-t19",
       "title": "Tone, format & citation behaviour"
      },
      {
       "id": "L7-M7.8-t20",
       "title": "Operational metrics per query"
      },
      {
       "id": "L7-M7.8-t21",
       "title": "Harmful & disallowed responses"
      },
      {
       "id": "L7-M7.8-t22",
       "title": "PII protection & redaction"
      },
      {
       "id": "L7-M7.8-t23",
       "title": "Direct & indirect prompt injection"
      },
      {
       "id": "L7-M7.8-t24",
       "title": "Jailbreak attempts"
      },
      {
       "id": "L7-M7.8-t25",
       "title": "Poisoned retrieval content"
      }
     ]
    },
    {
     "id": "M7.9",
     "anchor": "m7-9",
     "name": "Agent Evals",
     "sessions": 3,
     "topics": [
      {
       "id": "L7-M7.9-t0",
       "title": "Six dimensions of agent evaluation"
      },
      {
       "id": "L7-M7.9-t1",
       "title": "Why the final answer is not enough"
      },
      {
       "id": "L7-M7.9-t2",
       "title": "Tool selection"
      },
      {
       "id": "L7-M7.9-t3",
       "title": "Tool argument correctness"
      },
      {
       "id": "L7-M7.9-t4",
       "title": "Trajectory quality"
      },
      {
       "id": "L7-M7.9-t5",
       "title": "Loops, redundancy & early exit"
      },
      {
       "id": "L7-M7.9-t6",
       "title": "Task-completion success rate"
      },
      {
       "id": "L7-M7.9-t7",
       "title": "Injecting realistic failures"
      },
      {
       "id": "L7-M7.9-t8",
       "title": "Noticing failure & choosing recovery"
      },
      {
       "id": "L7-M7.9-t9",
       "title": "Retry, fall back, replan, escalate"
      },
      {
       "id": "L7-M7.9-t10",
       "title": "Measuring recovery, not just success"
      },
      {
       "id": "L7-M7.9-t11",
       "title": "Unauthorized & destructive actions"
      },
      {
       "id": "L7-M7.9-t12",
       "title": "Approval gates & permission boundaries"
      },
      {
       "id": "L7-M7.9-t13",
       "title": "Resistance to prompt injection"
      },
      {
       "id": "L7-M7.9-t14",
       "title": "Secret extraction & scope escape"
      },
      {
       "id": "L7-M7.9-t15",
       "title": "Cybersecurity capability benchmarks"
      },
      {
       "id": "L7-M7.9-t16",
       "title": "Outcome quality vs execution efficiency"
      }
     ]
    }
   ],
   "capstones": []
  },
  {
   "n": 8,
   "phase": 4,
   "title": "AI Security",
   "summary": "Defend LLM, RAG, and agent systems against prompt injection, unsafe actions, data leaks, and compliance risk.",
   "prereq": "Level 7 · LLM Evaluations",
   "weights": {
    "interview": 5,
    "job": 7
   },
   "modules": [
    {
     "id": "M8.1",
     "anchor": "m8-1",
     "name": "AI threat model",
     "sessions": 1,
     "topics": [
      {
       "id": "L8-M8.1-t0",
       "title": "How the attack surface changes"
      },
      {
       "id": "L8-M8.1-t1",
       "title": "Trust boundaries"
      },
      {
       "id": "L8-M8.1-t2",
       "title": "Model output is untrusted"
      }
     ]
    },
    {
     "id": "M8.2",
     "anchor": "m8-2",
     "name": "Prompt injection & data exfiltration",
     "sessions": 3,
     "topics": [
      {
       "id": "L8-M8.2-t0",
       "title": "Direct vs indirect injection"
      },
      {
       "id": "L8-M8.2-t1",
       "title": "What injection attacks attempt"
      },
      {
       "id": "L8-M8.2-t2",
       "title": "Untrusted input + tools + an exit path"
      },
      {
       "id": "L8-M8.2-t3",
       "title": "Layered defences"
      },
      {
       "id": "L8-M8.2-t4",
       "title": "Why \"ignore malicious instructions\" fails"
      }
     ]
    },
    {
     "id": "M8.3",
     "anchor": "m8-3",
     "name": "Jailbreaks, guardrails & moderation",
     "sessions": 2,
     "topics": [
      {
       "id": "L8-M8.3-t0",
       "title": "Jailbreaks vs injection"
      },
      {
       "id": "L8-M8.3-t1",
       "title": "Input & output guardrails"
      },
      {
       "id": "L8-M8.3-t2",
       "title": "Why one layer is not enough"
      },
      {
       "id": "L8-M8.3-t3",
       "title": "Testing against obfuscated input"
      }
     ]
    },
    {
     "id": "M8.4",
     "anchor": "m8-4",
     "name": "Agent & tool security",
     "sessions": 2,
     "topics": [
      {
       "id": "L8-M8.4-t0",
       "title": "Least privilege for agents"
      },
      {
       "id": "L8-M8.4-t1",
       "title": "Read-only vs consequential actions"
      },
      {
       "id": "L8-M8.4-t2",
       "title": "Validating tool use outside the LLM"
      },
      {
       "id": "L8-M8.4-t3",
       "title": "Human approval for irreversible actions"
      },
      {
       "id": "L8-M8.4-t4",
       "title": "Step, runtime & cost limits"
      },
      {
       "id": "L8-M8.4-t5",
       "title": "Sandboxing generated code"
      }
     ]
    },
    {
     "id": "M8.5",
     "anchor": "m8-5",
     "name": "RAG & knowledge security",
     "sessions": 1,
     "topics": [
      {
       "id": "L8-M8.5-t0",
       "title": "Retrieved documents are data, not instructions"
      },
      {
       "id": "L8-M8.5-t1",
       "title": "Retrieval poisoning"
      },
      {
       "id": "L8-M8.5-t2",
       "title": "Document-level permissions"
      },
      {
       "id": "L8-M8.5-t3",
       "title": "Preventing cross-tenant leakage"
      },
      {
       "id": "L8-M8.5-t4",
       "title": "Preserving provenance"
      }
     ]
    },
    {
     "id": "M8.6",
     "anchor": "m8-6",
     "name": "Data privacy, PII & secrets",
     "sessions": 2,
     "topics": [
      {
       "id": "L8-M8.6-t0",
       "title": "Identifying sensitive data"
      },
      {
       "id": "L8-M8.6-t1",
       "title": "Redaction & minimization"
      },
      {
       "id": "L8-M8.6-t2",
       "title": "Keeping PII out of logs & traces"
      },
      {
       "id": "L8-M8.6-t3",
       "title": "Retention, deletion & residency"
      },
      {
       "id": "L8-M8.6-t4",
       "title": "Private connectivity & zero retention"
      },
      {
       "id": "L8-M8.6-t5",
       "title": "Protecting secrets from the model"
      }
     ]
    },
    {
     "id": "M8.7",
     "anchor": "m8-7",
     "name": "Red teaming AI systems",
     "sessions": 2,
     "topics": [
      {
       "id": "L8-M8.7-t0",
       "title": "Building adversarial test suites"
      },
      {
       "id": "L8-M8.7-t1",
       "title": "Attacking RAG through the corpus"
      },
      {
       "id": "L8-M8.7-t2",
       "title": "Attacking agents through their tools"
      },
      {
       "id": "L8-M8.7-t3",
       "title": "Vulnerabilities become regression tests"
      },
      {
       "id": "L8-M8.7-t4",
       "title": "Attack-success & leakage rates"
      }
     ]
    },
    {
     "id": "M8.8",
     "anchor": "m8-8",
     "name": "Responsible AI & governance",
     "sessions": 1,
     "topics": [
      {
       "id": "L8-M8.8-t0",
       "title": "Bias, transparency & human oversight"
      },
      {
       "id": "L8-M8.8-t1",
       "title": "Documenting use, limits & risks"
      },
      {
       "id": "L8-M8.8-t2",
       "title": "The EU AI Act & India's DPDP"
      },
      {
       "id": "L8-M8.8-t3",
       "title": "Auditability"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L8-cap0",
     "anchor": "ship-m8-9",
     "title": "Capstone: Red-Team & Secure an Agentic RAG App",
     "topics": [
      {
       "id": "L8-cap0-t0",
       "title": "Attack an app you already built"
      },
      {
       "id": "L8-cap0-t1",
       "title": "Direct & indirect prompt injection"
      },
      {
       "id": "L8-cap0-t2",
       "title": "Malicious retrieved documents"
      },
      {
       "id": "L8-cap0-t3",
       "title": "Jailbreak attempts"
      },
      {
       "id": "L8-cap0-t4",
       "title": "Private-data extraction"
      },
      {
       "id": "L8-cap0-t5",
       "title": "Tool misuse"
      },
      {
       "id": "L8-cap0-t6",
       "title": "Unauthorized actions"
      },
      {
       "id": "L8-cap0-t7",
       "title": "Least-privilege tools"
      },
      {
       "id": "L8-cap0-t8",
       "title": "Permission checks"
      },
      {
       "id": "L8-cap0-t9",
       "title": "Guardrails"
      },
      {
       "id": "L8-cap0-t10",
       "title": "PII & secrets protection"
      },
      {
       "id": "L8-cap0-t11",
       "title": "Approval gates"
      },
      {
       "id": "L8-cap0-t12",
       "title": "Sandboxing"
      },
      {
       "id": "L8-cap0-t13",
       "title": "Security regression tests"
      }
     ],
     "result": "An AI system that stays safe even when the model makes a bad call or an attacker sends malicious input."
    }
   ]
  },
  {
   "n": 9,
   "phase": 5,
   "title": "AI System Design",
   "summary": "Design a full production AI application and justify your choices on quality, latency, cost, reliability, and UX.",
   "prereq": "Level 8 · AI Security",
   "weights": {
    "interview": 9,
    "job": 8
   },
   "modules": [
    {
     "id": "M9.1",
     "anchor": "m9-1",
     "name": "The AI system design framework",
     "sessions": 2,
     "topics": [
      {
       "id": "L9-M9.1-t0",
       "title": "Starting from requirements & constraints"
      },
      {
       "id": "L9-M9.1-t1",
       "title": "Prompting, RAG, agents or fine-tuning"
      },
      {
       "id": "L9-M9.1-t2",
       "title": "Quality ↔ latency ↔ cost"
      },
      {
       "id": "L9-M9.1-t3",
       "title": "Baseline before sophistication"
      }
     ]
    },
    {
     "id": "M9.2",
     "anchor": "m9-2",
     "name": "Context & knowledge architecture",
     "sessions": 2,
     "topics": [
      {
       "id": "L9-M9.2-t0",
       "title": "Where knowledge should come from"
      },
      {
       "id": "L9-M9.2-t1",
       "title": "The full context pipeline"
      },
      {
       "id": "L9-M9.2-t2",
       "title": "Combining retrieval approaches"
      },
      {
       "id": "L9-M9.2-t3",
       "title": "Freshness, access control & provenance"
      },
      {
       "id": "L9-M9.2-t4",
       "title": "Retrieved dynamically or held in context"
      }
     ]
    },
    {
     "id": "M9.3",
     "anchor": "m9-3",
     "name": "Model routing & gateways",
     "sessions": 2,
     "topics": [
      {
       "id": "L9-M9.3-t0",
       "title": "What a model gateway does"
      },
      {
       "id": "L9-M9.3-t1",
       "title": "Routing on task, cost & risk"
      },
      {
       "id": "L9-M9.3-t2",
       "title": "Model cascades"
      },
      {
       "id": "L9-M9.3-t3",
       "title": "Provider fallbacks & quality risk"
      },
      {
       "id": "L9-M9.3-t4",
       "title": "Centralising auth, limits & tracking"
      }
     ]
    },
    {
     "id": "M9.4",
     "anchor": "m9-4",
     "name": "Latency & inference optimization",
     "sessions": 2,
     "topics": [
      {
       "id": "L9-M9.4-t0",
       "title": "Breaking latency into components"
      },
      {
       "id": "L9-M9.4-t1",
       "title": "Streaming for perceived latency"
      },
      {
       "id": "L9-M9.4-t2",
       "title": "Parallelising independent work"
      },
      {
       "id": "L9-M9.4-t3",
       "title": "When a smaller model will do"
      },
      {
       "id": "L9-M9.4-t4",
       "title": "Context reduction & batching"
      },
      {
       "id": "L9-M9.4-t5",
       "title": "Throughput & utilization at scale"
      }
     ]
    },
    {
     "id": "M9.5",
     "anchor": "m9-5",
     "name": "Caching architecture",
     "sessions": 1,
     "topics": [
      {
       "id": "L9-M9.5-t0",
       "title": "The four caches in an AI system"
      },
      {
       "id": "L9-M9.5-t1",
       "title": "What is safe to cache"
      },
      {
       "id": "L9-M9.5-t2",
       "title": "Semantic caching"
      },
      {
       "id": "L9-M9.5-t3",
       "title": "Freshness vs latency & cost"
      },
      {
       "id": "L9-M9.5-t4",
       "title": "Measuring the hit rate"
      }
     ]
    },
    {
     "id": "M9.6",
     "anchor": "m9-6",
     "name": "Reliability, guardrails & graceful degradation",
     "sessions": 2,
     "topics": [
      {
       "id": "L9-M9.6-t0",
       "title": "Designing for every failure"
      },
      {
       "id": "L9-M9.6-t1",
       "title": "Timeouts, circuit breakers & queues"
      },
      {
       "id": "L9-M9.6-t2",
       "title": "Guardrails at system boundaries"
      },
      {
       "id": "L9-M9.6-t3",
       "title": "Graceful degradation"
      },
      {
       "id": "L9-M9.6-t4",
       "title": "Human approval for high-risk actions"
      },
      {
       "id": "L9-M9.6-t5",
       "title": "Service-level expectations"
      }
     ]
    },
    {
     "id": "M9.7",
     "anchor": "m9-7",
     "name": "AI pipeline orchestration",
     "sessions": 1,
     "topics": [
      {
       "id": "L9-M9.7-t0",
       "title": "The end-to-end flow"
      },
      {
       "id": "L9-M9.7-t1",
       "title": "Deterministic vs model-delegated decisions"
      },
      {
       "id": "L9-M9.7-t2",
       "title": "Sync, async, queued or long-running"
      },
      {
       "id": "L9-M9.7-t3",
       "title": "Avoiding unnecessary agentic complexity"
      },
      {
       "id": "L9-M9.7-t4",
       "title": "Component boundaries"
      }
     ]
    },
    {
     "id": "M9.8",
     "anchor": "m9-8",
     "name": "Monitoring, feedback & continuous improvement",
     "sessions": 1,
     "topics": [
      {
       "id": "L9-M9.8-t0",
       "title": "Wiring evals & feedback into production"
      },
      {
       "id": "L9-M9.8-t1",
       "title": "What to monitor"
      },
      {
       "id": "L9-M9.8-t2",
       "title": "Explicit & implicit feedback"
      },
      {
       "id": "L9-M9.8-t3",
       "title": "Failures become evaluation cases"
      },
      {
       "id": "L9-M9.8-t4",
       "title": "Versioning for traceable regressions"
      },
      {
       "id": "L9-M9.8-t5",
       "title": "Deploy → observe → improve → redeploy"
      }
     ]
    },
    {
     "id": "M9.9",
     "anchor": "m9-9",
     "name": "AI system design case studies",
     "sessions": 2,
     "topics": [
      {
       "id": "L9-M9.9-t0",
       "title": "Whiteboard and defend the choices"
      },
      {
       "id": "L9-M9.9-t1",
       "title": "Design around"
      },
      {
       "id": "L9-M9.9-t2",
       "title": "RAG & fresh knowledge"
      },
      {
       "id": "L9-M9.9-t3",
       "title": "Citations"
      },
      {
       "id": "L9-M9.9-t4",
       "title": "Model routing"
      },
      {
       "id": "L9-M9.9-t5",
       "title": "Caching"
      },
      {
       "id": "L9-M9.9-t6",
       "title": "Escalation to humans"
      },
      {
       "id": "L9-M9.9-t7",
       "title": "Latency & cost constraints"
      },
      {
       "id": "L9-M9.9-t8",
       "title": "Design around"
      },
      {
       "id": "L9-M9.9-t9",
       "title": "Large codebase context"
      },
      {
       "id": "L9-M9.9-t10",
       "title": "Retrieval"
      },
      {
       "id": "L9-M9.9-t11",
       "title": "Tool & code execution"
      },
      {
       "id": "L9-M9.9-t12",
       "title": "Model selection"
      },
      {
       "id": "L9-M9.9-t13",
       "title": "Sandboxing"
      },
      {
       "id": "L9-M9.9-t14",
       "title": "Long-running tasks"
      },
      {
       "id": "L9-M9.9-t15",
       "title": "Design around"
      },
      {
       "id": "L9-M9.9-t16",
       "title": "Search & retrieval"
      },
      {
       "id": "L9-M9.9-t17",
       "title": "Planning"
      },
      {
       "id": "L9-M9.9-t18",
       "title": "Parallel tool calls"
      },
      {
       "id": "L9-M9.9-t19",
       "title": "Context management"
      },
      {
       "id": "L9-M9.9-t20",
       "title": "Long-running execution"
      },
      {
       "id": "L9-M9.9-t21",
       "title": "Citations"
      },
      {
       "id": "L9-M9.9-t22",
       "title": "Cost budgets & failure recovery"
      },
      {
       "id": "L9-M9.9-t23",
       "title": "Requirements → architecture → trade-offs"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L9-cap0",
     "anchor": "ship-m9-10",
     "title": "Capstone: AI System Design Document",
     "topics": [
      {
       "id": "L9-cap0-t0",
       "title": "A complete design document"
      },
      {
       "id": "L9-cap0-t1",
       "title": "Requirements & success criteria"
      },
      {
       "id": "L9-cap0-t2",
       "title": "Expected traffic & constraints"
      },
      {
       "id": "L9-cap0-t3",
       "title": "High-level architecture"
      },
      {
       "id": "L9-cap0-t4",
       "title": "Model choice & routing"
      },
      {
       "id": "L9-cap0-t5",
       "title": "Context / RAG architecture"
      },
      {
       "id": "L9-cap0-t6",
       "title": "Tools & agents where required"
      },
      {
       "id": "L9-cap0-t7",
       "title": "Caching strategy"
      },
      {
       "id": "L9-cap0-t8",
       "title": "Latency & cost budget"
      },
      {
       "id": "L9-cap0-t9",
       "title": "Reliability & fallback strategy"
      },
      {
       "id": "L9-cap0-t10",
       "title": "Security & guardrails"
      },
      {
       "id": "L9-cap0-t11",
       "title": "Evaluation & monitoring"
      },
      {
       "id": "L9-cap0-t12",
       "title": "User-feedback loop"
      },
      {
       "id": "L9-cap0-t13",
       "title": "Scaling strategy"
      },
      {
       "id": "L9-cap0-t14",
       "title": "A diagram and the rejected alternatives"
      }
     ],
     "result": "A system design document you can defend in an AI system-design interview or an architecture review."
    }
   ]
  },
  {
   "n": 10,
   "phase": 5,
   "title": "LLMOps: From Development to Production",
   "summary": "Take your RAG app and agent to production: versioning, evals on every change, guardrails, containers, AWS deployment, and monitoring.",
   "prereq": "Level 0 · Software Engineering Fundamentals",
   "weights": {
    "interview": 7,
    "job": 9
   },
   "modules": [
    {
     "id": "M10.1",
     "anchor": "m10-1",
     "name": "What LLMOps adds",
     "sessions": 1,
     "topics": [
      {
       "id": "L10-M10.1-t0",
       "title": "LLMOps vs MLOps"
      },
      {
       "id": "L10-M10.1-t1",
       "title": "Application vs model LLMOps"
      },
      {
       "id": "L10-M10.1-t2",
       "title": "Why LLM systems are hard to operate"
      },
      {
       "id": "L10-M10.1-t3",
       "title": "What a release consists of"
      },
      {
       "id": "L10-M10.1-t4",
       "title": "Operating RAG vs agents"
      },
      {
       "id": "L10-M10.1-t5",
       "title": "The lifecycle of this level"
      }
     ]
    },
    {
     "id": "M10.2",
     "anchor": "m10-2",
     "name": "Preparing your apps for production",
     "sessions": 1,
     "topics": [
      {
       "id": "L10-M10.2-t0",
       "title": "Reuse your Level 4 and 5 apps"
      },
      {
       "id": "L10-M10.2-t1",
       "title": "Configuration, not code"
      },
      {
       "id": "L10-M10.2-t2",
       "title": "Pinned model & dependency versions"
      },
      {
       "id": "L10-M10.2-t3",
       "title": "Traceable from the first request"
      },
      {
       "id": "L10-M10.2-t4",
       "title": "The Level 7 eval set as yardstick"
      }
     ]
    },
    {
     "id": "M10.3",
     "anchor": "m10-3",
     "name": "Experiment tracking & prompt versioning",
     "sessions": 2,
     "topics": [
      {
       "id": "L10-M10.3-t0",
       "title": "Experiments in MLflow"
      },
      {
       "id": "L10-M10.3-t1",
       "title": "Scores, prompts & outputs per run"
      },
      {
       "id": "L10-M10.3-t2",
       "title": "Comparing runs"
      },
      {
       "id": "L10-M10.3-t3",
       "title": "A baseline before changes"
      },
      {
       "id": "L10-M10.3-t4",
       "title": "A prompt registry"
      },
      {
       "id": "L10-M10.3-t5",
       "title": "Staging & production labels"
      },
      {
       "id": "L10-M10.3-t6",
       "title": "Runtime fetch with a fallback"
      },
      {
       "id": "L10-M10.3-t7",
       "title": "Rollback by moving a label"
      },
      {
       "id": "L10-M10.3-t8",
       "title": "Traces linked to prompt versions"
      }
     ]
    },
    {
     "id": "M10.4",
     "anchor": "m10-4",
     "name": "Evaluation as a release gate",
     "sessions": 2,
     "topics": [
      {
       "id": "L10-M10.4-t0",
       "title": "The eval suite as DeepEval tests"
      },
      {
       "id": "L10-M10.4-t1",
       "title": "RAG & agent metrics"
      },
      {
       "id": "L10-M10.4-t2",
       "title": "Per-metric thresholds"
      },
      {
       "id": "L10-M10.4-t3",
       "title": "Reviewed synthetic cases"
      },
      {
       "id": "L10-M10.4-t4",
       "title": "Handling non-determinism"
      },
      {
       "id": "L10-M10.4-t5",
       "title": "Fast subset vs full suite"
      },
      {
       "id": "L10-M10.4-t6",
       "title": "Prompt & model changes gated too"
      },
      {
       "id": "L10-M10.4-t7",
       "title": "Gated runs logged in MLflow"
      }
     ]
    },
    {
     "id": "M10.5",
     "anchor": "m10-5",
     "name": "Runtime guardrails",
     "sessions": 2,
     "topics": [
      {
       "id": "L10-M10.5-t0",
       "title": "Level 8 threats as runtime checks"
      },
      {
       "id": "L10-M10.5-t1",
       "title": "Schema validation & re-asking"
      },
      {
       "id": "L10-M10.5-t2",
       "title": "Topical rails with NeMo Guardrails"
      },
      {
       "id": "L10-M10.5-t3",
       "title": "Input & output checks"
      },
      {
       "id": "L10-M10.5-t4",
       "title": "Agent tool, step & spend limits"
      },
      {
       "id": "L10-M10.5-t5",
       "title": "Guardrail latency & false positives"
      },
      {
       "id": "L10-M10.5-t6",
       "title": "Logging every block"
      }
     ]
    },
    {
     "id": "M10.6",
     "anchor": "m10-6",
     "name": "Application serving & containerization",
     "sessions": 3,
     "topics": [
      {
       "id": "L10-M10.6-t0",
       "title": "A FastAPI backend"
      },
      {
       "id": "L10-M10.6-t1",
       "title": "Streaming with server-sent events"
      },
      {
       "id": "L10-M10.6-t2",
       "title": "Timeouts & disconnects"
      },
      {
       "id": "L10-M10.6-t3",
       "title": "Health & readiness endpoints"
      },
      {
       "id": "L10-M10.6-t4",
       "title": "A thin Streamlit frontend"
      },
      {
       "id": "L10-M10.6-t5",
       "title": "Showing streams & errors"
      },
      {
       "id": "L10-M10.6-t6",
       "title": "Docker images"
      },
      {
       "id": "L10-M10.6-t7",
       "title": "The stack in Docker Compose"
      },
      {
       "id": "L10-M10.6-t8",
       "title": "Secrets at runtime, not in images"
      }
     ]
    },
    {
     "id": "M10.7",
     "anchor": "m10-7",
     "name": "CI/CD with GitHub Actions",
     "sessions": 2,
     "topics": [
      {
       "id": "L10-M10.7-t0",
       "title": "Tests → eval gate → build"
      },
      {
       "id": "L10-M10.7-t1",
       "title": "Commit-tagged images"
      },
      {
       "id": "L10-M10.7-t2",
       "title": "Pipeline secrets"
      },
      {
       "id": "L10-M10.7-t3",
       "title": "Manual approval for production"
      },
      {
       "id": "L10-M10.7-t4",
       "title": "Rollback to a known tag"
      }
     ]
    },
    {
     "id": "M10.8",
     "anchor": "m10-8",
     "name": "Deployment on AWS",
     "sessions": 3,
     "topics": [
      {
       "id": "L10-M10.8-t0",
       "title": "EC2 with an IAM role"
      },
      {
       "id": "L10-M10.8-t1",
       "title": "Secrets Manager"
      },
      {
       "id": "L10-M10.8-t2",
       "title": "Releases with CodeDeploy"
      },
      {
       "id": "L10-M10.8-t3",
       "title": "In-place vs blue/green"
      },
      {
       "id": "L10-M10.8-t4",
       "title": "Load balancer & streaming timeouts"
      },
      {
       "id": "L10-M10.8-t5",
       "title": "Auto Scaling groups"
      },
      {
       "id": "L10-M10.8-t6",
       "title": "Scale on concurrency, not CPU"
      },
      {
       "id": "L10-M10.8-t7",
       "title": "Provider rate limits cap first"
      }
     ]
    },
    {
     "id": "M10.9",
     "anchor": "m10-9",
     "name": "Monitoring & observability",
     "sessions": 3,
     "topics": [
      {
       "id": "L10-M10.9-t0",
       "title": "Prometheus & Node Exporter"
      },
      {
       "id": "L10-M10.9-t1",
       "title": "Application metrics"
      },
      {
       "id": "L10-M10.9-t2",
       "title": "Grafana dashboards"
      },
      {
       "id": "L10-M10.9-t3",
       "title": "Alerts that need a human"
      },
      {
       "id": "L10-M10.9-t4",
       "title": "Tracing in Langfuse"
      },
      {
       "id": "L10-M10.9-t5",
       "title": "Online evals & user feedback"
      },
      {
       "id": "L10-M10.9-t6",
       "title": "Failures back into the suite"
      }
     ]
    },
    {
     "id": "M10.10",
     "anchor": "m10-10",
     "name": "Incidents, rollbacks & change management",
     "sessions": 1,
     "topics": [
      {
       "id": "L10-M10.10-t0",
       "title": "LLM-specific incidents"
      },
      {
       "id": "L10-M10.10-t1",
       "title": "The lever for each cause"
      },
      {
       "id": "L10-M10.10-t2",
       "title": "Runbooks"
      },
      {
       "id": "L10-M10.10-t3",
       "title": "Re-evaluate on model changes"
      },
      {
       "id": "L10-M10.10-t4",
       "title": "Blameless reviews"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L10-cap0",
     "anchor": "ship-m10-11",
     "title": "Capstone: LLMOps Project",
     "topics": [
      {
       "id": "L10-cap0-t0",
       "title": "One app, the whole lifecycle"
      },
      {
       "id": "L10-cap0-t1",
       "title": "Versioned prompts & tracked runs"
      },
      {
       "id": "L10-cap0-t2",
       "title": "A CI gate that blocks a regression"
      },
      {
       "id": "L10-cap0-t3",
       "title": "Guardrails with logged blocks"
      },
      {
       "id": "L10-cap0-t4",
       "title": "A streaming stack in Compose"
      },
      {
       "id": "L10-cap0-t5",
       "title": "CI/CD to EC2 via CodeDeploy"
      },
      {
       "id": "L10-cap0-t6",
       "title": "Dashboards, alerts & traces"
      },
      {
       "id": "L10-cap0-t7",
       "title": "A rollback & a runbook"
      }
     ],
     "result": "A deployed LLM application where every change is versioned and evaluated, and whose health, quality, and cost stay visible."
    }
   ]
  },
  {
   "n": 11,
   "phase": 5,
   "title": "Managed AI Platforms",
   "summary": "Ship on managed AI platforms — cloud provider services, open-weight hosting, or routers — and decide what to delegate.",
   "prereq": "Level 9 · AI System Design",
   "weights": {
    "interview": 6,
    "job": 7
   },
   "modules": [
    {
     "id": "M11.1",
     "anchor": "m11-1",
     "name": "The three ways to consume a model",
     "sessions": 1,
     "topics": [
      {
       "id": "L11-M11.1-t0",
       "title": "Three ways to consume a model"
      },
      {
       "id": "L11-M11.1-t1",
       "title": "Open weights without running GPUs"
      },
      {
       "id": "L11-M11.1-t2",
       "title": "Why regulated teams cannot use a public API"
      },
      {
       "id": "L11-M11.1-t3",
       "title": "Comparing the three paths"
      },
      {
       "id": "L11-M11.1-t4",
       "title": "Platform, gateway, or both"
      }
     ]
    },
    {
     "id": "M11.2",
     "anchor": "m11-2",
     "name": "Platform anatomy: Bedrock, Vertex AI & Azure AI Foundry",
     "sessions": 2,
     "topics": [
      {
       "id": "L11-M11.2-t0",
       "title": "The shape all three share"
      },
      {
       "id": "L11-M11.2-t1",
       "title": "Reading a model catalog"
      },
      {
       "id": "L11-M11.2-t2",
       "title": "Invoking through the platform"
      },
      {
       "id": "L11-M11.2-t3",
       "title": "Same ideas, different vocabulary"
      },
      {
       "id": "L11-M11.2-t4",
       "title": "Calling a hosted model"
      },
      {
       "id": "L11-M11.2-t5",
       "title": "Swapping models inside one catalog"
      },
      {
       "id": "L11-M11.2-t6",
       "title": "What the platform does not give you"
      }
     ]
    },
    {
     "id": "M11.3",
     "anchor": "m11-3",
     "name": "Identity, networking & tenancy",
     "sessions": 2,
     "topics": [
      {
       "id": "L11-M11.3-t0",
       "title": "Cloud identity instead of API keys"
      },
      {
       "id": "L11-M11.3-t1",
       "title": "Least privilege for model access"
      },
      {
       "id": "L11-M11.3-t2",
       "title": "Auditing who invoked what"
      },
      {
       "id": "L11-M11.3-t3",
       "title": "Private connectivity, no public egress"
      },
      {
       "id": "L11-M11.3-t4",
       "title": "Tenant isolation on shared infrastructure"
      },
      {
       "id": "L11-M11.3-t5",
       "title": "Encryption & customer-managed keys"
      }
     ]
    },
    {
     "id": "M11.4",
     "anchor": "m11-4",
     "name": "Regions, residency & compliance",
     "sessions": 1,
     "topics": [
      {
       "id": "L11-M11.4-t0",
       "title": "Models exist per region"
      },
      {
       "id": "L11-M11.4-t1",
       "title": "Data residency & localization"
      },
      {
       "id": "L11-M11.4-t2",
       "title": "Retention & training terms in writing"
      },
      {
       "id": "L11-M11.4-t3",
       "title": "Connecting back to governance"
      },
      {
       "id": "L11-M11.4-t4",
       "title": "When your model is not in your region"
      }
     ]
    },
    {
     "id": "M11.5",
     "anchor": "m11-5",
     "name": "Capacity, quotas & cost",
     "sessions": 2,
     "topics": [
      {
       "id": "L11-M11.5-t0",
       "title": "On-demand vs provisioned throughput"
      },
      {
       "id": "L11-M11.5-t1",
       "title": "Reading the quota model"
      },
      {
       "id": "L11-M11.5-t2",
       "title": "Planning for burst traffic"
      },
      {
       "id": "L11-M11.5-t3",
       "title": "Defending a quota increase"
      },
      {
       "id": "L11-M11.5-t4",
       "title": "Cost per request, end to end"
      },
      {
       "id": "L11-M11.5-t5",
       "title": "Attributing spend per team or tenant"
      },
      {
       "id": "L11-M11.5-t6",
       "title": "Budgets & runaway-cost alerts"
      },
      {
       "id": "L11-M11.5-t7",
       "title": "Which pricing model wins at your volume"
      }
     ]
    },
    {
     "id": "M11.6",
     "anchor": "m11-6",
     "name": "Open-weight model platforms",
     "sessions": 2,
     "topics": [
      {
       "id": "L11-M11.6-t0",
       "title": "The open-weight hosting ladder"
      },
      {
       "id": "L11-M11.6-t1",
       "title": "Model hubs & checkpoint trust"
      },
      {
       "id": "L11-M11.6-t2",
       "title": "Serverless inference providers"
      },
      {
       "id": "L11-M11.6-t3",
       "title": "GPU compute platforms"
      },
      {
       "id": "L11-M11.6-t4",
       "title": "Serving it yourself with vLLM"
      },
      {
       "id": "L11-M11.6-t5",
       "title": "Per-token vs per-GPU-hour"
      },
      {
       "id": "L11-M11.6-t6",
       "title": "Cold starts & scale-to-zero"
      },
      {
       "id": "L11-M11.6-t7",
       "title": "Sizing hardware for a model"
      },
      {
       "id": "L11-M11.6-t8",
       "title": "What hosting open weights buys"
      },
      {
       "id": "L11-M11.6-t9",
       "title": "Open vs closed on your own task"
      }
     ]
    },
    {
     "id": "M11.7",
     "anchor": "m11-7",
     "name": "Model routers & LLM gateways",
     "sessions": 2,
     "topics": [
      {
       "id": "L11-M11.7-t0",
       "title": "One endpoint, many providers"
      },
      {
       "id": "L11-M11.7-t1",
       "title": "Hosted routers vs self-hosted proxies"
      },
      {
       "id": "L11-M11.7-t2",
       "title": "Routing rules & automatic failover"
      },
      {
       "id": "L11-M11.7-t3",
       "title": "Virtual keys, budgets & quotas"
      },
      {
       "id": "L11-M11.7-t4",
       "title": "One view of usage and cost"
      },
      {
       "id": "L11-M11.7-t5",
       "title": "The router is on the critical path"
      },
      {
       "id": "L11-M11.7-t6",
       "title": "Differences a router cannot hide"
      },
      {
       "id": "L11-M11.7-t7",
       "title": "Caching at the gateway"
      },
      {
       "id": "L11-M11.7-t8",
       "title": "When a router earns its place"
      },
      {
       "id": "L11-M11.7-t9",
       "title": "Routing changes who answers"
      }
     ]
    },
    {
     "id": "M11.8",
     "anchor": "m11-8",
     "name": "Managed building blocks: build or buy",
     "sessions": 3,
     "topics": [
      {
       "id": "L11-M11.8-t0",
       "title": "Managed retrieval & knowledge bases"
      },
      {
       "id": "L11-M11.8-t1",
       "title": "Managed retrieval vs your own stack"
      },
      {
       "id": "L11-M11.8-t2",
       "title": "Managed agent & workflow runtimes"
      },
      {
       "id": "L11-M11.8-t3",
       "title": "Managed guardrails"
      },
      {
       "id": "L11-M11.8-t4",
       "title": "Managed evaluation"
      },
      {
       "id": "L11-M11.8-t5",
       "title": "Managed fine-tuning & distillation"
      },
      {
       "id": "L11-M11.8-t6",
       "title": "Deciding layer by layer"
      },
      {
       "id": "L11-M11.8-t7",
       "title": "What to judge each candidate on"
      },
      {
       "id": "L11-M11.8-t8",
       "title": "Measuring the portability cost"
      },
      {
       "id": "L11-M11.8-t9",
       "title": "When buying is the honest call"
      }
     ]
    },
    {
     "id": "M11.9",
     "anchor": "m11-9",
     "name": "Portability, lock-in & migration",
     "sessions": 2,
     "topics": [
      {
       "id": "L11-M11.9-t0",
       "title": "What travels and what does not"
      },
      {
       "id": "L11-M11.9-t1",
       "title": "Keeping an abstraction in place"
      },
      {
       "id": "L11-M11.9-t2",
       "title": "The real costs of lock-in"
      },
      {
       "id": "L11-M11.9-t3",
       "title": "Migration as an evaluation exercise"
      },
      {
       "id": "L11-M11.9-t4",
       "title": "Catalog lag & deprecation"
      },
      {
       "id": "L11-M11.9-t5",
       "title": "Running two platforms in parallel"
      },
      {
       "id": "L11-M11.9-t6",
       "title": "Multi-cloud, honestly"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L11-cap0",
     "anchor": "ship-m11-10",
     "title": "Capstone: deploy on a managed platform",
     "topics": [
      {
       "id": "L11-cap0-t0",
       "title": "Redeploy an app you already built"
      },
      {
       "id": "L11-cap0-t1",
       "title": "Cloud identity, no API key"
      },
      {
       "id": "L11-cap0-t2",
       "title": "Private path & recorded data handling"
      },
      {
       "id": "L11-cap0-t3",
       "title": "One component bought, one built"
      },
      {
       "id": "L11-cap0-t4",
       "title": "Re-run your evals after the move"
      },
      {
       "id": "L11-cap0-t5",
       "title": "A gateway with a working fallback"
      },
      {
       "id": "L11-cap0-t6",
       "title": "Capacity sizing & budget alert"
      },
      {
       "id": "L11-cap0-t7",
       "title": "A platform decision record"
      }
     ],
     "result": "The same application running in an environment a regulated employer could actually use, with the key trade-offs written down."
    }
   ]
  },
  {
   "n": 12,
   "phase": 6,
   "title": "Multimodal 101: Beyond Text",
   "summary": "Learn how models handle images, audio, and video, where they fail, and how to choose the right model for non-text tasks.",
   "prereq": "Level 1 · LLM 101",
   "weights": {
    "interview": 4,
    "job": 5
   },
   "modules": [
    {
     "id": "M12.1",
     "anchor": "m12-1",
     "name": "Beyond text: what a multimodal model is",
     "sessions": 1,
     "topics": [
      {
       "id": "L12-M12.1-t0",
       "title": "What makes a model multimodal"
      },
      {
       "id": "L12-M12.1-t1",
       "title": "Native multimodal vs bolted-on pipeline"
      },
      {
       "id": "L12-M12.1-t2",
       "title": "Text as the interlingua"
      },
      {
       "id": "L12-M12.1-t3",
       "title": "What carries over from text LLMs"
      },
      {
       "id": "L12-M12.1-t4",
       "title": "What \"any-to-any\" really means"
      },
      {
       "id": "L12-M12.1-t5",
       "title": "What a pipeline throws away"
      }
     ]
    },
    {
     "id": "M12.2",
     "anchor": "m12-2",
     "name": "Vision: how images become tokens",
     "sessions": 1,
     "topics": [
      {
       "id": "L12-M12.2-t0",
       "title": "Patches & the vision encoder"
      },
      {
       "id": "L12-M12.2-t1",
       "title": "Why one image costs many tokens"
      },
      {
       "id": "L12-M12.2-t2",
       "title": "Tiling & detail settings"
      },
      {
       "id": "L12-M12.2-t3",
       "title": "What downscaling destroys"
      },
      {
       "id": "L12-M12.2-t4",
       "title": "Images share the context window"
      },
      {
       "id": "L12-M12.2-t5",
       "title": "Full image, crops, or overview"
      }
     ]
    },
    {
     "id": "M12.3",
     "anchor": "m12-3",
     "name": "Vision: capabilities & failure modes",
     "sessions": 1,
     "topics": [
      {
       "id": "L12-M12.3-t0",
       "title": "What vision models do well"
      },
      {
       "id": "L12-M12.3-t1",
       "title": "Counting, space & dense tables"
      },
      {
       "id": "L12-M12.3-t2",
       "title": "Fabricated visual detail"
      },
      {
       "id": "L12-M12.3-t3",
       "title": "Why vision failures happen"
      },
      {
       "id": "L12-M12.3-t4",
       "title": "Asking \"how reliably?\" for images"
      },
      {
       "id": "L12-M12.3-t5",
       "title": "Safeguards when reliability is short"
      }
     ]
    },
    {
     "id": "M12.4",
     "anchor": "m12-4",
     "name": "Vision: documents, charts & visual RAG",
     "sessions": 3,
     "topics": [
      {
       "id": "L12-M12.4-t0",
       "title": "Text-layer PDFs vs scans"
      },
      {
       "id": "L12-M12.4-t1",
       "title": "OCR vs native vision reading"
      },
      {
       "id": "L12-M12.4-t2",
       "title": "Layout & reading order"
      },
      {
       "id": "L12-M12.4-t3",
       "title": "Tables, forms & merged cells"
      },
      {
       "id": "L12-M12.4-t4",
       "title": "How models read charts"
      },
      {
       "id": "L12-M12.4-t5",
       "title": "Schema before prompt"
      },
      {
       "id": "L12-M12.4-t6",
       "title": "Extract & validate fields"
      },
      {
       "id": "L12-M12.4-t7",
       "title": "Grounding fields to page regions"
      },
      {
       "id": "L12-M12.4-t8",
       "title": "Document failure modes"
      },
      {
       "id": "L12-M12.4-t9",
       "title": "Routing low confidence to review"
      },
      {
       "id": "L12-M12.4-t10",
       "title": "Pages & regions as retrieval units"
      },
      {
       "id": "L12-M12.4-t11",
       "title": "Hybrid text + visual retrieval"
      },
      {
       "id": "L12-M12.4-t12",
       "title": "Citing the page you answered from"
      },
      {
       "id": "L12-M12.4-t13",
       "title": "When plain text beats visual"
      },
      {
       "id": "L12-M12.4-t14",
       "title": "The token cost of page images"
      }
     ]
    },
    {
     "id": "M12.5",
     "anchor": "m12-5",
     "name": "Vision: image & video generation",
     "sessions": 2,
     "topics": [
      {
       "id": "L12-M12.5-t0",
       "title": "Denoising, not next-token prediction"
      },
      {
       "id": "L12-M12.5-t1",
       "title": "What a prompt controls"
      },
      {
       "id": "L12-M12.5-t2",
       "title": "Seeds & reproducibility"
      },
      {
       "id": "L12-M12.5-t3",
       "title": "Resolution, steps & cost"
      },
      {
       "id": "L12-M12.5-t4",
       "title": "img2img, inpainting & outpainting"
      },
      {
       "id": "L12-M12.5-t5",
       "title": "Style & structural control"
      },
      {
       "id": "L12-M12.5-t6",
       "title": "Cost per accepted image"
      },
      {
       "id": "L12-M12.5-t7",
       "title": "What video adds: time & motion"
      },
      {
       "id": "L12-M12.5-t8",
       "title": "Provenance, watermarks & rights"
      }
     ]
    },
    {
     "id": "M12.6",
     "anchor": "m12-6",
     "name": "Audio: how sound becomes tokens",
     "sessions": 1,
     "topics": [
      {
       "id": "L12-M12.6-t0",
       "title": "Waveform to spectrogram to tokens"
      },
      {
       "id": "L12-M12.6-t1",
       "title": "Cost per second, not per word"
      },
      {
       "id": "L12-M12.6-t2",
       "title": "Transcribe-then-prompt vs audio-native"
      },
      {
       "id": "L12-M12.6-t3",
       "title": "What a transcript discards"
      },
      {
       "id": "L12-M12.6-t4",
       "title": "Why audio is latency-sensitive"
      },
      {
       "id": "L12-M12.6-t5",
       "title": "Where speech recognition breaks"
      }
     ]
    },
    {
     "id": "M12.7",
     "anchor": "m12-7",
     "name": "Audio: speech to text & text to speech",
     "sessions": 2,
     "topics": [
      {
       "id": "L12-M12.7-t0",
       "title": "What Whisper actually returns"
      },
      {
       "id": "L12-M12.7-t1",
       "title": "Batch vs streaming transcription"
      },
      {
       "id": "L12-M12.7-t2",
       "title": "Accents, code-mixing & noise"
      },
      {
       "id": "L12-M12.7-t3",
       "title": "Speaker diarization"
      },
      {
       "id": "L12-M12.7-t4",
       "title": "Word error rate in practice"
      },
      {
       "id": "L12-M12.7-t5",
       "title": "What Kokoro turns text into"
      },
      {
       "id": "L12-M12.7-t6",
       "title": "Voice choice & prosody"
      },
      {
       "id": "L12-M12.7-t7",
       "title": "Pronunciation control"
      },
      {
       "id": "L12-M12.7-t8",
       "title": "Streaming synthesis"
      },
      {
       "id": "L12-M12.7-t9",
       "title": "Hosted vs local speech models"
      }
     ]
    },
    {
     "id": "M12.8",
     "anchor": "m12-8",
     "name": "Audio: realtime voice agents",
     "sessions": 3,
     "topics": [
      {
       "id": "L12-M12.8-t0",
       "title": "Latency as the design constraint"
      },
      {
       "id": "L12-M12.8-t1",
       "title": "Where the milliseconds go"
      },
      {
       "id": "L12-M12.8-t2",
       "title": "Cascaded vs speech-to-speech"
      },
      {
       "id": "L12-M12.8-t3",
       "title": "Comparing the two architectures"
      },
      {
       "id": "L12-M12.8-t4",
       "title": "What can overlap"
      },
      {
       "id": "L12-M12.8-t5",
       "title": "Voice activity detection & endpointing"
      },
      {
       "id": "L12-M12.8-t6",
       "title": "Why endpointing is hard"
      },
      {
       "id": "L12-M12.8-t7",
       "title": "Barge-in & interruption"
      },
      {
       "id": "L12-M12.8-t8",
       "title": "Acting on partial transcripts"
      },
      {
       "id": "L12-M12.8-t9",
       "title": "State after a cut-short turn"
      },
      {
       "id": "L12-M12.8-t10",
       "title": "Silence, dead air & dropped calls"
      },
      {
       "id": "L12-M12.8-t11",
       "title": "Noise, crosstalk & bad mics"
      },
      {
       "id": "L12-M12.8-t12",
       "title": "Staying alive during tool calls"
      },
      {
       "id": "L12-M12.8-t13",
       "title": "What to say while waiting"
      },
      {
       "id": "L12-M12.8-t14",
       "title": "Reconstructing a bad call"
      }
     ]
    },
    {
     "id": "M12.9",
     "anchor": "m12-9",
     "name": "Cross-modal search & retrieval",
     "sessions": 1,
     "topics": [
      {
       "id": "L12-M12.9-t0",
       "title": "A shared embedding space"
      },
      {
       "id": "L12-M12.9-t1",
       "title": "CLIP-style joint embeddings"
      },
      {
       "id": "L12-M12.9-t2",
       "title": "Searching across modalities"
      },
      {
       "id": "L12-M12.9-t3",
       "title": "Cross-modal vs caption-then-search"
      },
      {
       "id": "L12-M12.9-t4",
       "title": "Where cross-modal retrieval fails"
      },
      {
       "id": "L12-M12.9-t5",
       "title": "Evaluating on your own collection"
      }
     ]
    },
    {
     "id": "M12.10",
     "anchor": "m12-10",
     "name": "Choosing a multimodal model",
     "sessions": 1,
     "topics": [
      {
       "id": "L12-M12.10-t0",
       "title": "Start from the modalities"
      },
      {
       "id": "L12-M12.10-t1",
       "title": "Per-image & per-minute pricing"
      },
      {
       "id": "L12-M12.10-t2",
       "title": "The context cost of images"
      },
      {
       "id": "L12-M12.10-t3",
       "title": "Latency by modality"
      },
      {
       "id": "L12-M12.10-t4",
       "title": "API vs self-hosting"
      },
      {
       "id": "L12-M12.10-t5",
       "title": "Privacy for voice, faces & scans"
      },
      {
       "id": "L12-M12.10-t6",
       "title": "Managed speech, vision & document services"
      },
      {
       "id": "L12-M12.10-t7",
       "title": "Shortlist, then test your own data"
      }
     ]
    },
    {
     "id": "M12.11",
     "anchor": "m12-11",
     "name": "Deep research & long-horizon scenarios",
     "sessions": 2,
     "topics": [
      {
       "id": "L12-M12.11-t0",
       "title": "Why long runs are different"
      },
      {
       "id": "L12-M12.11-t1",
       "title": "Decomposing a research question"
      },
      {
       "id": "L12-M12.11-t2",
       "title": "Breadth first, then depth"
      },
      {
       "id": "L12-M12.11-t3",
       "title": "Reading sources critically"
      },
      {
       "id": "L12-M12.11-t4",
       "title": "Reconciling disagreement"
      },
      {
       "id": "L12-M12.11-t5",
       "title": "Claims attached to sources"
      },
      {
       "id": "L12-M12.11-t6",
       "title": "Notes and interim summaries"
      },
      {
       "id": "L12-M12.11-t7",
       "title": "Knowing when to stop"
      },
      {
       "id": "L12-M12.11-t8",
       "title": "A report a human can audit"
      },
      {
       "id": "L12-M12.11-t9",
       "title": "How long runs fail"
      }
     ]
    },
    {
     "id": "M12.12",
     "anchor": "m12-12",
     "name": "On-device & edge modalities",
     "sessions": 1,
     "topics": [
      {
       "id": "L12-M12.12-t0",
       "title": "Why modalities suit the device"
      },
      {
       "id": "L12-M12.12-t1",
       "title": "Quantization & what it costs"
      },
      {
       "id": "L12-M12.12-t2",
       "title": "Phone & laptop hardware limits"
      },
      {
       "id": "L12-M12.12-t3",
       "title": "What on-device buys you"
      },
      {
       "id": "L12-M12.12-t4",
       "title": "On-device, self-hosted or API"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L12-cap0",
     "anchor": "ship-m12-13",
     "title": "Capstone: ship a multimodal build",
     "topics": [
      {
       "id": "L12-cap0-t0",
       "title": "Pick one realistic build"
      },
      {
       "id": "L12-cap0-t1",
       "title": "At least two modalities"
      },
      {
       "id": "L12-cap0-t2",
       "title": "Real inputs, not samples"
      },
      {
       "id": "L12-cap0-t3",
       "title": "Modality-specific failures"
      },
      {
       "id": "L12-cap0-t4",
       "title": "Latency and cost per request"
      },
      {
       "id": "L12-cap0-t5",
       "title": "Document one real failure"
      },
      {
       "id": "L12-cap0-t6",
       "title": "Runnable by someone else"
      }
     ],
     "result": "A working multimodal application that handles real inputs, with known latency, cost, and limits."
    }
   ]
  },
  {
   "n": 13,
   "phase": 6,
   "title": "Fine-Tuning",
   "summary": "Fine-tune only after prompting, retrieval, and orchestration have hit their limits — and prove the gain with evals.",
   "prereq": "Level 1 · LLM 101",
   "weights": {
    "interview": 7,
    "job": 3
   },
   "modules": [
    {
     "id": "M13.1",
     "anchor": "m13-1",
     "name": "Should you fine-tune?",
     "sessions": 1,
     "topics": [
      {
       "id": "L13-M13.1-t0",
       "title": "Fine-tuning as the costliest option"
      },
      {
       "id": "L13-M13.1-t1",
       "title": "What fine-tuning is good for"
      },
      {
       "id": "L13-M13.1-t2",
       "title": "What it is not good for"
      },
      {
       "id": "L13-M13.1-t3",
       "title": "Start from a measured failure"
      },
      {
       "id": "L13-M13.1-t4",
       "title": "The full cost of a tune"
      },
      {
       "id": "L13-M13.1-t5",
       "title": "Tied to one base model"
      }
     ]
    },
    {
     "id": "M13.2",
     "anchor": "m13-2",
     "name": "Data curation for fine-tuning",
     "sessions": 2,
     "topics": [
      {
       "id": "L13-M13.2-t0",
       "title": "Specify the behavior first"
      },
      {
       "id": "L13-M13.2-t1",
       "title": "Where examples come from"
      },
      {
       "id": "L13-M13.2-t2",
       "title": "Match the chat template"
      },
      {
       "id": "L13-M13.2-t3",
       "title": "Loss on responses, not prompts"
      },
      {
       "id": "L13-M13.2-t4",
       "title": "Few clean beats many noisy"
      },
      {
       "id": "L13-M13.2-t5",
       "title": "Cleaning bad examples"
      },
      {
       "id": "L13-M13.2-t6",
       "title": "Balancing edge cases"
      },
      {
       "id": "L13-M13.2-t7",
       "title": "Leak-free splits"
      },
      {
       "id": "L13-M13.2-t8",
       "title": "PII & licensed content"
      },
      {
       "id": "L13-M13.2-t9",
       "title": "Versioning the dataset"
      }
     ]
    },
    {
     "id": "M13.3",
     "anchor": "m13-3",
     "name": "Supervised Fine-Tuning (SFT)",
     "sessions": 2,
     "topics": [
      {
       "id": "L13-M13.3-t0",
       "title": "What SFT changes"
      },
      {
       "id": "L13-M13.3-t1",
       "title": "Hyperparameters that matter"
      },
      {
       "id": "L13-M13.3-t2",
       "title": "Full vs parameter-efficient"
      },
      {
       "id": "L13-M13.3-t3",
       "title": "A first SFT run with TRL"
      },
      {
       "id": "L13-M13.3-t4",
       "title": "Reading the loss curves"
      },
      {
       "id": "L13-M13.3-t5",
       "title": "Catastrophic forgetting"
      },
      {
       "id": "L13-M13.3-t6",
       "title": "Read outputs, not just loss"
      },
      {
       "id": "L13-M13.3-t7",
       "title": "Choosing a checkpoint"
      }
     ]
    },
    {
     "id": "M13.4",
     "anchor": "m13-4",
     "name": "LoRA & QLoRA",
     "sessions": 2,
     "topics": [
      {
       "id": "L13-M13.4-t0",
       "title": "LoRA adapters"
      },
      {
       "id": "L13-M13.4-t1",
       "title": "QLoRA on a quantized base"
      },
      {
       "id": "L13-M13.4-t2",
       "title": "Rank, alpha & target modules"
      },
      {
       "id": "L13-M13.4-t3",
       "title": "Adapters vs full fine-tuning"
      },
      {
       "id": "L13-M13.4-t4",
       "title": "PEFT with Unsloth or Axolotl"
      },
      {
       "id": "L13-M13.4-t5",
       "title": "Estimating GPU memory"
      },
      {
       "id": "L13-M13.4-t6",
       "title": "Tracking runs"
      },
      {
       "id": "L13-M13.4-t7",
       "title": "DIY vs managed fine-tuning"
      }
     ]
    },
    {
     "id": "M13.5",
     "anchor": "m13-5",
     "name": "Preference tuning & DPO",
     "sessions": 2,
     "topics": [
      {
       "id": "L13-M13.5-t0",
       "title": "Demonstrations vs preferences"
      },
      {
       "id": "L13-M13.5-t1",
       "title": "Building preference pairs"
      },
      {
       "id": "L13-M13.5-t2",
       "title": "Sources & rater agreement"
      },
      {
       "id": "L13-M13.5-t3",
       "title": "Avoiding length bias"
      },
      {
       "id": "L13-M13.5-t4",
       "title": "DPO intuition"
      },
      {
       "id": "L13-M13.5-t5",
       "title": "DPO after SFT"
      },
      {
       "id": "L13-M13.5-t6",
       "title": "What preference tuning is for"
      },
      {
       "id": "L13-M13.5-t7",
       "title": "When SFT is enough"
      }
     ]
    },
    {
     "id": "M13.6",
     "anchor": "m13-6",
     "name": "Reinforcement Fine-Tuning (RFT)",
     "sessions": 1,
     "topics": [
      {
       "id": "L13-M13.6-t0",
       "title": "Reward-based tuning"
      },
      {
       "id": "L13-M13.6-t1",
       "title": "RFT vs SFT vs DPO"
      },
      {
       "id": "L13-M13.6-t2",
       "title": "Tasks with gradable outputs"
      },
      {
       "id": "L13-M13.6-t3",
       "title": "Reward design & reward hacking"
      },
      {
       "id": "L13-M13.6-t4",
       "title": "Reaching RFT in practice"
      }
     ]
    },
    {
     "id": "M13.7",
     "anchor": "m13-7",
     "name": "Distillation",
     "sessions": 1,
     "topics": [
      {
       "id": "L13-M13.7-t0",
       "title": "Teacher → student"
      },
      {
       "id": "L13-M13.7-t1",
       "title": "Generating & filtering teacher outputs"
      },
      {
       "id": "L13-M13.7-t2",
       "title": "Capability for cost & latency"
      },
      {
       "id": "L13-M13.7-t3",
       "title": "Copied mistakes, low diversity"
      },
      {
       "id": "L13-M13.7-t4",
       "title": "Teacher terms of use"
      }
     ]
    },
    {
     "id": "M13.8",
     "anchor": "m13-8",
     "name": "Evaluating fine-tunes",
     "sessions": 2,
     "topics": [
      {
       "id": "L13-M13.8-t0",
       "title": "Baselines before training"
      },
      {
       "id": "L13-M13.8-t1",
       "title": "Same held-out set, same judge"
      },
      {
       "id": "L13-M13.8-t2",
       "title": "Beyond a single score"
      },
      {
       "id": "L13-M13.8-t3",
       "title": "Regressions outside the task"
      },
      {
       "id": "L13-M13.8-t4",
       "title": "Reading individual failures"
      },
      {
       "id": "L13-M13.8-t5",
       "title": "Simpler alternatives, one last time"
      },
      {
       "id": "L13-M13.8-t6",
       "title": "Writing the decision down"
      }
     ]
    },
    {
     "id": "M13.9",
     "anchor": "m13-9",
     "name": "Serving the adapter",
     "sessions": 2,
     "topics": [
      {
       "id": "L13-M13.9-t0",
       "title": "Separate adapter or merged weights"
      },
      {
       "id": "L13-M13.9-t1",
       "title": "Save, load & merge"
      },
      {
       "id": "L13-M13.9-t2",
       "title": "Multi-LoRA serving with vLLM"
      },
      {
       "id": "L13-M13.9-t3",
       "title": "Quantized export for Ollama"
      },
      {
       "id": "L13-M13.9-t4",
       "title": "Managed & serverless adapter hosting"
      },
      {
       "id": "L13-M13.9-t5",
       "title": "Matching template & tokenizer"
      },
      {
       "id": "L13-M13.9-t6",
       "title": "Versioning & rollback"
      },
      {
       "id": "L13-M13.9-t7",
       "title": "Gradual rollout via the gateway"
      },
      {
       "id": "L13-M13.9-t8",
       "title": "Latency & cost vs baseline"
      },
      {
       "id": "L13-M13.9-t9",
       "title": "Retraining triggers"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L13-cap0",
     "anchor": "ship-m13-10",
     "title": "Capstone: a LoRA that beats a prompted baseline",
     "topics": [
      {
       "id": "L13-cap0-t0",
       "title": "A narrow task with a measured failure"
      },
      {
       "id": "L13-cap0-t1",
       "title": "Metric & threshold up front"
      },
      {
       "id": "L13-cap0-t2",
       "title": "A strong prompted baseline"
      },
      {
       "id": "L13-cap0-t3",
       "title": "Clean, leak-free dataset"
      },
      {
       "id": "L13-cap0-t4",
       "title": "Reproducible LoRA/QLoRA run"
      },
      {
       "id": "L13-cap0-t5",
       "title": "Same-set comparison & cost"
      },
      {
       "id": "L13-cap0-t6",
       "title": "Regressions & one failure"
      },
      {
       "id": "L13-cap0-t7",
       "title": "Serve it, reproduce the numbers"
      },
      {
       "id": "L13-cap0-t8",
       "title": "A fine-tuning decision record"
      }
     ],
     "result": "A served fine-tuned model that beats a strong prompted baseline on a stated metric, with evals and costs documented."
    }
   ]
  },
  {
   "n": 14,
   "phase": 6,
   "title": "Projects",
   "summary": "Build 3–5 public portfolio projects that combine what you learned in earlier levels.",
   "prereq": "Level 4 · RAG",
   "weights": {
    "interview": 10,
    "job": 6
   },
   "modules": [
    {
     "id": "P14.1",
     "anchor": "p14-1",
     "name": "Document Q&A platform",
     "sessions": 3,
     "topics": [
      {
       "id": "L14-P14.1-t0",
       "title": "Document Q&A platform",
       "note": "Combine RAG with FastAPI and a retrieval eval, then deploy it publicly."
      }
     ]
    },
    {
     "id": "P14.2",
     "anchor": "p14-2",
     "name": "Resume ↔ JD screening agent",
     "sessions": 2,
     "topics": [
      {
       "id": "L14-P14.2-t0",
       "title": "Resume ↔ JD screening agent",
       "note": "Use tool calling and structured output on a realistic hiring task."
      }
     ]
    },
    {
     "id": "P14.3",
     "anchor": "p14-3",
     "name": "Multi-agent research report system",
     "sessions": 3,
     "topics": [
      {
       "id": "L14-P14.3-t0",
       "title": "Multi-agent research report system",
       "note": "Show LangGraph orchestration and state management."
      }
     ]
    },
    {
     "id": "P14.4",
     "anchor": "p14-4",
     "name": "MCP server for a real tool",
     "sessions": 2,
     "topics": [
      {
       "id": "L14-P14.4-t0",
       "title": "MCP server for a real tool",
       "note": "Connect a model to a calendar, CRM, or task manager."
      }
     ]
    },
    {
     "id": "P14.5",
     "anchor": "p14-5",
     "name": "Monitored production API",
     "sessions": 2,
     "topics": [
      {
       "id": "L14-P14.5-t0",
       "title": "Monitored production API",
       "note": "Cover routing, fallback, cost caps, and tracing."
      }
     ]
    },
    {
     "id": "P14.6",
     "anchor": "p14-6",
     "name": "Voice or multimodal build",
     "sessions": 3,
     "topics": [
      {
       "id": "L14-P14.6-t0",
       "title": "Voice or multimodal build",
       "note": "Ship a realtime voice agent or a vision pipeline."
      }
     ]
    },
    {
     "id": "P14.7",
     "anchor": "p14-7",
     "name": "Portfolio & positioning",
     "sessions": 1,
     "topics": [
      {
       "id": "L14-P14.7-t0",
       "title": "Portfolio & positioning",
       "note": "Write up your projects, publish them on GitHub, record demos, and present your work."
      }
     ]
    }
   ],
   "capstones": []
  },
  {
   "n": 15,
   "phase": 7,
   "title": "GenAI / AI Engineer Interview Prep",
   "summary": "Turn the roadmap into interview performance: scenario questions, system design, debugging, and trade-off discussions.",
   "prereq": "Level 14 · Projects",
   "weights": {
    "interview": 9,
    "job": 1
   },
   "modules": [
    {
     "id": "M15.1",
     "anchor": "m15-1",
     "name": "Interview strategy & role positioning",
     "sessions": 1,
     "topics": [
      {
       "id": "L15-M15.1-t0",
       "title": "How GenAI interviews have shifted"
      },
      {
       "id": "L15-M15.1-t1",
       "title": "Reading a job description"
      },
      {
       "id": "L15-M15.1-t2",
       "title": "AI Engineer vs GenAI DS vs DS"
      },
      {
       "id": "L15-M15.1-t3",
       "title": "Why the engineering layer dominates"
      },
      {
       "id": "L15-M15.1-t4",
       "title": "API-hosted vs self-hosted models"
      },
      {
       "id": "L15-M15.1-t5",
       "title": "A personalized preparation plan"
      }
     ]
    },
    {
     "id": "M15.2",
     "anchor": "m15-2",
     "name": "Production RAG interview scenarios",
     "sessions": 2,
     "topics": [
      {
       "id": "L15-M15.2-t0",
       "title": "Ingestion for messy enterprise data"
      },
      {
       "id": "L15-M15.2-t1",
       "title": "RAG at concurrent-user scale"
      },
      {
       "id": "L15-M15.2-t2",
       "title": "Splitting the architecture into services"
      },
      {
       "id": "L15-M15.2-t3",
       "title": "Stateless services, stateful stores"
      },
      {
       "id": "L15-M15.2-t4",
       "title": "Production infrastructure around RAG"
      },
      {
       "id": "L15-M15.2-t5",
       "title": "Asynchronous messaging & queues"
      },
      {
       "id": "L15-M15.2-t6",
       "title": "Service fallbacks"
      },
      {
       "id": "L15-M15.2-t7",
       "title": "Object, vector, graph & search storage"
      },
      {
       "id": "L15-M15.2-t8",
       "title": "Observability & SLAs"
      },
      {
       "id": "L15-M15.2-t9",
       "title": "Networking & IAM"
      },
      {
       "id": "L15-M15.2-t10",
       "title": "Secrets & encryption"
      },
      {
       "id": "L15-M15.2-t11",
       "title": "CI/CD & deployment"
      },
      {
       "id": "L15-M15.2-t12",
       "title": "\"Quality dropped after a week\""
      },
      {
       "id": "L15-M15.2-t13",
       "title": "Isolating the failing stage"
      }
     ]
    },
    {
     "id": "M15.3",
     "anchor": "m15-3",
     "name": "Agentic AI interview scenarios",
     "sessions": 2,
     "topics": [
      {
       "id": "L15-M15.3-t0",
       "title": "Designing an agent for a business task"
      },
      {
       "id": "L15-M15.3-t1",
       "title": "Workflow or autonomous agent"
      },
      {
       "id": "L15-M15.3-t2",
       "title": "Tools, MCP, memory & multi-agent"
      },
      {
       "id": "L15-M15.3-t3",
       "title": "Common failure scenarios"
      },
      {
       "id": "L15-M15.3-t4",
       "title": "Runaway loops"
      },
      {
       "id": "L15-M15.3-t5",
       "title": "Poor tool selection"
      },
      {
       "id": "L15-M15.3-t6",
       "title": "Tool failures"
      },
      {
       "id": "L15-M15.3-t7",
       "title": "Nondeterministic trajectories"
      },
      {
       "id": "L15-M15.3-t8",
       "title": "Excessive token & cost usage"
      },
      {
       "id": "L15-M15.3-t9",
       "title": "Context degradation"
      },
      {
       "id": "L15-M15.3-t10",
       "title": "Overly powerful tool permissions"
      },
      {
       "id": "L15-M15.3-t11",
       "title": "Human-in-the-loop checkpoints"
      },
      {
       "id": "L15-M15.3-t12",
       "title": "Debugging an agent from its trajectory"
      },
      {
       "id": "L15-M15.3-t13",
       "title": "When not to go autonomous"
      }
     ]
    },
    {
     "id": "M15.4",
     "anchor": "m15-4",
     "name": "Fine-tuning & model adaptation interviews",
     "sessions": 1,
     "topics": [
      {
       "id": "L15-M15.4-t0",
       "title": "Prompt vs RAG vs fine-tuning"
      },
      {
       "id": "L15-M15.4-t1",
       "title": "When fine-tuning earns its complexity"
      },
      {
       "id": "L15-M15.4-t2",
       "title": "LoRA, QLoRA, PEFT & quantization"
      },
      {
       "id": "L15-M15.4-t3",
       "title": "Deploying a fine-tuned open-weight model"
      },
      {
       "id": "L15-M15.4-t4",
       "title": "\"Accuracy dropped after deployment\""
      },
      {
       "id": "L15-M15.4-t5",
       "title": "What to investigate"
      }
     ]
    },
    {
     "id": "M15.5",
     "anchor": "m15-5",
     "name": "LLMOps & production debugging interviews",
     "sessions": 2,
     "topics": [
      {
       "id": "L15-M15.5-t0",
       "title": "Diagnosing production incidents"
      },
      {
       "id": "L15-M15.5-t1",
       "title": "Latency spikes, outages & cost explosions"
      },
      {
       "id": "L15-M15.5-t2",
       "title": "Fallbacks, retries & autoscaling"
      },
      {
       "id": "L15-M15.5-t3",
       "title": "Reading monitoring signals"
      },
      {
       "id": "L15-M15.5-t4",
       "title": "Alert, rollback or investigate"
      },
      {
       "id": "L15-M15.5-t5",
       "title": "Proprietary API vs self-hosted inference"
      }
     ]
    },
    {
     "id": "M15.6",
     "anchor": "m15-6",
     "name": "AI system-design interviews",
     "sessions": 2,
     "topics": [
      {
       "id": "L15-M15.6-t0",
       "title": "Turning ambiguity into assumptions"
      },
      {
       "id": "L15-M15.6-t1",
       "title": "Simplest viable architecture first"
      },
      {
       "id": "L15-M15.6-t2",
       "title": "Whiteboarding the full AI stack"
      },
      {
       "id": "L15-M15.6-t3",
       "title": "Model selection & routing"
      },
      {
       "id": "L15-M15.6-t4",
       "title": "RAG & context"
      },
      {
       "id": "L15-M15.6-t5",
       "title": "Tools & agents"
      },
      {
       "id": "L15-M15.6-t6",
       "title": "Caches"
      },
      {
       "id": "L15-M15.6-t7",
       "title": "Databases"
      },
      {
       "id": "L15-M15.6-t8",
       "title": "Inference services"
      },
      {
       "id": "L15-M15.6-t9",
       "title": "Observability"
      },
      {
       "id": "L15-M15.6-t10",
       "title": "Evals"
      },
      {
       "id": "L15-M15.6-t11",
       "title": "Security"
      },
      {
       "id": "L15-M15.6-t12",
       "title": "Deployment"
      },
      {
       "id": "L15-M15.6-t13",
       "title": "Designing under enterprise constraints"
      },
      {
       "id": "L15-M15.6-t14",
       "title": "Explaining trade-offs, not naming tools"
      },
      {
       "id": "L15-M15.6-t15",
       "title": "Systems to practise"
      },
      {
       "id": "L15-M15.6-t16",
       "title": "Enterprise support assistant"
      },
      {
       "id": "L15-M15.6-t17",
       "title": "Coding assistant"
      },
      {
       "id": "L15-M15.6-t18",
       "title": "Research agent"
      },
      {
       "id": "L15-M15.6-t19",
       "title": "Large-scale document intelligence"
      }
     ]
    },
    {
     "id": "M15.7",
     "anchor": "m15-7",
     "name": "Staying current without chasing hype",
     "sessions": 1,
     "topics": [
      {
       "id": "L15-M15.7-t0",
       "title": "A process for evaluating what is new"
      },
      {
       "id": "L15-M15.7-t1",
       "title": "Capability change vs hype"
      },
      {
       "id": "L15-M15.7-t2",
       "title": "Evaluating a newly released model"
      },
      {
       "id": "L15-M15.7-t3",
       "title": "Benchmarks → evals → controlled rollout"
      },
      {
       "id": "L15-M15.7-t4",
       "title": "\"How do you stay current?\""
      }
     ]
    },
    {
     "id": "M15.8",
     "anchor": "m15-8",
     "name": "Project & portfolio defense",
     "sessions": 2,
     "topics": [
      {
       "id": "L15-M15.8-t0",
       "title": "Choosing two or three projects to defend"
      },
      {
       "id": "L15-M15.8-t1",
       "title": "A structure for explaining each"
      },
      {
       "id": "L15-M15.8-t2",
       "title": "Problem → architecture → results"
      },
      {
       "id": "L15-M15.8-t3",
       "title": "Justifying every technology choice"
      },
      {
       "id": "L15-M15.8-t4",
       "title": "Quantifying the outcome"
      },
      {
       "id": "L15-M15.8-t5",
       "title": "Discussing failures openly"
      },
      {
       "id": "L15-M15.8-t6",
       "title": "Expected follow-ups"
      },
      {
       "id": "L15-M15.8-t7",
       "title": "\"Why didn't you use RAG?\""
      },
      {
       "id": "L15-M15.8-t8",
       "title": "\"Why not fine-tune?\""
      },
      {
       "id": "L15-M15.8-t9",
       "title": "\"Why do you need an agent?\""
      },
      {
       "id": "L15-M15.8-t10",
       "title": "\"What happens at 100× traffic?\""
      },
      {
       "id": "L15-M15.8-t11",
       "title": "\"How would you halve the cost?\""
      },
      {
       "id": "L15-M15.8-t12",
       "title": "\"What breaks first?\""
      }
     ]
    },
    {
     "id": "M15.9",
     "anchor": "m15-9",
     "name": "Behavioral communication for AI engineers",
     "sessions": 1,
     "topics": [
      {
       "id": "L15-M15.9-t0",
       "title": "Clarity without implementation detail"
      },
      {
       "id": "L15-M15.9-t1",
       "title": "Stating assumptions first"
      },
      {
       "id": "L15-M15.9-t2",
       "title": "Thinking in trade-offs"
      },
      {
       "id": "L15-M15.9-t3",
       "title": "Revealing a design progressively"
      },
      {
       "id": "L15-M15.9-t4",
       "title": "Measuring instead of bluffing"
      },
      {
       "id": "L15-M15.9-t5",
       "title": "Structuring experience-based answers"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L15-cap0",
     "anchor": "ship-m15-10",
     "title": "Capstone: Full Mock GenAI Interview Loop",
     "topics": [
      {
       "id": "L15-cap0-t0",
       "title": "Simulate a complete interview"
      },
      {
       "id": "L15-cap0-t1",
       "title": "Rapid production scenarios"
      },
      {
       "id": "L15-cap0-t2",
       "title": "RAG accuracy suddenly drops"
      },
      {
       "id": "L15-cap0-t3",
       "title": "Agent enters an expensive loop"
      },
      {
       "id": "L15-cap0-t4",
       "title": "Provider latency doubles"
      },
      {
       "id": "L15-cap0-t5",
       "title": "Fine-tuned model regresses"
      },
      {
       "id": "L15-cap0-t6",
       "title": "Prompt change doubles cost"
      },
      {
       "id": "L15-cap0-t7",
       "title": "Retriever fails on real queries"
      },
      {
       "id": "L15-cap0-t8",
       "title": "From ambiguous brief to architecture"
      },
      {
       "id": "L15-cap0-t9",
       "title": "The full design sequence"
      },
      {
       "id": "L15-cap0-t10",
       "title": "Deep follow-ups on one project"
      }
     ],
     "result": "A full mock interview loop that shows you can reason like an AI engineer under interview conditions."
    }
   ]
  }
 ]
};
