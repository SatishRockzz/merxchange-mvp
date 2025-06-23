// functions/eslint.config.js

module.exports = [
  {
    ignores: ["lib/**"], // Ignore the compiled output directory
  },
  {
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
      parserOptions: {
        project: ["tsconfig.json"],
      },
    },
    plugins: {
      "@typescript-eslint": require("@typescript-eslint/eslint-plugin"),
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "no-throw-literal": "off",
      "no-useless-escape": "off",
    },
  },
];