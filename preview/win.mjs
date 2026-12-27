import { chromium } from "playwright-core";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
const exe = process.argv[2];
fs.mkdirSync("shots", { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = (n) => execFileSync("powershell", ["-NoProfile", "-Command", `Add-Type -AssemblyName System.Windows.Forms,System.Drawing; $b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds; $m=New-Object System.Drawing.Bitmap $b.Width,$b.Height; [System.Drawing.Graphics]::FromImage($m).CopyFromScreen(0,0,0,0,$m.Size); $m.Save("$PWD/shots/${n}.png")`]);
const say = (n, v) => console.log("RESULT", n, v);
let proc;
const open = async () => {
  proc = spawn(exe, { env: { ...process.env, WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: "--remote-debugging-port=9222 --remote-allow-origins=*" }, detached: true, stdio: "ignore" });
  for (let i = 0; i < 40; i++) { await wait(1500); try { const b = await chromium.connectOverCDP("http://127.0.0.1:9222"); if (b.contexts()[0]?.pages().length) return b; } catch {} }
  shot("none"); say("exit", proc.exitCode); throw new Error("no page");
};
let b = await open(); await wait(4000);
const pages = () => b.contexts().flatMap((c) => c.pages());
const main = pages().find((p) => !p.url().includes("mini"));
main.on("console", (m) => m.type() === "error" && say("console", m.text().slice(0, 200)));
shot("w1");
for (const n of ["جمع کردن پنل کناری", "باز کردن پنل کناری"]) { await main.locator("aside").getByRole("button", { name: n }).click(); await wait(900); shot(n.startsWith("جمع") ? "w1a" : "w1b"); say(n, await main.locator("aside").evaluate((e) => e.offsetWidth)); }
say("title bar buttons", await main.getByRole("button", { name: "بستن پنجره" }).count());
const size = () => main.evaluate(() => [innerWidth, innerHeight, outerWidth, outerHeight, screen.availWidth, screen.availHeight].join());
say("size", await size());
const q = main.getByRole("combobox", { name: "افزودن سریع تسک" });
for (const t of ["طراحی صفحه‌ی گزارش فردا ۲ ساعت", "تماس با بیمه", "نوشتن مستندات !زیاد"]) { await q.fill(t); await q.press("Enter"); await wait(700); }
await q.fill("بازبینی کد ۱ ساعت"); await q.press("Control+Enter"); await wait(1500); shot("w2");
await main.getByRole("button", { name: "تمام صفحه" }).click(); await wait(1500); say("maximised", await size()); shot("w3");
await main.getByRole("button", { name: "برگشت به اندازه‌ی قبل" }).click(); await wait(1200); say("restored", await size());
await main.getByRole("button", { name: "پنجره‌ی کوچک همیشه رو" }).click(); await wait(5000);
let mini = pages().find((p) => p.url().includes("mini")); say("mini", !!mini); shot("w4");
if (mini) {
  await mini.mouse.move(100, 30); await wait(600); await mini.getByRole("button", { name: "کارهای دیگر" }).click(); await wait(1200); shot("w5"); say("mini size open", await mini.evaluate(() => innerWidth + "x" + innerHeight));
  await mini.getByRole("button", { name: "بستن فهرست" }).click(); await wait(800); say("mini size shut", await mini.evaluate(() => innerWidth + "x" + innerHeight));
}
await main.locator("aside").getByRole("button", { name: "تنظیمات" }).click(); await wait(800);
await main.getByRole("button", { name: "مدیریت برنامه" }).click(); await wait(1200); await main.getByRole("button", { name: "بررسی و مرتب‌سازی" }).click(); await wait(1200);
say("tidy", await main.getByText("پایگاه داده سالم است").count()); shot("w6");
await main.getByRole("button", { name: /^اعلان‌ها/ }).first().click(); await wait(500); await main.getByRole("button", { name: "یک ساعت سکوت" }).click(); await wait(500); say("muted", await main.getByText("پیام‌ها فقط اینجا جمع می‌شوند").count()); await main.keyboard.press("Escape");
await main.getByRole("button", { name: "کوچک کردن پنجره" }).click(); await wait(1200); shot("w7");
await main.evaluate(() => window.__TAURI_INTERNALS__.invoke("show_main_window")); await wait(1000);
await main.getByRole("button", { name: "بستن پنجره", exact: true }).click(); await wait(2500); shot("w8"); say("alive after close", proc.exitCode === null);
execFileSync("taskkill", ["/IM", "mTask.exe", "/F", "/T"]); await wait(2500);
b = await open(); await wait(3500); say("mini comes back", pages().some((p) => p.url().includes("mini"))); shot("w9");
process.exit(0);
