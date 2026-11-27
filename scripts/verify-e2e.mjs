import http from 'node:http';

function get(path, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      `http://localhost:3000${path}`,
      {
        method: 'GET',
        headers,
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body,
          });
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

async function run() {
  console.log('--- Đang kiểm tra các kịch bản nghiệm thu ---');

  // 1. /
  const home = await get('/');
  console.log('Status /:', home.statusCode);
  console.log('/ contains "PTIT Found – Tìm đồ thất lạc":', home.body.includes('PTIT Found – Tìm đồ thất lạc'));
  console.log('/ contains "24 tin đang hiển thị":', home.body.includes('24 tin đang hiển thị'));

  // 2. /posts
  const posts = await get('/posts');
  console.log('/posts contains "Có 24 tin đang hiển thị":', posts.body.includes('Có 24 tin đang hiển thị'));
  console.log('/posts contains "Render lúc:":', posts.body.includes('Render lúc:'));

  // 3. /posts?kind=Thất lạc
  const lost = await get('/posts?kind=' + encodeURIComponent('Thất lạc'));
  console.log('Lọc Thất lạc (Có 12 tin):', lost.body.includes('Có 12 tin đang hiển thị'));

  // 4. /posts?kind=Nhặt được
  const found = await get('/posts?kind=' + encodeURIComponent('Nhặt được'));
  console.log('Lọc Nhặt được (Có 12 tin):', found.body.includes('Có 12 tin đang hiển thị'));

  // 5. /posts?q=thẻ
  const card = await get('/posts?q=' + encodeURIComponent('thẻ'));
  console.log('Tìm "thẻ" (Có 5 tin):', card.body.includes('Có 5 tin đang hiển thị'));

  // 6. /posts?q=điện thoại&kind=Thất lạc
  const phoneLost = await get('/posts?q=' + encodeURIComponent('điện thoại') + '&kind=' + encodeURIComponent('Thất lạc'));
  console.log('Tìm "điện thoại" + Thất lạc (Có 3 tin):', phoneLost.body.includes('Có 3 tin đang hiển thị'));

  // 7. /posts?q=xyz
  const xyz = await get('/posts?q=xyz');
  console.log('Tìm xyz (Không có tin nào phù hợp):', xyz.body.includes('Không có tin nào phù hợp'));

  // 8. sort date-desc vs date-asc
  const desc = await get('/posts?sort=date-desc');
  console.log('date-desc contains 16/11/2026:', desc.body.includes('16/11/2026'));

  const asc = await get('/posts?sort=date-asc');
  console.log('date-asc contains 01/11/2026:', asc.body.includes('01/11/2026'));

  // 9. /posts/2
  const p2 = await get('/posts/2');
  console.log('/posts/2 status:', p2.statusCode);
  console.log('/posts/2 title:', p2.body.includes('Nhặt được ví da màu nâu – Thư viện | PTIT Found'));
  console.log('/posts/2 breadcrumb:', p2.body.includes('BreadcrumbList'));
  console.log('/posts/2 update time:', p2.body.includes('Cập nhật lúc:'));

  // 10. /posts/5, /posts/6, /posts/999 (phải trả về 404)
  const p5 = await get('/posts/5');
  console.log('/posts/5 (pending) status:', p5.statusCode, '(404: ' + (p5.statusCode === 404) + ')');

  const p6 = await get('/posts/6');
  console.log('/posts/6 (hidden) status:', p6.statusCode, '(404: ' + (p6.statusCode === 404) + ')');

  const p999 = await get('/posts/999');
  console.log('/posts/999 status:', p999.statusCode, '(404: ' + (p999.statusCode === 404) + ')');

  // 11. /robots.txt
  const robots = await get('/robots.txt');
  console.log('/robots.txt contains Disallow /admin:', robots.body.includes('Disallow: /admin'));
  console.log('/robots.txt contains Sitemap:', robots.body.includes('http://localhost:3000/sitemap.xml'));

  // 12. Proxy redirect: /my-posts và /admin khi chưa login
  const myPosts = await get('/my-posts');
  console.log('/my-posts without auth redirect:', myPosts.statusCode, 'location:', myPosts.headers.location);

  const admin = await get('/admin');
  console.log('/admin without auth redirect:', admin.statusCode, 'location:', admin.headers.location);

  // 13. /forbidden
  const forbidden = await get('/forbidden');
  console.log('/forbidden status:', forbidden.statusCode);
  console.log('/forbidden text:', forbidden.body.includes('Bạn không có quyền truy cập trang này'));

  console.log('--- Hoàn tất kiểm tra ---');
}

run().catch(console.error);
