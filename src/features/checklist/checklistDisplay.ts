/** What was typed into "준비물 추가": comma- or line-separated, trimmed, the empty ones left out. */
export function splitChecklistInput(text: string): string[] {
  return text
    .split(/[,，\n]/)
    .map((part) => part.trim())
    .filter(Boolean);
}
