// A noodle cup gets its say, in exactly one breath.
//
// The joke hinges on a swapped clock: the snack that is ready in
// three minutes keeps meeting a degree that is nowhere near ready.
// Everything below simply guards that single line and hands it over.

const noodleVerdict: string =
  "★☆☆☆☆ Would not be boiled again: 2:31 a.m., fourth night straight, eaten over a laptop with 47 tabs and one assignment due at nine—he calls me instant, his degree isn't.";

// The gate accepts one UTF-8 line somewhere between a whisper and
// a paragraph, so measure before speaking and refuse anything else.
function insistOnGateSize(line: string): void {
  const tally = [...line].length;
  if (tally < 1 || tally > 199) {
    throw new Error(`entry length ${tally} sits outside the 1-199 gate`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

insistOnGateSize(noodleVerdict);
console.log(noodleVerdict);

// Inside the sandbox the harness collects /output/entry.txt; on a
// laptop that folder usually does not exist, and that is fine.
async function leaveCopyForHarness(line: string): Promise<void> {
  try {
    const fs = await import("node:fs/promises");
    await fs.mkdir("/output", { recursive: true });
    await fs.writeFile("/output/entry.txt", line + "\n", "utf8");
  } catch {
    // No writable /output here — stdout above already carried the line.
  }
}

await leaveCopyForHarness(noodleVerdict);
