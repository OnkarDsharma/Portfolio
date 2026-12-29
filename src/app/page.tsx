"use client";

import { useEffect, useRef, useState } from "react";

import SakuraEditorialPoster from "@/components/ui/sakura-editorial-poster";
import { AnimatedFolder, type Project } from "@/components/ui/3d-folder";
import { OriginButton } from "@/components/ui/origin-button";
import { PrCarousel } from "@/components/ui/pr-carousel";
import { AnimatedDock } from "@/components/ui/animated-dock";
import { ThemeToggle } from "@/components/ui/theme-toggle";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12 .5A12 12 0 0 0 8.21 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.74.08-.74 1.21.09 1.85 1.24 1.85 1.24 1.08 1.85 2.83 1.32 3.52 1 .11-.8.42-1.32.76-1.62-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.3-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.4a1.56 1.56 0 0 1 0 3.1ZM5.5 10.2h2.88v8.4H5.5v-8.4Zm4.4 0h2.76v1.15h.04c.38-.72 1.32-1.48 2.72-1.48 2.91 0 3.44 1.92 3.44 4.4v4.33h-2.88v-4.05c0-1.01-.02-2.3-1.4-2.3-1.41 0-1.63 1.1-1.63 2.23v4.12H9.9v-8.4Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M18.9 2h3.41l-7.46 8.52L22.7 22h-6.77l-5.3-7.77L4.65 22H1.23L9.1 12.94 1.3 2h6.93l4.79 7.12L18.9 2Zm-1.2 18h1.88L7.13 3.9H5.16L17.7 20Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const folderData: { title: string; projects: Project[] }[] = [
  {
    title: "Open Source Contributions",
    projects: [
      {
        id: "osc-growthbook",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
        title: "GrowthBook (YCW22)",
        summary: "Open Source Contribution | 5 PRs: 2 merged, 1 closed, 2 open",
        // Not shown: projects with `prs` render a per-PR carousel instead.
        details: "",
        repoUrl: "https://github.com/growthbook/growthbook",
        highlights: [],
        tags: ["TypeScript", "REST API", "React", "GrowthBook"],
        prs: [
          {
            number: 6526,
            title: "Add API support for posting experiment comments",
            status: "merged",
            url: "https://github.com/growthbook/growthbook/pull/6526",
            meta: "TypeScript, Node.js, REST API, OpenAPI | Closes #6478",
            tags: ["REST API", "Backend", "OpenAPI"],
            details: `
• Added a new public REST endpoint, \`POST /api/v1/experiments/:id/comment\`, so comments can be posted on experiments programmatically; before this it was only possible through the UI.
• Reused the internal \`addComment\` service from \`back-end/src/services/discussions.ts\`, so the API applies the same \`canAddComment\` permission check, data model and validation as the UI's comment feature, with no duplicated business logic.
• Registered the route in \`experiments.router.ts\` and added a request validator in \`shared/src/validators/experiments.ts\`, so empty comments are rejected with a clear validation error and unknown experiment IDs return "Could not find experiment with that id" instead of crashing.
• Regenerated the OpenAPI spec (\`pnpm generate-openapi\`) and added the API docs page, so the endpoint shows up in GrowthBook's public API reference.
• Tested end-to-end against a local dev instance: comments appear instantly in the UI attributed to the API key's user; lint, type-check and Prettier all pass.
• Kept the scope to this repo and left MCP support as a follow-up, since GrowthBook's MCP server lives in a separate repo and generates its bindings from this OpenAPI spec.
`,
          },
          {
            number: 6904,
            title: "fix(saved-groups): reset pagination to page 1 when search filter changes",
            status: "merged",
            url: "https://github.com/growthbook/growthbook/pull/6904",
            meta: "TypeScript, React | Fixes #6889",
            tags: ["React", "Frontend", "Bug Fix"],
            details: `
• Fixed a bug on the Saved Groups "ID List" page where a search returned no results if the user was on any page other than page 1.
• Root cause: the table paginates client-side (\`NUM_PER_PAGE = 10\`) and filters correctly on every keystroke, but \`currentPage\` never reset, so the filtered array was sliced at a stale offset (e.g. \`slice(10, 20)\` on 3 matches) and came back empty.
• Fix: call \`setCurrentPage(1)\` in the search input's \`onChange\`, matching how the sort-order toggle in the same file already resets pagination.
• Verified with a 75-item list (8 pages): searching from page 2 and page 8 now finds matches in both directions, and search on page 1 plus sort + search together still work.
• Confirmed the Enterprise \`hasLargeSavedGroupFeature\` flag only affects a warning banner, so the fix applies on every plan.
• Ran lint, type-check and the test suite, and used \`git stash\` to show 33 failing \`RampMonitoringSignals\` tests also fail on unmodified \`main\`, so they're unrelated.
`,
          },
          {
            number: 6596,
            title: "Add namespace info to Start Experiment modal summary",
            status: "closed",
            url: "https://github.com/growthbook/growthbook/pull/6596",
            meta: "TypeScript, React | For #6594",
            tags: ["React", "Frontend", "UX"],
            details: `
• Added namespace targeting to the Summary section of the Start Experiment confirmation modal, which previously listed Traffic, Attribute Targeting, Saved Groups and Prerequisites but never mentioned namespaces.
• Without it, users could review the pre-launch summary and later find their traffic was limited to a namespace range they had configured earlier.
• Derived \`hasNamespace\`, \`namespaceName\` and \`namespaceCoverage\` from the experiment's latest phase using the existing \`getNamespaceDisplayData\` helper and \`useOrgSettings()\`, the same pattern used in \`TrafficAllocationFunnel.tsx\`.
• Rendered a conditional "Namespace" \`SummaryRow\` right after Traffic, shown only when a namespace is set (e.g. "test-adding-namespace (57%)").
• Front-end only, with no backend or schema changes; tested both the with- and without-namespace cases locally, and type-check, ESLint and Prettier pass.
`,
          },
          {
            number: 7347,
            title: "feat: add configurable maximum number of goal metrics per experiment",
            status: "open",
            url: "https://github.com/growthbook/growthbook/pull/7347",
            meta: "TypeScript, React, Node.js | Closes #7317",
            tags: ["Full Stack", "Validation", "Testing"],
            details: `
• Added an organization setting, \`maxGoalMetricsPerExperiment\`, so teams can cap how many goal metrics an experiment tracks, which helps avoid false discoveries from having too many primary outcomes.
• Added the setting under Settings → General → Experiment Settings (empty or 0 means unlimited) and exposed it in the REST settings API and the OpenAPI spec.
• Enforced the limit in the UI: \`MetricsSelector\` and \`ExperimentMetricsSelector\` disable extra options with "(Maximum of X reached)", and the New Experiment, Edit Metrics and Analysis Settings forms block over-limit submissions.
• Wrote a shared \`validateMaxGoalMetrics(settings, goalMetrics, experimentType)\` and enforced it in \`ExperimentModel\` create/update, the internal controllers, and the public \`POST /api/v1/experiments\`, \`/api/v2/experiments\` and \`/api/v1/experiments/:id\` endpoints.
• Kept the existing rules: multi-armed bandits still need exactly one decision metric, holdouts are exempt, and secondary and guardrail metrics stay unlimited.
• Added unit tests for the validator (unlimited, 0, undefined and negative limits across experiment types) and REST API tests that over-limit creates and updates are rejected.
`,
          },
          {
            number: 6469,
            title: "Add ownerName to experiment API responses",
            status: "open",
            url: "https://github.com/growthbook/growthbook/pull/6469",
            meta: "TypeScript, Node.js, REST API | Fixes #6435",
            tags: ["REST API", "Backend", "Caching"],
            details: `
• Added the owner's display name (\`ownerName\`) to experiment API responses alongside the raw \`owner\` user ID and \`ownerEmail\`, so the GrowthBook MCP server can show a readable creator instead of an ID.
• Changed the owner-info cache and resolver in \`services/owner.ts\` to store \`{ email, name }\` per user instead of just the email, so both fields come from a single lookup.
• Added \`ownerNameField\` next to \`ownerEmailField\` in the shared validators, added \`ownerName\` to \`apiExperimentShape\`, and regenerated the OpenAPI spec.
• Kept both fields optional: they're only filled when the owner resolves to a known user, and \`ownerName\` may be missing even when \`ownerEmail\` is present, since names are optional.
• Extended the owner service tests to cover \`ownerName\`, including users with no name, and checked that \`GET /experiments\` and \`GET /experiments/{id}\` return it.
`,
          },
        ],
      },
      {
        id: "osc-runanywhere",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
        title: "RunAnywhere AI (YCW26)",
        summary: "Open Source Contribution | 4 PRs: 2 merged, 2 open",
        // Not shown: projects with `prs` render a per-PR carousel instead.
        details: "",
        repoUrl: "https://github.com/RunanywhereAI/runanywhere-sdks",
        highlights: [],
        tags: ["Swift", "Kotlin", "C/C++", "JNI", "LLM"],
        prs: [
          {
            number: 1605,
            title: "fix(jni): clear pending listener exceptions in native-thread callbacks",
            status: "merged",
            url: "https://github.com/RunanywhereAI/runanywhere-sdks/pull/1605",
            meta: "Kotlin, C++, JNI | Closes #1570",
            tags: ["JNI", "Kotlin", "Bug Fix"],
            details: `
• Fixed a crash in the Kotlin SDK: when a download progress or SDK event listener threw, the JNI layer left the Java exception pending, and since these callbacks run on native threads with no Java caller, the next JNI call on that thread aborted the app under CheckJNI with an error pointing away from the real cause.
• Added a \`clearListenerException\` helper in \`runanywhere_commons_jni.cpp\` that logs, describes and clears the pending exception, called only in \`sdk_event_jni_callback\` and \`download_proto_jni_callback\`.
• Left the shared \`invokeProtoListener\` helper unchanged, so streaming calls running on the Java caller's own thread still pass the listener's exception back to that caller.
• Added an internal \`invokeListener\` helper in Kotlin so \`CppBridgeDownload.setProgressCallback\` and \`CppBridgeSDKEventStream.subscribe\` catch and log exceptions from the caller's lambda, keeping later updates flowing; an \`Error\` still reaches JNI, which clears it.
• Verified with a JVM harness under \`-Xcheck:jni\` against a real desktop \`librunanywhere_jni.so\` build, driving callbacks from Java and native \`std::thread\`s: 10–12 "JNI call made with exception pending" violations per test before the fix, 0 after.
`,
          },
          {
            number: 1049,
            title: "fix(swift): wire setLogLevel and configureLogging into commons logger",
            status: "merged",
            url: "https://github.com/RunanywhereAI/runanywhere-sdks/pull/1049",
            meta: "Swift, C/C++, C ABI | Closes #996",
            tags: ["Swift", "Logging", "Bug Fix"],
            details: `
• Fixed the Swift SDK's \`RunAnywhere.setLogLevel(_:)\` and \`configureLogging(_:)\`, which only changed Swift-side state and never forwarded the minimum log level across the C ABI to the C++ commons logger (\`rac_logger_set_min_level\`).
• Without it, native \`RAC_LOG_*\` statements kept filtering at commons' default \`RAC_LOG_INFO\`, and the MLX runtime log filter (which reads \`rac_logger_get_min_level()\`) ignored the app's level: \`.debug\` couldn't surface MLX debug logs and \`.error\` couldn't silence info/warning output on stderr.
• Added type-safe bidirectional mappings between the proto \`RALogLevel\` and the C ABI \`rac_log_level_t\` (\`RALogLevel.racLogLevel\` / \`rac_log_level_t.raLogLevel\`), avoiding fragile integer clamping or unsafe pointer casts.
• Made \`Logging.configure(_:)\` and \`Logging.setMinLogLevel(_:)\` forward to \`rac_logger_set_min_level\`, so \`setLogLevel\`, \`configureLogging\` and \`setDebugMode\` all keep commons in sync.
• Added \`LoggingParityTests\` covering the full enum mapping and verifying each public API updates \`rac_logger_get_min_level()\`, with teardown resetting to \`.info\` to avoid test-order side effects.
• Audited the Kotlin, Flutter, React Native and Web SDKs for the same gap and documented companion follow-ups to expose \`rac_logger_set_min_level\` in their native bridges.
`,
          },
          {
            number: 1721,
            title: "fix(llm): compile $ref, oneOf and allOf in schema grammars",
            status: "open",
            url: "https://github.com/RunanywhereAI/runanywhere-sdks/pull/1721",
            meta: "C++, JSON Schema, GBNF, llama.cpp | Part of #1701",
            tags: ["LLM", "Structured Output", "Compilers"],
            details: `
• Fixed the JSON Schema → GBNF grammar compiler behind structured LLM output, which only understood \`anyOf\`, \`const\`, \`enum\` and \`type\` and compiled everything else to a plain string rule; a root \`$ref\` to an object made the decoder emit a JSON string while the prompt asked for an object.
• Added local \`$ref\` resolution (\`#/$defs\`, \`definitions\`, any JSON pointer with \`~0\`/\`~1\` escapes and percent-encoding), compiling each target to one shared rule so repeated refs stay linear and recursive schemas (trees, linked lists) become recursive GBNF rules.
• Compiled \`oneOf\` as an alternation and implemented \`allOf\` merging (properties, required, per-property schemas, \`integer\` + \`number\` → \`integer\`), failing on conflicting \`type\`/\`const\`/\`enum\` instead of silently dropping constraints.
• Made inexpressible schemas return errors instead of a string rule, including grammars a decoder could never finish: input-free reference cycles (left recursion llama.cpp rejects at generation time) and recursion with no finite instance, plus depth (128) and rule-count (4096) limits.
• Added 20 new test cases (29/29, full ctest 113/113), checked the grammars against llama.cpp's own parser and matcher, and ran ~20 adversarial schemas under ASan/UBSan with no findings and each under 10 ms.
`,
          },
          {
            number: 1720,
            title: "test(swift): make the live RAG Solutions event sink @Sendable",
            status: "open",
            url: "https://github.com/RunanywhereAI/runanywhere-sdks/pull/1720",
            meta: "Swift 6, Concurrency, Combine | Fixes #1706",
            tags: ["Swift", "Concurrency", "Testing"],
            details: `
• Traced a Swift 6 runtime isolation trap in a \`@MainActor\` RAG test: the \`eventBus.ragEvents.sink\` closure inherited main-actor isolation, but the Solutions retrieve step publishes from a native worker thread and \`EventBus\` forwards with no scheduler hop.
• Marked the sink closure \`@Sendable\` so it no longer inherits main-actor isolation; it only reads a \`Sendable\` proto event and calls the thread-safe \`XCTestExpectation.fulfill()\`.
• Chose this over \`.receive(on: DispatchQueue.main)\` so the test doesn't depend on the main actor being free and keeps the synchronous delivery ordering from #1685.
• Without a Mac, reproduced each link on Linux: the trap and fix in a Swift 6.2 container with a Combine-like stand-in and with OpenCombine using \`EventBus\`'s exact publisher chain, and confirmed in the C++ core that the RAG event arrives on a worker thread.
`,
          },
        ],
      },
      {
        id: "osc-5",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
        title: "ParadeDB (YCS23): max_expansions for Fuzzy Search",
        summary: "Open Source Contribution | Rust, PostgreSQL (pgrx), Tantivy | Nov 2026",
        details: `
• Added \`max_expansions\` to ParadeDB's fuzzy search (\`pdb.fuzzy\`), capping each fuzzy term at the 50 closest matches by default (same as Elasticsearch/Lucene) to prevent query blow-up.
• Implemented bounded-heap top-k term selection in ParadeDB's Tantivy fork, so only the closest candidate terms are kept as the term dictionary is walked.
• Bit-packed the new option into a Postgres typmod while keeping previously stored values readable, preserving backward compatibility.
• Covered the change with proptest property tests, pg_regress and integration tests, reaching 95% patch coverage; PRs open across ParadeDB and its Tantivy fork.
`,
        highlights: [],
        tags: ["Rust", "PostgreSQL", "Tantivy", "Search"],
      },
      {
        id: "osc-4",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
        title: "Onyx (YCW24): GitLab Connector Branch Support",
        summary: "Open Source Contribution | Python, GitLab API | PR #12676",
        details: `
• Added configurable branch support to Onyx's GitLab connector, letting it sync from any branch instead of only the repo's default, with zero config change required for existing users.
• Threaded the new branch parameter through two separate GitLab API calls (file listing + file content) to keep them in sync and prevent mismatched file states.
• Replaced raw API exceptions with clear, descriptive errors for invalid or inaccessible branches, and fixed GitLab links to point to the correct branch instead of always defaulting to main.
• Wrote regression tests against a live GitLab repo covering branch override, default fallback, and error handling, verified full backward compatibility with the pinned python-gitlab version.
`,
        highlights: [],
        tags: ["Python", "GitLab API", "Backend"],
      },
      {
        id: "osc-3",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80",
        title: "Tenstorrent",
        summary: "Modernized low-level C/C++ type declarations in the tt-metal repo of Tenstorrent while collaborating through review and issues.",
        details:
          "Merged a contribution modernizing kernel-level C/C++ type declarations across Quasar and Wormhole components, while collaborating with maintainers through issue discussions and code review to keep the change aligned with upstream expectations.",
        highlights: [
          "Worked through issue discussions before merging changes.",
          "Helped modernize low-level declarations across components.",
          "Kept the contribution aligned with maintainer feedback.",
        ],
        tags: ["C/C++", "Code Review", "Collaboration"],
      },
      
    ],
  },
  {
    title: "Experience",
    projects: [
      {
        id: "exp-1",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
        title: "BigBrick Technologies: Backend Developer Intern",
        summary: "BigBrick Technologies Private Limited | Remote | Oct 2026 – Present",
        details: `
• Built TenderHub, a government procurement intelligence platform for contractors, on Node.js, Express, MongoDB and Redis, with a React frontend and an admin console.
• Wrote Playwright scrapers for 7 state tender portals plus the GeM marketplace, with captcha solving (OCR + vision-model fallback), resumable crawls and duplicate-free ingestion, scheduled 6 times a day on GitHub Actions.
• Built a document pipeline that compresses tender PDFs with Ghostscript and stores them in Cloudflare R2, with a backup mirror and automatic re-fetching of missing files.
• Built an AI analysis pipeline that reads a tender's documents and generates a pre-bid report (BOQ estimates, eligibility, compliance) in under 60 seconds, running on Gemini, DeepSeek or Claude with cost tracking.
• Added WhatsApp tender alerts through BullMQ queues and Razorpay payments with webhook verification.
• Secured the platform with JWT and Google sign-in, role-based access, rate limits and bot protection, and covered it with 20+ backend test suites.
`,
        highlights: [],
        tags: ["Node.js", "MongoDB", "Redis", "Playwright", "Cloudflare R2", "LLMs"],
      },
    ],
  },
  {
    title: "Projects",
    projects: [
      
      {
        id: "proj-1",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
        title: "Website Security Scanner API",
        summary: "A production-ready REST API that scans any website across 10 parallel security checks, including HTTP headers, TLS/SSL, SPF/DMARC, CORS, cookie security, exposed files, and CMS detection, and returns a scored JSON security report.",
        details:
          "I built the system with security and reliability in mind, adding SSRF protection, private IP and cloud metadata blocking, per-IP rate limiting, and accurate failure handling to avoid misleading scan results. The API was published on RapidAPI with tiered pricing and has grown to 265+ users, turning a technical security tool into a real-world product. I also built a public web demo that lets non-technical users run scans directly from their browser, creating a simple funnel into the API.",
        liveUrl: "https://website-security-scanner-api.vercel.app/",
        repoUrl: "https://github.com/OnkarDsharma/website-security-api",
        highlights: [],
        tags: ["Node.js", "Vercel", "REST API", "DNS/TLS"],
      },
      {
        id: "proj-2",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
        title: "CSC Sarthi",
        summary: "An AI-powered pre-submission platform built to help citizens and CSC operators catch errors before submitting applications across 30+ government services.",
        details:
          "I developed the ML-based rejection-risk engine, achieving ~87% validation accuracy, along with field-level explanations to help users understand potential issues. I also built an OCR document verification pipeline that extracts Name, ID, and DOB and cross-checks them against form data to detect document mismatches. The platform also includes a WhatsApp pre-verification workflow and an analytics dashboard tracking rejection patterns across 30+ districts. The project was selected by the Chhattisgarh Government as a winning solution at E-Summit’26, where our team won the AIML category hackathon. This gave the project validation beyond a prototype and demonstrated its potential for solving a real government-service workflow problem.",
        liveUrl: "https://csc-ai-copilot.vercel.app/",
        repoUrl: "https://github.com/GAURAV-1313/csc",
        highlights: [],
        tags: ["Python", "Django", "Scikit-learn", "OCR"],
      },
      {
        id: "proj-3",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
        title: "LiteLLM Gateway",
        summary: "A micro-subscription SaaS platform for premium LLM access with rate limiting and streaming.",
        details:
          "Engineered a micro-subscription SaaS platform providing short-term access to premium LLMs such as Claude Sonnet and GPT-4o. The architecture used a Redis-based hybrid rate limiter with a hidden ~100K token ceiling, a three-tier storage setup, prompt caching, and Server-Sent Events for real-time token responses.",
        repoUrl: "https://github.com/OnkarDsharma/LiteLLM",
        highlights: [
          "Replaced recurring $20/month subscriptions with short-term access.",
          "Structured storage with PostgreSQL, MongoDB, and S3/Cloudflare R2.",
          "Reduced inference costs while streaming token responses in real time.",
        ],
        tags: ["React", "Node.js", "PostgreSQL", "MongoDB", "Redis"],
      },
    ],
  },
  {
    title: "Achievements",
    projects: [
      {
        id: "ach-1",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
        title: "Hackathon Winner",
        summary: "Won first place at E-Summit 2026 by pitching a civic-tech automation tool.",
        details:
          "Secured first place by pitching a civic-tech automation tool to an expert panel, showcasing live document parsing and compliance-check capabilities during the E-Summit 2026 hackathon.",
        highlights: [
          "Delivered a live demo focused on document parsing.",
          "Showcased compliance-check capabilities under panel review.",
          "Presented a solution aimed at civic-tech automation.",
        ],
        tags: ["E-Summit 2026", "Hackathon", "Civic Tech"],
      },
      {
        id: "ach-2",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
        title: "Case Study Winner",
        summary: "Won the Xcelerate 2026 case study competition with a proposal for a Central India manufacturing hub.",
        details:
          "Proposed a strategic 'Three pillars solution' for a Central India Manufacturing Hub and successfully defended the proposal and counter-questions from the judging panel during Xcelerate 2026.",
        highlights: [
          "Built a strategy centered on three pillars.",
          "Defended the proposal against panel counter-questions.",
          "Won the case study competition at Xcelerate 2026.",
        ],
        tags: ["Xcelerate 2026", "Strategy", "Competition"],
      },
      {
        id: "ach-3",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80",
        title: "Head of Art Society",
        summary: "Led a team of 50 students organizing campus-wide cultural events and workshops.",
        details:
          "As Head of Art Society (Indradhanush), led a team of 50 students in organizing campus-wide cultural events and workshops at IIIT Naya Raipur from Aug 2025 to July 2026, combining leadership and coordination across the society's programming.",
        highlights: [
          "Managed a 50-student team across events and workshops.",
          "Supported campus-wide cultural programming and coordination.",
          "Built leadership experience alongside technical work.",
        ],
        tags: ["Leadership", "Indradhanush", "Community"],
      },
    ],
  },
];

