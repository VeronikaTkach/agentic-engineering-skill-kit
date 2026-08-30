export function toPublicMessage(error: unknown): string {
  if (error instanceof Error && error.message.startsWith("Skill not found:")) {
    return error.message;
  }
  return "The request could not be completed.";
}
