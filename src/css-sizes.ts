import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { transform } from "lightningcss";

const require = createRequire(join(process.cwd(), "package.json"));

/**
 * Minified size of a stylesheet from an installed package, so size claims follow the installed version.
 * @param specifier Package path of the stylesheet, like `@fylgja/base/preflight.css`
 * @returns The minified size in kilobytes, rounded to one decimal
 */
export function cssSize(specifier: string) {
	const filename = require.resolve(specifier);
	const { code } = transform({ filename, code: readFileSync(filename), minify: true });
	return Math.round((code.length / 1024) * 10) / 10;
}
