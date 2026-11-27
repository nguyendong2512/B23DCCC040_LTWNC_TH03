import { spawn } from 'node:child_process';
import http from 'node:http';

function checkReady() {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:3000/', (res) => {
      resolve(res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.end();
  });
}

async function main() {
  console.log('Khởi động Next.js production server...');
  const child = spawn('npm.cmd', ['start'], { stdio: 'inherit', shell: true });

  let ready = false;
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    ready = await checkReady();
    if (ready) break;
  }

  if (!ready) {
    console.error('Server không sẵn sàng sau 30 giây');
    child.kill('SIGINT');
    process.exit(1);
  }

  console.log('Server đã sẵn sàng. Bắt đầu chạy test E2E...');
  const verify = spawn('node', ['scripts/verify-e2e.mjs'], { stdio: 'inherit' });

  verify.on('close', (code) => {
    console.log('Dọn dẹp tiến trình server...');
    // Kill child on Windows
    try {
      spawn('taskkill', ['/pid', String(child.pid), '/f', '/t']);
    } catch {
      child.kill('SIGKILL');
    }
    process.exit(code ?? 0);
  });
}

main().catch(console.error);