type GitHubDay = {
  date: string;
  level: number;
};

type GitHubContributionResponse = {
  total: number;
  cells: GitHubDay[];
};

type ContributionCell = { level: number; date: string } | null;

// GitHub's dark palette: level 0 is an empty grey square, 1–4 go dark → bright green.
const CONTRIBUTION_COLORS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

const formatDay = (date: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(date));

function buildContributionGrid(cells: GitHubDay[]) {
  if (!cells.length) {
    return { grid: Array.from({ length: 7 }, () => Array.from({ length: 53 }, (): ContributionCell => null)), monthLabels: [] };
  }

  const sorted = [...cells].sort((a, b) => a.date.localeCompare(b.date));
  // Dates are plain YYYY-MM-DD; read them as UTC so the weekday never shifts with the viewer's timezone.
  const firstDate = new Date(`${sorted[0].date}T00:00:00Z`);
  const lastDate = new Date(`${sorted[sorted.length - 1].date}T00:00:00Z`);
  const startOffset = firstDate.getUTCDay();
  const totalDays = Math.round((lastDate.getTime() - firstDate.getTime()) / 86400000) + 1;
  const totalWeeks = Math.ceil((totalDays + startOffset) / 7);
  const grid = Array.from({ length: 7 }, () => Array.from({ length: totalWeeks }, (): ContributionCell => null));
  const monthLabels: { label: string; col: number }[] = [];

  sorted.forEach(({ date, level }) => {
    const current = new Date(`${date}T00:00:00Z`);
    const dayIndex = Math.round((current.getTime() - firstDate.getTime()) / 86400000) + startOffset;
    const col = Math.floor(dayIndex / 7);
    grid[current.getUTCDay()][col] = { level, date };

    // Label a month at the first week that contains its 1st day (and the very first week).
    if (current.getUTCDate() === 1 || date === sorted[0].date) {
      const label = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(current);
      if (!monthLabels.some((m) => m.col === col)) monthLabels.push({ label, col });
    }
  });

  // Drop a label when the next month starts too close for both to fit.
  const spacedLabels = monthLabels.filter((month, index) => {
    const next = monthLabels[index + 1];
    return !next || next.col - month.col >= 3;
  });

  return { grid, monthLabels: spacedLabels };
}

