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
