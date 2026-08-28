/** Builds a name that's unique per test run, within the CMS's 32-character Page Name limit. */
export function uniqueName(prefix: string, maxLength = 32): string {
  const stamp = Date.now().toString(36);
  const name = `${prefix} ${stamp}`;
  return name.length > maxLength ? name.slice(0, maxLength) : name;
}
