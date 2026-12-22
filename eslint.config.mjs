import unjs from "eslint-config-unjs";

// https://github.com/unjs/eslint-config
export default unjs({
  ignores: [
    "docs/**",
    "docs/.nuxt/**",
    "docs",
    "**/test/fixtures/**",
    "**/dist/**",
    "**/coverage/**",
    "packages/*/dist/**",
    "packages/*/dist-browser/**",
    "packages/*/dist-worker/**",
  ],
  rules: {
    "unicorn/no-null": 0,
    "unicorn/prefer-top-level-await": 0,
    "unicorn/template-indent": 0,
    "unicorn/no-process-exit": 0,
    "unicorn/no-array-callback-reference": 0,
    "unicorn/no-useless-error-capture-stack-trace": 0,
    "unicorn/prefer-response-static-json": 0,
  },
});
