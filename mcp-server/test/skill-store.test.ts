import assert from "node:assert/strict";
import test from "node:test";
import { SkillStore } from "../src/skill-store.js";

const store = new SkillStore();

test("lists the bundled skills", async () => {
  const skills = await store.listSkills();
  assert.ok(skills.length >= 31);
  assert.ok(skills.some((skill) => skill.id === "flutter-skill-router"));
  assert.ok(skills.every((skill) => skill.name && skill.description));
});

test("returns one skill without exposing arbitrary paths", async () => {
  const skill = await store.getSkill("mcp-tool-consumption");
  assert.equal(skill.id, "mcp-tool-consumption");
  assert.match(skill.content, /# MCP Tool Consumption/);

  await assert.rejects(() => store.getSkill("../../etc"));
  await assert.rejects(() => store.getSkill("not-a-real-skill"), /Skill not found/);
});

test("returns the library routing map", async () => {
  const map = await store.getLibraryMap();
  assert.match(map, /# Skill Library Map/);
  assert.match(map, /flutter-skill-router/);
});

test("discovers and reads code review supporting files", async () => {
  const { files } = await store.getSkill("code-review");
  assert.deepEqual(files, [
    "evals/trigger-cases.json",
    "references/pr-review.md",
    "references/risk-routing.md",
    "templates/pr-review-output.md",
  ]);
  for (const path of files) {
    const file = await store.getSkillFile({ id: "code-review", path });
    assert.equal(file.path, path);
    assert.ok(file.content.trim());
  }
});

test("rejects paths outside the skill's listed files", async () => {
  const id = "code-review";
  for (const path of ["../SKILL.md", "references/../../README.md", "/etc/passwd", "references\\pr-review.md"]) {
    await assert.rejects(() => store.getSkillFile({ id, path }));
  }
  await assert.rejects(
    () => store.getSkillFile({ id, path: "references/backend-review.md" }),
    /Skill file not found/,
  );
});
