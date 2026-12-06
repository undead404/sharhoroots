import { validateNewTask } from "./new-task-validation";

const [filePath, ...extraArgs] = process.argv.slice(2);
if (!filePath || extraArgs.length > 0) {
  console.error("Usage: npm run task:check-new -- tasks/research-<name>.md");
  process.exit(1);
}

try {
  const errors = await validateNewTask(process.cwd(), filePath);
  if (errors.length) {
    for (const error of errors) console.error(`${filePath}: ${error}`);
    process.exitCode = 1;
  } else {
    console.log(`${filePath}: new research task is valid`);
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`${filePath}: ${message}`);
  process.exitCode = 1;
}
