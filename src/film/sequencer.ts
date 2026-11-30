export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function runMemoryTimeline(input: {
  holdMs: number;
  assemble: () => Promise<void>;
  onHold: () => void;
}): Promise<void> {
  await input.assemble();
  input.onHold();
  await wait(input.holdMs);
}
