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
