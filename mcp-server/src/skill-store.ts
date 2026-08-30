import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { SkillIdSchema } from "./schemas.js";
import type { ISkillDetail, ISkillMetadata } from "./types.js";

const DEFAULT_SKILLS_ROOT = fileURLToPath(new URL("../../skills/", import.meta.url));
const DEFAULT_LIBRARY_MAP = fileURLToPath(new URL("../../skill-library-map.md", import.meta.url));

const TAG_STOP_WORDS = new Set([
  "and",
  "for",
  "from",
  "into",
  "the",
  "this",
  "use",
  "when",
  "with",
  "work",
]);

interface IFrontmatter {
  name?: unknown;
  description?: unknown;
}

export class SkillStore {
  constructor(
    private readonly skillsRoot = DEFAULT_SKILLS_ROOT,
    private readonly libraryMapPath = DEFAULT_LIBRARY_MAP,
  ) {}

  async listSkills(): Promise<ISkillMetadata[]> {
    const ids = await this.listSkillIds();
    const skills = await Promise.all(ids.map((id) => this.readSkill(id)));
    return skills.map(({ content: _content, ...metadata }) => metadata);
  }

  async getSkill(rawId: unknown): Promise<ISkillDetail> {
    const id = SkillIdSchema.parse(rawId);
    const knownIds = await this.listSkillIds();
    if (!knownIds.includes(id)) throw new Error(`Skill not found: ${id}`);
    return this.readSkill(id);
  }

  async getLibraryMap(): Promise<string> {
    return readFile(this.libraryMapPath, "utf8");
  }

  private async listSkillIds(): Promise<string[]> {
    const entries = await readdir(this.skillsRoot, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isDirectory() && /^[a-z0-9-]+$/.test(entry.name))
      .map((entry) => entry.name)
      .sort();
  }

  private async readSkill(id: string): Promise<ISkillDetail> {
    const markdown = await readFile(path.join(this.skillsRoot, id, "SKILL.md"), "utf8");
    const { frontmatter, body } = splitFrontmatter(markdown);
    const name = typeof frontmatter.name === "string" ? frontmatter.name : id;
    const description =
      typeof frontmatter.description === "string" ? frontmatter.description : "";
    return {
      id,
      name,
      description,
      tags: inferTags(id, description),
      content: body,
    };
  }
}

function splitFrontmatter(markdown: string): { frontmatter: IFrontmatter; body: string } {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { frontmatter: {}, body: markdown.trim() };
  const parsed = parseYaml(match[1]);
  const frontmatter = parsed && typeof parsed === "object" ? (parsed as IFrontmatter) : {};
  return { frontmatter, body: match[2].trim() };
}

function inferTags(id: string, description: string): string[] {
  const tokens = `${id} ${description}`
    .toLowerCase()
    .match(/[a-z0-9][a-z0-9+-]*/g) ?? [];
  return [...new Set(tokens.filter((token) => token.length >= 3 && !TAG_STOP_WORDS.has(token)))]
    .slice(0, 12);
}

export const skillStore = new SkillStore();
