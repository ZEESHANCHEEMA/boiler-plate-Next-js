"use strict"

module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Allow standard commit types
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "chore",
        "ci",
        "build",
        "revert"
      ]
    ],
    // Keep type lowercase
    "type-case": [2, "always", "lower-case"],

    // Allow any subject case (no restriction)
    "subject-case": [0],

    // Don’t allow empty type or subject
    "type-empty": [2, "never"],
    "subject-empty": [2, "never"],

    // Relaxed formatting rules
    "subject-full-stop": [0],
    "subject-max-length": [0],
    "body-max-line-length": [0],
    "footer-max-line-length": [0],
    "header-max-length": [0],
    "scope-case": [0],

    // Only enforce blank line before body/footer if they exist
    "body-leading-blank": [1, "always"],
    "footer-leading-blank": [1, "always"]
  }
}
