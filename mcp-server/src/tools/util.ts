export function toPublicMessage(error: unknown): string {
  if (error instanceof Error &&
      (error.message.startsWith("Skill not found:") || error.message.startsWith("Skill file not found:"))) {
    return error.message;
  }
  return "The request could not be completed.";
}
