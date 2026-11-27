import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

if (!fs.existsSync('screenshots')) {
  fs.mkdirSync('screenshots');
}

const targets = [
  { url: 'http://localhost:3000/', out: 'screenshots/trang_chu.png' },
  { url: 'http://localhost:3000/posts', out: 'screenshots/danh_sach_tin.png' },
  { url: 'http://localhost:3000/posts/2', out: 'screenshots/chi_tiet_tin.png' },
  { url: 'http://localhost:3000/login', out: 'screenshots/dang_nhap.png' },
];

for (const t of targets) {
  console.log(`Đang chụp: ${t.url} -> ${t.out}`);
  spawnSync(chrome, [
    '--headless=new',
    `--screenshot=${t.out}`,
    '--window-size=1280,800',
    t.url,
  ]);
}

console.log('Hoàn thành chụp màn hình:');
for (const file of fs.readdirSync('screenshots')) {
  const stat = fs.statSync(`screenshots/${file}`);
  console.log(`- ${file} (${stat.size} bytes)`);
}
