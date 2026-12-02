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
