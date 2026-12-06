import assert from "node:assert/strict";
import test from "node:test";
import { recommendSkills } from "../src/recommender.js";
import { SkillStore } from "../src/skill-store.js";

const store = new SkillStore();

test("routes a specific Flutter integration-test request narrowly", async () => {
  const skills = await store.listSkills();
  const recommendations = recommendSkills(
    "Add a Flutter integration_test for the checkout flow on Android.",
    skills,
    5,
  );
  assert.equal(recommendations[0]?.id, "flutter-add-integration-test");
});

test("routes an MCP security request to relevant skills", async () => {
  const skills = await store.listSkills();
  const recommendations = recommendSkills(
    "Review a public MCP tool server for unsafe permissions and secrets.",
    skills,
    5,
  );
  const ids = recommendations.map((item) => item.id);
  assert.ok(ids.includes("mcp-tool-consumption"));
  assert.ok(ids.includes("agent-security-review"));
});

test("respects the result limit", async () => {
  const skills = await store.listSkills();
  const recommendations = recommendSkills("Review tests and security for a React PWA.", skills, 2);
  assert.ok(recommendations.length <= 2);
});

test("prioritizes explicit security review across web stacks", async () => {
  const skills = await store.listSkills();
  for (const task of [
    "Security review for a React frontend",
    "Security review for a Django backend",
    "Review this React diff for XSS risk in the rich text renderer.",
    "Check CSRF protection for these Django views using session cookies.",
    "Проверь безопасность фронтенда на React.",
  ]) {
    assert.equal(recommendSkills(task, skills, 1)[0]?.id, "agent-security-review", task);
  }
});

test("keeps ordinary React layout review routed to frontend rules", async () => {
  const skills = await store.listSkills();
  const recommendations = recommendSkills("Review React frontend layout", skills, 5);
  assert.equal(recommendations[0]?.id, "react-enterprise-rules");
  assert.ok(!recommendations.some(({ id }) => id === "agent-security-review"));
});

test("distinguishes independent, quick, and staged PR reviews", async () => {
  const skills = await store.listSkills();
  for (const [task, expected] of [
    ["Проведи независимое ревью PR, проверь смежное влияние и сохрани Markdown-отчёт", "pr-impact-review"],
    ["Проведи независимое ревью ПР", "pr-impact-review"],
    ["Review this pull request for downstream impact on API consumers", "pr-impact-review"],
    ["Independently review this pull request and trace its consumers", "pr-impact-review"],
    ["Independent review of this base/head diff", "pr-impact-review"],
    ["Quick PR review for merge readiness", "code-review"],
    ["Проведи поэтапное ревью PR с паузой после каждого раздела", "staged-review"],
  ]) {
    assert.equal(recommendSkills(task, skills, 1)[0]?.id, expected, task);
  }
});
