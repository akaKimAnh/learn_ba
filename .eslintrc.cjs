module.exports = {
  root: true,
  env: { es2022: true },
  parserOptions: { sourceType: "module" },
  rules: {
    "no-debugger": "error",
    "no-dupe-keys": "error",
    "no-unreachable": "error",
  },
  overrides: [
    {
      files: ["src/**/*.{ts,tsx}", "tests/**/*.ts"],
      parser: "@typescript-eslint/parser",
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    {
      files: ["scripts/**/*.mjs", "tests/*.mjs"],
      env: { node: true },
      rules: { "no-undef": "error" },
    },
  ],
};
