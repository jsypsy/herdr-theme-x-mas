// herdr 크리스마스 테마 설치 스크립트 (Windows / macOS)
// 사용:  node install.mjs                     레이아웃, 테마, mod 만 설치
//        node install.mjs statusline          + Claude Code 상태줄 HUD 설치 (예전 옵션 limits 도 같은 뜻)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const kit = path.dirname(fileURLToPath(import.meta.url));
const words = process.argv.slice(2).join(" ").toLowerCase().split(/\s+/);
const statusLine = words.includes("statusline") || words.includes("limits");
const now = new Date();
const stamp = new Date(now - now.getTimezoneOffset() * 60000).toISOString().replace(/[-:]/g, "").replace("T", "-").slice(0, 15);

// herdr 설정 폴더
const herdr = process.env.HERDR_APP_HOME || path.join(os.homedir(), ".config", "herdr-app");
if (!fs.existsSync(herdr)) {
  console.log(`herdr 설정 폴더가 없습니다: ${herdr}\nherdr 를 한 번 실행한 뒤 다시 시도하세요.`);
  process.exit(1);
}
console.log(`herdr 설정 폴더: ${herdr}`);

// 1. 레이아웃, 테마, mod 복사 (같은 이름이 있으면 백업)
const src = path.join(kit, "herdr-app");
const items = [
  "layouts/christmas.json",
  "themes/christmas.json",
  ...fs.readdirSync(path.join(src, "mods"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `mods/${d.name}`),
];
for (const rel of items) {
  const target = path.join(herdr, rel);
  if (fs.existsSync(target)) {
    const bak = `${target}.bak-${stamp}`;
    fs.renameSync(target, bak);
    console.log(`  기존 것 백업: ${bak}`);
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(path.join(src, rel), target, { recursive: true });
  console.log(`  설치: ${rel}`);
}

// 2. (선택) Claude Code 상태줄 HUD
if (statusLine) {
  const claude = path.join(os.homedir(), ".claude");
  fs.mkdirSync(claude, { recursive: true });
  const script = path.join(claude, "statusline-xmas.js");
  fs.copyFileSync(path.join(kit, "claude-statusline", "statusline-xmas.js"), script);
  console.log("  HUD 는 모델별 한도(Fable 등)를 보여 주려고 로그인 토큰으로 Anthropic 사용량 API 를 3분마다 부릅니다.");
  console.log(`  원치 않으면 ${script} 의 SHOW_MODEL_LIMITS 를 false 로 바꾸세요.`);

  const file = path.join(claude, "settings.json");
  let settings = {};
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, `${file}.bak-${stamp}`);
    console.log(`  기존 설정 백업: settings.json.bak-${stamp}`);
    settings = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  }
  settings.statusLine = { type: "command", command: `node "${script.replaceAll("\\", "/")}"` };
  fs.writeFileSync(file, JSON.stringify(settings, null, 2) + "\n");
  console.log("  Claude Code 상태줄을 연결했습니다.");
}

// 3. 크리스마스 레이아웃으로 전환 (herdr 가 꺼져 있으면 실패한다)
const r = spawnSync("herdr-app", ["do", "layout.switch", "--name", "christmas"], { stdio: "ignore" });
console.log(r.status === 0
  ? "christmas 레이아웃으로 전환했습니다."
  : "herdr 에서 레이아웃 전환(Windows 는 Ctrl+Shift+L)으로 christmas 를 고르세요.");