type SelectedFile = {
  folderTitle: string;
  project: (typeof folderData)[number]["projects"][number];
} | null;

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<SelectedFile>(null);
  const contributionsRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [githubStats, setGithubStats] = useState<GitHubContributionResponse | null>(null);

  useEffect(() => {
    fetch("/api/github-contributions")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch GitHub contributions");
        return res.json() as Promise<GitHubContributionResponse>;
      })
      .then((data) => setGithubStats(data))
      .catch(() => {
        setGithubStats({ total: 0, cells: [] });
      });
  }, []);

  // On narrow screens the grid scrolls sideways; start at the most recent weeks.
  useEffect(() => {
    const el = contributionsRef.current;
    if (githubStats && el) el.scrollLeft = el.scrollWidth;
  }, [githubStats]);

  const contributionData = buildContributionGrid(githubStats?.cells ?? []);
  const weekCount = contributionData.grid[0].length;

  const formatProjectDetails = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;

    // If the text contains bullet markers, render as a list
    if (/^\s*(?:\u2022|\-|\*)/m.test(text)) {
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

      return (
        <ul className="list-disc pl-5 space-y-3">
          {lines.map((line, i) => {
            const content = line.replace(/^\s*(?:\u2022|\-|\*)\s*/, "");
            const parts = content.split(urlRegex);

            return (
              <li key={i} className="text-sm leading-7 text-foreground/85 md:text-[0.98rem]">
                {parts.map((part, index) => {
                  if (part.match(/^https?:\/\//)) {
                    return (
                      <a
                        key={`${part}-${index}`}
                        href={part}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#8c5a2d] underline decoration-[#8c5a2d]/60 underline-offset-4 transition hover:text-[#6a431e] dark:text-[#f0b27a] dark:hover:text-[#f7c99c]"
                      >
                        {part}
                      </a>
                    );
                  }

                  // Render inline code wrapped in backticks
                  const codeSplit = part.split(/(`[^`]+`)/g).filter(Boolean);
                  if (codeSplit.length > 1) {
                    return (
                      <span key={`${part}-${index}`}>
                        {codeSplit.map((seg, si) =>
                          /`[^`]+`/.test(seg) ? (
                            <code key={si} className="rounded bg-muted px-1 py-0.5 text-[0.92em] font-mono text-[#8c5a2d] dark:bg-white/[0.06] dark:text-[#f0b27a]">
                              {seg.replace(/`/g, "")}
                            </code>
                          ) : (
                            <span key={si}>{seg}</span>
                          ),
                        )}
                      </span>
                    );
                  }

                  return <span key={`${part}-${index}`}>{part}</span>;
                })}
              </li>
            );
          })}
        </ul>
      );
    }

    // Fallback: inline rendering with links preserved
    const parts = text.split(urlRegex);

    return parts.map((part, index) => {
      if (part.match(/^https?:\/\//)) {
        return (
          <a
            key={`${part}-${index}`}
            href={part}
            target="_blank"
            rel="noreferrer"
            className="text-[#8c5a2d] underline decoration-[#8c5a2d]/60 underline-offset-4 transition hover:text-[#6a431e] dark:text-[#f0b27a] dark:hover:text-[#f7c99c]"
          >
            {part}
          </a>
        );
      }

      const codeSplit = String(part).split(/(`[^`]+`)/g).filter(Boolean);
      if (codeSplit.length > 1) {
        return (
          <span key={`${part}-${index}`}>
            {codeSplit.map((seg, si) =>
              /`[^`]+`/.test(seg) ? (
                <code key={si} className="rounded bg-muted px-1 py-0.5 text-[0.92em] font-mono text-[#8c5a2d] dark:bg-white/[0.06] dark:text-[#f0b27a]">
                  {seg.replace(/`/g, "")}
                </code>
              ) : (
                <span key={si}>{seg}</span>
              ),
            )}
          </span>
        );
      }

      return <span key={`${part}-${index}`}>{part}</span>;
    });
  };

  const handleSelectProject = (
    project: (typeof folderData)[number]["projects"][number],
    folderTitle: string,
  ) => {
    setSelectedFile((current) => {
      if (current?.project.id === project.id) return null;
      return { folderTitle, project };
    });
  };

  const openFolder = folderData.find((folder) => folder.title === selectedFile?.folderTitle);

  const handleOpenFolder = (folderTitle: string) => {
    const folder = folderData.find((item) => item.title === folderTitle);
    if (!folder?.projects.length) return;

    setSelectedFile({ folderTitle, project: folder.projects[0] });
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      panelRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <main className="min-h-screen">
      <SakuraEditorialPoster
        title="ONKARESHWAR SHARMA"
        headline="heya, i'm onkareshwar"
        body=""
        footerLeft="Onkareshwar Sharma"
        footerCenter="Portfolio"
        footerRight="2026"
        socialHandle="@onkareshwar"
        sceneSrc="https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1920&q=80"
        sceneAlt="Cherry blossom scene"
        className="w-full"
      />

      <section className="relative mx-2 my-4 sm:mx-4 sm:my-6 overflow-hidden rounded-[2rem] border border-black/10 dark:border-white/10 dot-grid py-12 md:mx-8 md:py-16 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-black/15 dark:before:bg-white/10 before:content-[''] after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-black/15 dark:after:bg-white/10 after:content-['']">
        <div className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-black/10 dark:bg-white/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="-mt-12 mb-16 flex flex-col items-center justify-between gap-0 md:flex-row md:items-start md:gap-8">
            <div className="mt-8 max-w-[min(100%,34rem)] rounded-[2rem] md:ml-[clamp(0rem,4vw,3rem)] border border-[#d8b48b]/70 dark:border-[#e8a565]/25 cream-surface p-6 shadow-[0_20px_60px_rgba(60,40,20,0.08)] md:p-10">
              <p className="font-['Cormorant_Garamond'] text-4xl leading-none text-[#cf7a2a] md:text-5xl">
                tldr;
              </p>
              <div className="mt-6 space-y-6 text-[1.05rem] leading-8 text-slate-600 dark:text-[#cbbfb3] md:text-[1.1rem]">
                <p>
                  i&apos;m obsessed with shipping features, applications which people actually use {":)"}
                </p>
                <p>
                  i love contributing across YC startups, global AI startups helping them ship new features or fix their core bugs,
                  
                </p>
                <p>
                  recently shipped a website security scanner API with tier based subscription and scaled it to 264+ users in just 2 weeks.
                </p>
                <p>
                  i specialize across backend, systems and production AI (agents, pipelines, RAG).
                </p>
                <p>
                  I work with the intention of shipping.
                </p>
              </div>
            </div>

            <div className="order-first mt-10 shrink-0 md:order-none md:mr-[clamp(0rem,4vw,3rem)] md:mt-12 md:self-start lg:mt-16">
              <div className="rounded-full border border-[#d8b48b]/80 dark:border-[#e8a565]/30 cream-surface p-2 shadow-[0_20px_60px_rgba(60,40,20,0.08)]">
                <div
                  className="relative h-36 w-36 overflow-hidden rounded-full border border-white/80 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.92),rgba(246,219,199,0.88)_48%,rgba(215,143,108,0.92))] md:h-48 md:w-48 lg:h-52 lg:w-52"
                  style={{
                    backgroundImage: "url('/photo.jpeg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  aria-label="Onkareshwar Sharma portrait frame"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(0,0,0,0.06)_100%)]" />
                  <span className="sr-only">Onkareshwar Sharma</span>
                </div>
              </div>

              <div className="mt-5 flex justify-center md:mt-6">
                <a href="/Onkareshwar_Sharma_Resume.pdf" download>
                  <OriginButton className="h-12 rounded-full border-[0.5px] border-[#d8b48b]/80 dark:border-[#e8a565]/30 cream-surface px-6 text-base font-medium tracking-[0.12em] shadow-[0_18px_38px_-24px_rgba(60,40,20,0.35)] hover:brightness-105">
                    Resume
                  </OriginButton>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-20 md:mt-40 2xl:-mx-20">
          <div className="relative z-10 grid grid-cols-2 gap-3 justify-items-center md:gap-8 xl:grid-cols-4 xl:items-start xl:gap-5">
            {folderData.map((folder) => (
              <AnimatedFolder
                key={folder.title}
                title={folder.title}
                projects={folder.projects}
                className="w-full max-w-[360px]"
                selectedProjectId={selectedFile?.project.id ?? null}
                onSelectProject={handleSelectProject}
                onOpenFolder={handleOpenFolder}
              />
            ))}
          </div>

          <div ref={panelRef} className={`relative isolate scroll-mt-4 transition-[margin] duration-500 ${selectedFile ? "mt-6 md:mt-12" : "mt-0"}`}>
            <div
              className="glass-backdrop transition-opacity duration-500"
              style={{ opacity: selectedFile ? 1 : 0 }}
              aria-hidden="true"
            />
            <div
              className={`glass overflow-hidden rounded-[1.5rem] transition-[opacity,transform,max-height] duration-500 md:rounded-[2rem] ${
                selectedFile ? "max-h-[6000px]" : "max-h-0"
              }`}
              style={{
                opacity: selectedFile ? 1 : 0,
                // "none" (not translateY(0)) once open, so the tall blurred panel doesn't stay a separately composited layer;
                // Chromium/Brave can drop tiles of that layer and show only the blurred backdrop over the text.
                transform: selectedFile ? "none" : "translateY(24px)",
                pointerEvents: selectedFile ? "auto" : "none",
              }}
            >
              {selectedFile ? (
                <>
                {openFolder && openFolder.projects.length > 1 ? (
                  <div className="hidden gap-2 overflow-x-auto p-4 pb-0 [scrollbar-width:none] max-md:flex [@media(hover:none)]:flex">
                    {openFolder.projects.map((project) => {
                      const isActive = project.id === selectedFile.project.id;

                      return (
                        <button
                          key={project.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setSelectedFile({ folderTitle: openFolder.title, project })}
                          className={`min-h-11 max-w-[13rem] shrink-0 truncate rounded-full px-4 text-sm ${
                            isActive ? "bg-[#0b0d12] text-white dark:bg-[#f3e6d8] dark:text-[#1a1512]" : "glass-inset text-black/70 dark:text-white/70"
                          }`}
                        >
                          {project.title}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
                <div key={selectedFile.project.id} role="region" aria-label={selectedFile.project.title} className="flex flex-col gap-5 rounded-[inherit] p-5 *:shrink-0 md:p-8 lg:p-10">
                  <div className="flex flex-col items-start justify-between gap-4 md:flex-row">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-black/65 dark:text-white/60">
                        {selectedFile.folderTitle}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-4xl">
                        {selectedFile.project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-black/65 dark:text-white/60 md:text-base">
                        {selectedFile.project.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {selectedFile.project.repoUrl ? (
                        <a
                          href={selectedFile.project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Open project repository"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-[#0b0d12] text-white dark:bg-[#f3e6d8] dark:text-[#1a1512] transition hover:brightness-110"
                        >
                          <GitHubIcon />
                        </a>
                      ) : null}

                      {selectedFile.project.liveUrl ? (
                        <a
                          href={selectedFile.project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#c98d52]/80 cream-surface px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#1f1a17] dark:text-[#f3ece4] transition hover:brightness-105"
                        >
                          Live
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {selectedFile.project.prs?.length ? (
                    <PrCarousel prs={selectedFile.project.prs} renderDetails={formatProjectDetails} />
                  ) : (
                    <>
                    <div className="flex flex-wrap gap-2">
                      {selectedFile.project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="glass-inset rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-black/65 dark:text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="glass-inset rounded-2xl p-4 md:p-8">
                      <div className="text-sm leading-7 text-foreground/85 md:text-[0.98rem]">
                        {formatProjectDetails(selectedFile.project.details)}
                      </div>
                    </div>
                    </>
                  )}

                </div>
                </>
              ) : null}
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className="relative mx-2 my-4 sm:mx-4 sm:my-6 overflow-hidden rounded-[2rem] border border-black/10 dark:border-white/10 dot-grid py-10 md:mx-8 md:py-16 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-black/15 dark:before:bg-white/10 before:content-[''] after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-black/15 dark:after:bg-white/10 after:content-['']">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative md:pl-6">
            <p className="text-[2.3rem] font-semibold tracking-[-0.06em] text-[#111827] dark:text-[#f3ece4] md:text-[4rem]">
              github contributions
            </p>
          </div>

          <div className="relative mt-10 rounded-2xl border border-white/10 bg-[#0d1117] p-4 shadow-[0_24px_60px_rgba(2,6,23,0.45)] md:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-4">
              <p className="flex items-baseline gap-2">
                <span className="text-base font-semibold leading-none tracking-tight text-[#39d353] [text-shadow:0_0_8px_rgba(57,211,83,0.18)] tabular-nums md:text-lg">
                  {githubStats ? githubStats.total.toLocaleString() : "—"}
                </span>
                <span className="text-sm text-white/70">contributions in the last year</span>
              </p>
              <a
                href="https://github.com/OnkarDsharma"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[13px] text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <GitHubIcon />
                @OnkarDsharma
              </a>
            </div>

            <div
              ref={contributionsRef}
              className="overflow-x-auto [scrollbar-width:none] md:overflow-visible [&::-webkit-scrollbar]:hidden"
            >
              <div className="min-w-[44rem] md:min-w-0">
                <div
                  className="mb-2 grid overflow-hidden text-[13px] text-white/75"
                  style={{ gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`, columnGap: "4px" }}
                >
                  {contributionData.monthLabels.map((month) => (
                    <span key={`${month.label}-${month.col}`} className="row-start-1 whitespace-nowrap"
                      // Span 3 weeks and clamp to the grid so the last label never overflows.
                      style={{ gridColumn: `${Math.min(month.col, Math.max(weekCount - 3, 0)) + 1} / span 3` }}
                    >
                      {month.label}
                    </span>
                  ))}
                </div>

                <div
                  className="grid grid-flow-col"
                  style={{ gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`, gridTemplateRows: "repeat(7, auto)", gap: "4px" }}
                >
                  {Array.from({ length: weekCount }, (_, col) =>
                    contributionData.grid.map((row, rowIndex) => {
                      const cell = row[col];
                      return (
                        <div
                          key={`${rowIndex}-${col}`}
                          className="aspect-square w-full rounded-[3px] md:rounded-[4px]"
                          style={{ backgroundColor: CONTRIBUTION_COLORS[cell?.level ?? 0] ?? CONTRIBUTION_COLORS[0] }}
                          title={cell ? `${cell.level > 0 ? "Contributions" : "No contributions"} on ${formatDay(cell.date)}` : undefined}
                        />
                      );
                    }),
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span>Less</span>
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <span key={level} className="h-3.5 w-3.5 rounded-[3px]" style={{ backgroundColor: CONTRIBUTION_COLORS[level] }} />
                  ))}
                </div>
                <span>More</span>
              </div>

              <p className="text-white/40">{githubStats ? "Updated live from GitHub" : "Loading contributions…"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-2 my-4 sm:mx-4 sm:my-6 overflow-hidden rounded-[2rem] border border-black/10 dark:border-white/10 dot-grid py-10 md:mx-8 md:py-16 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-black/15 dark:before:bg-white/10 before:content-[''] after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-black/15 dark:after:bg-white/10 after:content-['']">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative md:pl-6">
            <p className="text-[2.5rem] font-semibold tracking-[-0.06em] text-[#111827] dark:text-[#f3ece4] md:text-[4rem]">
              about me
            </p>
          </div>

          <div className="mt-10 max-w-6xl text-[1.05rem] leading-[1.9] text-black/70 dark:text-white/70 md:text-[1.35rem] md:leading-[2.1]">
            <p>
              i&apos;m a computer science undergrad at IIIT Naya Raipur who just likes building and shipping stuff with a product mindset. i specialize in working with backend, production AI (agents, pipelines, RAG) stuff with the goal of shipping.
            </p>
            <p className="mt-4">
              i love to work in a fast paced environment, spending nights on caffeine shipping and fixing stuff. 
            </p>
            <p className="mt-4">
              aside from my tech side, i love to spend my free time creating art.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-x border-black/10 dark:border-white/10 dot-grid pb-28 pt-8 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-black/15 dark:before:bg-white/10 before:content-[''] after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-black/15 dark:after:bg-white/10 after:content-['']">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative border-t border-black/10 dark:border-white/10 pt-6">
            <div className="flex flex-col items-center justify-center gap-5 pb-6 text-center text-[0.95rem] text-black/60 dark:text-white/55 md:text-[1.1rem]">
              <p className="max-w-2xl text-[1.1rem] leading-7 text-black/70 dark:text-white/70 md:text-[1.4rem]">
                built using html, tailwind, next.js.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
        <AnimatedDock
          items={[
            { label: "LinkedIn", link: "https://www.linkedin.com/in/onkareshwar-sharma-b1a40132a/", target: "_blank", Icon: <LinkedInIcon /> },
            { label: "X", link: "https://x.com/HououinKyo1225", target: "_blank", Icon: <XIcon /> },
            { label: "GitHub", link: "https://github.com/OnkarDsharma", target: "_blank", Icon: <GitHubIcon /> },
            {
              label: "Email onkareshwarsharma7om@gmail.com",
              title: "onkareshwarsharma7om@gmail.com",
              link: "mailto:onkareshwarsharma7om@gmail.com",
              Icon: <MailIcon />,
            },
            {
              label: "Toggle dark mode",
              dividerBefore: true,
              element: (
                <ThemeToggle className="flex h-full w-full cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:text-white" />
              ),
            },
          ]}
        />
      </footer>
    </main>
  );
}
