
import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
    {
        ignores: [
            "dist",
            "node_modules",
            "build",
            "coverage",
        ],
    },

    {
        files: ["**/*.{js,jsx}"],

        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",

            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },

            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },

        plugins: {
            react,
            "react-hooks": reactHooks,
            "react-refresh": reactRefresh,
        },

        settings: {
            react: {
                version: "detect",
            },
        },

        rules: {
            ...js.configs.recommended.rules,
            ...react.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,

            // React
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",

            // React Hooks
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",

            // React Fast Refresh
            "react-refresh/only-export-components": [
                "warn",
                {
                    allowConstantExport: true,
                },
            ],

            // JavaScript quality
            "no-unused-vars": [
                "warn",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                    ignoreRestSiblings: true,
                },
            ],

            "no-console": "warn",
            "no-debugger": "error",
            "no-duplicate-imports": "error",
            "no-unreachable": "error",
            "eqeqeq": ["error", "always"],
            "prefer-const": "error",
        },
    },
];
