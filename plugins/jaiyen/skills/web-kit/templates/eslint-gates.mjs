// Commit gates as lint rules — merge into eslint.config.mjs (web-kit, see README.md).
// They turn the mechanical half of the i18n-guard, design-system and money skills into checks that
// run on every lint, in any editor or AI tool. The skills keep the judgment half.
//
// bun add -d eslint-plugin-i18next eslint-plugin-better-tailwindcss
import i18next from "eslint-plugin-i18next";
import betterTailwind from "eslint-plugin-better-tailwindcss";

// Paths: adapt to the project.
const UI = ["**/*.{jsx,tsx}"];
const MONEY_HELPER = ["**/lib/money.ts"]; // the one file allowed to format money

export const gates = [
  // i18n-guard: no hardcoded user-facing text in JSX (text and attributes).
  {
    files: UI,
    plugins: { i18next },
    rules: {
      "i18next/no-literal-string": [
        "error",
        {
          framework: "react",
          mode: "jsx-only",
          // Not user-facing: CSS classes, test ids, numbers, symbols.
          "jsx-attributes": {
            exclude: [
              "className",
              "data-testid",
              "href",
              "src",
              "id",
              "key",
              "type",
              "name",
              "rel",
              "target",
              "variant",
              "size",
            ],
          },
          words: { exclude: ["^[\\d\\s.,:/%+\\-×·—–()]+$"] },
        },
      ],
    },
  },

  // design-system: only classes the theme defines. With Tailwind v4 put
  // `@theme { --color-*: initial; ... }` in the entry CSS so the raw palette does not exist;
  // with Tailwind v3 set theme.colors (not theme.extend.colors) to the semantic tokens only.
  {
    files: UI,
    plugins: { "better-tailwindcss": betterTailwind },
    settings: {
      "better-tailwindcss": {
        entryPoint: "src/app/globals.css", // Tailwind v4: the CSS entry file
        // tailwindConfig: "tailwind.config.ts", // Tailwind v3 instead
      },
    },
    rules: {
      "better-tailwindcss/no-unknown-classes": "error",
    },
  },

  // money: no ad-hoc rounding or formatting outside the money helper.
  {
    files: ["**/*.{ts,tsx}"],
    ignores: MONEY_HELPER,
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.property.name='toFixed']",
          message: "Money: use the money helper (lib/money.ts) — Half-Up, 2 decimals.",
        },
        {
          selector: "CallExpression[callee.property.name='toLocaleString']",
          message: "Money/number display: use the money helper or the i18n number formatter.",
        },
      ],
    },
  },
];

// eslint.config.mjs:  export default [...base, ...a11y, ...gates];
// Each rule can start as "warn" in an existing repo, then go to "error" once the backlog is fixed.
