export type InlineTextPart = {
  value: string;
  strong: boolean;
};

export function parseInlineText(text: string): InlineTextPart[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter((part) => part.length > 0)
    .map((part) => {
      const match = /^\*\*([^*]+)\*\*$/.exec(part);
      return match
        ? { value: match[1], strong: true }
        : { value: part, strong: false };
    });
}

export function stripInlineTextFormatting(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1");
}
