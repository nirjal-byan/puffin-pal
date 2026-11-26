// Windows may deliver Ctrl+C as a signal or a keystroke; handle both and stop every task.
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const turbo = fileURLToPath(new URL("../node_modules/turbo/bin/turbo", import.meta.url));

const child = spawn(process.execPath, [turbo, "run", "dev", "dev:worker", "--ui=stream"], {
  cwd: root,
  stdio: ["ignore", "inherit", "inherit"],
});

let stopping = false;
function stop() {
  if (stopping) return;
  stopping = true;
  console.log("\nStopping web, API and worker...");
  spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  process.exit(0);
}

process.on("SIGINT", stop);
process.on("SIGBREAK", stop);
process.on("SIGHUP", stop);
if (process.stdin.isTTY) {
  process.stdin.setRawMode(true);
  process.stdin.on("data", (data) => {
    if (data.includes(3)) stop(); // 3 is the Ctrl+C character.
  });
}

child.on("error", (error) => {
  console.error(error.message);
  process.exit(1);
});
child.on("exit", (code) => {
  if (!stopping) process.exit(code ?? 1);
});
