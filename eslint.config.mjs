import js from "@eslint/js";
import globals from "globals";

export default [
    // Not part of the game: an old saved page, and Terraform downloads
    { ignores: ["site/images/**", "terraform/**"] },

    // ESLint's standard set of rules
    js.configs.recommended,

    // The game runs in a browser
    {
        files: ["site/**/*.js"],
        languageOptions: { sourceType: "script", globals: globals.browser }
    },

    // The tests run in Node
    {
        files: ["tests/**/*.mjs"],
        languageOptions: { globals: globals.node }
    }
];