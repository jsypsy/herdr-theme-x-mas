// herdr 크리스마스 테마 제거 스크립트 (Windows / macOS)
// 사용:  node uninstall.mjs        레이아웃, 테마, mod 제거 (기본 main 레이아웃으로 돌아감)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const herdr = process.env.HERDR_APP_HOME || path.join(os.homedir(), ".config", "herdr-app");
spawnSync("herdr-app", ["do", "layout.switch", "--name", "main"], { stdio: "ignore" });

const items = [
  "layouts/christmas.json",
  "themes/christmas.json",
  "mods/xmas-lights", "mods/xmas-flake", "mods/xmas-spaces", "mods/xmas-agents",
  "mods/xmas-chrome", "mods/xmas-files", "mods/xmas-changes", "mods/sys-meter",
];
for (const rel of items) {
  const target = path.join(herdr, rel);
  if (!fs.existsSync(target)) continue;
  fs.rmSync(target, { recursive: true, force: true });
  console.log(`  제거: ${rel}`);
}
console.log("제거를 마쳤습니다.");
