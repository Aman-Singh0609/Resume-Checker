const SKILL_LIST = [
  "javascript",
  "react",
  "node",
  "express",
  "html",
  "css",
  "mongodb",
  "sql",
  "python",
  "java",
  "c++",
  "git",
  "aws",
  "docker",
  "api",
  "rest"
];

export function extractSkills(text) {
  const lower = text.toLowerCase();
  const found = [];
  SKILL_LIST.forEach((skill) => {
    if (lower.includes(skill)) {
      found.push(skill);
    }
  });
  return [...new Set(found)];
}
