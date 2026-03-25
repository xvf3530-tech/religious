const https = require('https');

https.get('https://qr.menusbee.com/almamlakah.eg', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const imgRegex = /https?:\/\/[^"'\s]+\.(?:jpg|jpeg|png|webp)/gi;
    const matches = data.match(imgRegex);
    if (matches) {
      const unique = [...new Set(matches)];
      console.log(unique.slice(0, 30));
    } else {
      console.log("No images found");
    }
  });
}).on('error', (err) => {
  console.error(err);
});
