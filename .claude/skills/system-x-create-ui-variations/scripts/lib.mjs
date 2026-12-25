import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function chrome() {
  const c = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const hit = c.find((p) => fs.existsSync(p));
  if (!hit) throw new Error('Chrome/Edge not found: set CHROME_PATH');
  return hit;
}

// One headless screenshot. Separate profile dir so it never touches the user's open Chrome.
export function shoot(bin, htmlFile, png, w, h, wait = 6000) {
  const profile = `${process.env.TEMP || '/tmp'}/uivar-chrome`;
  execFileSync(bin, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${profile}`,
    // Needed in Linux containers (cloud sessions); harmless on a desktop.
    '--no-sandbox', '--disable-dev-shm-usage',
    '--allow-file-access-from-files', `--window-size=${w},${h}`, `--virtual-time-budget=${wait}`,
    `--screenshot=${png}`, pathToFileURL(htmlFile).href], { stdio: 'ignore', timeout: 120000 });
  if (!fs.existsSync(png)) throw new Error('screenshot failed: ' + png);
}
