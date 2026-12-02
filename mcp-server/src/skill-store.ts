import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { GetSkillFileInputSchema, SkillIdSchema } from "./schemas.js";
import type { ISkillDetail, ISkillMetadata } from "./types.js";

const DEFAULT_SKILLS_ROOT = fileURLToPath(new URL("../../skills/", import.meta.url));
const DEFAULT_LIBRARY_MAP = fileURLToPath(new URL("../../skill-library-map.md", import.meta.url));
const SUPPORT_DIRECTORIES = new Set(["references", "templates", "examples", "evals"]);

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
    await this.requireSkill(id);
    const [skill, files] = await Promise.all([this.readSkill(id), this.listSkillFiles(id)]);
    return { ...skill, files };
  }

  async getSkillFile(input: unknown): Promise<{ id: string; path: string; content: string }> {
    const { id, path: file } = GetSkillFileInputSchema.parse(input);
    await this.requireSkill(id);
    const files = await this.listSkillFiles(id);
    if (!files.includes(file)) throw new Error(`Skill file not found: ${file}`);
    const content = await readFile(path.join(this.skillsRoot, id, file), "utf8");
    return { id, path: file, content };
  }

  private async requireSkill(id: string): Promise<void> {
    const knownIds = await this.listSkillIds();
    if (!knownIds.includes(id)) throw new Error(`Skill not found: ${id}`);
  }

  private async listSkillFiles(id: string): Promise<string[]> {
    const skillDir = path.join(this.skillsRoot, id);
    const entries = await readdir(skillDir, { withFileTypes: true });
    const groups = await Promise.all(entries
      .filter((entry) => entry.isDirectory() && SUPPORT_DIRECTORIES.has(entry.name))
      .map(async (directory) => {
        const files = await readdir(path.join(skillDir, directory.name), { withFileTypes: true });
        return files
          .filter((file) => file.isFile())
          .map((file) => `${directory.name}/${file.name}`)
          .filter((file) => GetSkillFileInputSchema.shape.path.safeParse(file).success);
      }));
    return groups.flat().sort();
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

  private async readSkill(id: string): Promise<Omit<ISkillDetail, "files">> {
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
