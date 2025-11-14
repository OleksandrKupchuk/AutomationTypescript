const { format } = require("path");

module.exports = {
  default: {
    requireModule: [
      'ts-node/register',
    ],
    require: [
      'src/main/hooks/hooks.ts',
      'src/tests/steps/**/*.ts'
    ],
    paths: ['src/tests/features/**/*.feature'],
    publishQuiet: true,
    dryyRun: false,
    format: [
      "html:test-result/cucumber-report.html",
      "json:test-result/cucumber-report.json",
      "progress-bar"
    ],
    parallel: 2,
    retry: 1
  },
};