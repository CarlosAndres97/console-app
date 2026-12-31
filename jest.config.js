import { createDefaultEsmPreset } from "ts-jest";

const tsJestTransformCfg = createDefaultEsmPreset().transform;

/** @type {import("jest").Config} **/
export default {
  testEnvironment: "node",
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
     "^@src/(.*?)(\\.js)?$": "<rootDir>/src/$1",
  },
  transform: {
    ...tsJestTransformCfg,
  },
  collectCoverage: true,
  coverageDirectory:"coverage",
  coverageProvider:"v8",
  preset:"ts-jest",
  moduleFileExtensions: ["ts", "tsx", "js", "json"],
};