import type { ISkillMetadata, ISkillRecommendation } from "./types.js";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "app",
  "application",
  "build",
  "create",
  "for",
  "from",
  "in",
  "of",
  "on",
  "our",
  "the",
  "this",
  "to",
  "use",
  "with",
]);

const ROUTING_RULES: Array<{ skillId: string; phrases: string[] }> = [
  { skillId: "spec-driven-development", phrases: ["feature spec", "acceptance criteria", "bdd", "requirements"] },
  { skillId: "react-enterprise-rules", phrases: ["react", "redux", "frontend", "shadcn", "tailwind"] },
  { skillId: "astro-framework-best-practices", phrases: ["astro", "islands architecture"] },
  { skillId: "pwa-rules", phrases: ["pwa", "service worker", "offline", "installable"] },
  { skillId: "flutter-skill-router", phrases: ["new flutter app", "flutter feature", "flutter architecture"] },
  { skillId: "flutter-add-widget-test", phrases: ["flutter widget test", "widgettester"] },
  { skillId: "flutter-add-integration-test", phrases: ["flutter integration test", "integration_test"] },
  { skillId: "flutter-fix-layout-issues", phrases: ["renderflex", "unbounded height", "flutter overflow"] },
  { skillId: "flutter-use-http-package", phrases: ["flutter api", "dio", "flutter http"] },
  { skillId: "nestjs-backend-rules", phrases: ["nestjs", "nest.js", "controller", "dto"] },
  { skillId: "database-design-rules", phrases: ["database", "postgres", "prisma", "migration", "schema"] },
  { skillId: "testing-patterns", phrases: ["test strategy", "regression test", "unit test", "e2e"] },
  { skillId: "browser-test-cases", phrases: ["browser test case", "test-cases.json"] },
  { skillId: "typescript-code-review", phrases: ["typescript review", "type safety"] },
  { skillId: "code-review", phrases: ["pull request", "pr review", "merge readiness"] },
  {
    skillId: "agent-security-review",
    phrases: [
      "security", "authorization", "auth", "secrets", "pii", "unsafe permissions",
      "xss", "ssrf", "csrf", "csp", "file upload", "outbound destination", "third-party scripts",
    ],
  },
  { skillId: "mcp-tool-consumption", phrases: ["mcp", "model context protocol", "tool server"] },
  { skillId: "observability-rules", phrases: ["observability", "tracing", "audit log", "telemetry"] },
  { skillId: "a2a-agent-design", phrases: ["a2a", "agent card", "multi-agent"] },
  { skillId: "a2ui-patterns", phrases: ["a2ui", "generative ui"] },
  { skillId: "agentic-commerce-rules", phrases: ["agentic commerce", "payment", "checkout", "purchase"] },
];

const SECURITY_SKILL_ID = "agent-security-review";
const SECURITY_REVIEW_INTENT = /\b(?:security (?:code )?(?:review|audit|assessment|check)|(?:review|audit|check)\b[^.!?]{0,80}\b(?:security|vulnerabilities|xss|ssrf|csrf|csp))\b|(?:ревью|аудит|провер\S*)[^.!?]{0,80}(?:безопасност|уязвимост)/iu;
const STAGED_REVIEW_INTENT = /\b(?:staged-review|(?:staged|step-by-step) review|pause after each (?:section|stage))\b|поэтапн\p{L}*\s+(?:ревью|проверк)|пауз\p{L}* после каждого (?:раздела|этапа)/iu;
const PR_REVIEW_TARGET = /\b(?:pr|mr|pull request|merge request|base[- ]head)\b|(?:^|[^\p{L}\p{N}])(?:пр|мр)(?=$|[^\p{L}\p{N}])/iu;
const INDEPENDENT_REVIEW_INTENT = /\b(?:independent(?:ly)?|impact review|downstream impact|affected consumers|related[- ]file impact)\b|независим\p{L}*|смежн\p{L}* влияни|влияни\p{L}* на потребител/iu;

export function recommendSkills(
  task: string,
  skills: ISkillMetadata[],
  limit: number,
): ISkillRecommendation[] {
  const normalizedTask = normalize(task);
  const securityReviewRequested = SECURITY_REVIEW_INTENT.test(normalizedTask);
  const reviewMode = STAGED_REVIEW_INTENT.test(normalizedTask)
    ? "staged-review"
    : /\bpr-impact-review\b/.test(normalizedTask) ||
        (PR_REVIEW_TARGET.test(normalizedTask) && INDEPENDENT_REVIEW_INTENT.test(normalizedTask))
      ? "pr-impact-review"
      : undefined;
  const taskTokens = tokenize(normalizedTask);
  const ruleBonus = new Map<string, string[]>();

  for (const rule of ROUTING_RULES) {
    const matched = rule.phrases.filter((phrase) => normalizedTask.includes(phrase));
    if (matched.length > 0) ruleBonus.set(rule.skillId, matched);
  }
  if (securityReviewRequested) {
    ruleBonus.set(SECURITY_SKILL_ID, ["explicit security review", ...(ruleBonus.get(SECURITY_SKILL_ID) ?? [])]);
  }
  if (reviewMode) ruleBonus.set(reviewMode, ["explicit review mode"]);

  return skills
    .filter((skill) => skill.id !== SECURITY_SKILL_ID || ruleBonus.has(SECURITY_SKILL_ID))
    .filter((skill) => skill.id !== "pr-impact-review" || reviewMode === skill.id)
    .map((skill) => scoreSkill(skill, taskTokens, ruleBonus.get(skill.id) ?? []))
    .filter((result) => result.score > 0)
    .sort((left, right) => {
      if (securityReviewRequested) {
        const securityPriority = Number(right.id === SECURITY_SKILL_ID) -
          Number(left.id === SECURITY_SKILL_ID);
        if (securityPriority !== 0) return securityPriority;
      }
      if (reviewMode) {
        const modePriority = Number(right.id === reviewMode) - Number(left.id === reviewMode);
        if (modePriority !== 0) return modePriority;
      }
      return right.score - left.score || left.id.localeCompare(right.id);
    })
    .slice(0, limit);
}

function scoreSkill(
  skill: ISkillMetadata,
  taskTokens: Set<string>,
  matchedPhrases: string[],
): ISkillRecommendation {
  const skillTokens = tokenize(normalize(`${skill.id} ${skill.name} ${skill.description}`));
  const matchedTokens = [...taskTokens].filter((token) => skillTokens.has(token));
  const idTokens = tokenize(skill.id.replaceAll("-", " "));
  const idCoverage = [...idTokens].filter((token) => taskTokens.has(token)).length;
  const score = matchedTokens.length * 3 + idCoverage * 2 + matchedPhrases.length * 12;
  const signals = [...matchedPhrases, ...matchedTokens].slice(0, 4);
  const reason = signals.length > 0
    ? `Matched task signals: ${signals.map((signal) => `"${signal}"`).join(", ")}.`
    : "Matched the skill metadata.";
  return { id: skill.id, name: skill.name, score, reason };
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim();
}

function tokenize(value: string): Set<string> {
  const tokens = value.match(/[a-z0-9][a-z0-9.+-]*/g) ?? [];
  return new Set(tokens.filter((token) => token.length >= 2 && !STOP_WORDS.has(token)));
}
