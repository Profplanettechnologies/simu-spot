import axe from 'axe-core';

// every rule axe breaks, as "rule: what it means", so a failing
// test prints a short list; [] means no problems found
export async function axeProblems(container: Element) {
  const results = await axe.run(container, {
    // jsdom draws nothing, so colours are checked in the browser
    rules: { 'color-contrast': { enabled: false } },
  });
  return results.violations.map((v) => `${v.id}: ${v.help}`);
}
