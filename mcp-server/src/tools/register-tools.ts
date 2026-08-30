import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { logToolCall } from "../logging.js";
import { recommendSkills } from "../recommender.js";
import {
  GetSkillInputSchema,
  RecommendSkillsInputSchema,
  SkillDetailSchema,
  SkillMetadataSchema,
  SkillRecommendationSchema,
} from "../schemas.js";
import { skillStore } from "../skill-store.js";
import { toPublicMessage } from "./util.js";

export function registerTools(server: McpServer): void {
  server.registerTool(
    "list_skills",
    {
      title: "List Skills",
      description:
        "List all skills in the Agentic Engineering Skill Kit with ids, names, descriptions, and inferred tags. Read-only.",
      outputSchema: { skills: z.array(SkillMetadataSchema) },
    },
    async () => {
      const startedAt = Date.now();
      try {
        const skills = await skillStore.listSkills();
        logToolCall("list_skills", {
          durationMs: Date.now() - startedAt,
          success: true,
          resultCount: skills.length,
        });
        return {
          content: [{ type: "text" as const, text: JSON.stringify(skills) }],
          structuredContent: { skills },
        };
      } catch (error) {
        logToolCall("list_skills", { durationMs: Date.now() - startedAt, success: false });
        return toolError(error);
      }
    },
  );

  server.registerTool(
    "get_skill",
    {
      title: "Get Skill",
      description:
        "Get one skill's metadata and SKILL.md instruction body by its kebab-case id. Use list_skills to discover ids. Read-only.",
      inputSchema: GetSkillInputSchema.shape,
      outputSchema: SkillDetailSchema.shape,
    },
    async (args) => {
      const startedAt = Date.now();
      try {
        const parsed = GetSkillInputSchema.parse(args);
        const skill = await skillStore.getSkill(parsed.id);
        logToolCall("get_skill", {
          durationMs: Date.now() - startedAt,
          success: true,
          skillId: skill.id,
        });
        return {
          content: [{ type: "text" as const, text: JSON.stringify(skill) }],
          structuredContent: { ...skill },
        };
      } catch (error) {
        logToolCall("get_skill", { durationMs: Date.now() - startedAt, success: false });
        return toolError(error);
      }
    },
  );

  server.registerTool(
    "recommend_skills",
    {
      title: "Recommend Skills",
      description:
        "Recommend the narrowest relevant skills for a free-form software task. Deterministic metadata routing; no LLM call. Read-only.",
      inputSchema: RecommendSkillsInputSchema.shape,
      outputSchema: { recommendations: z.array(SkillRecommendationSchema) },
    },
    async (args) => {
      const startedAt = Date.now();
      try {
        const parsed = RecommendSkillsInputSchema.parse(args);
        const skills = await skillStore.listSkills();
        const recommendations = recommendSkills(parsed.task, skills, parsed.limit);
        logToolCall("recommend_skills", {
          durationMs: Date.now() - startedAt,
          success: true,
          resultCount: recommendations.length,
          taskLength: parsed.task.length,
        });
        return {
          content: [{ type: "text" as const, text: JSON.stringify(recommendations) }],
          structuredContent: { recommendations },
        };
      } catch (error) {
        logToolCall("recommend_skills", { durationMs: Date.now() - startedAt, success: false });
        return toolError(error);
      }
    },
  );

  server.registerTool(
    "get_skill_library_map",
    {
      title: "Get Skill Library Map",
      description:
        "Get the library-wide routing map and recommended multi-skill workflows. Read-only.",
      outputSchema: { map: z.string() },
    },
    async () => {
      const startedAt = Date.now();
      try {
        const map = await skillStore.getLibraryMap();
        logToolCall("get_skill_library_map", {
          durationMs: Date.now() - startedAt,
          success: true,
          contentLength: map.length,
        });
        return {
          content: [{ type: "text" as const, text: map }],
          structuredContent: { map },
        };
      } catch (error) {
        logToolCall("get_skill_library_map", {
          durationMs: Date.now() - startedAt,
          success: false,
        });
        return toolError(error);
      }
    },
  );
}

function toolError(error: unknown) {
  return {
    content: [{ type: "text" as const, text: toPublicMessage(error) }],
    isError: true as const,
  };
}
