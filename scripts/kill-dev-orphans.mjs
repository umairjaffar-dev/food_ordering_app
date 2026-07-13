import { execSync } from "node:child_process";

/**
 * Kills orphaned Next.js / Turbopack worker processes for this project.
 * Force-killing a dev server (or OOM crashes) often leaves hundreds of
 * `node .next/dev/build/*.js` children running — run this before `npm run dev`
 * if RAM/CPU was spiking from a previous session.
 */
try {
  execSync(
    'wmic process where "CommandLine like \'%food_ordering_app%\'" call terminate',
    { stdio: "inherit" },
  );
  console.log("Cleaned up food_ordering_app Node processes.");
} catch {
  console.log("No orphaned processes found (or already clean).");
}
