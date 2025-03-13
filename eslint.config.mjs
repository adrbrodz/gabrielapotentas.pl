import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Disable the "no-unused-vars" rule for variables that are defined but not used
      "@typescript-eslint/no-unused-vars": "off",
      
      // Disable the "jsx-key" rule for missing "key" prop in iterators
      "react/jsx-key": "off",

        "@typescript-eslint/no-explicit-any": "off",
      // Disable the "ban-ts-comment" rule for using "@ts-ignore" instead of "@ts-expect-error"
      "@typescript-eslint/ban-ts-comment": "off",

      // Disable the "no-unsafe-function-type" rule for Function types
      "@typescript-eslint/no-unsafe-function-type": "off",

      // Disable the "prefer-const" rule for variables that are never reassigned
      "prefer-const": "off",
    },
  },
];

export default eslintConfig;
