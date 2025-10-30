import http from "http";
import https from "https";

const HOST = "http://localhost:3000";
const paths = ["/", "/work", "/about", "/contact", "/uses", "/colophon"];

function get(url: string) {
  return new Promise<number>((resolve) => {
    const mod = url.startsWith("https") ? https : http;
    const req = mod.request(url, { method: "GET" }, (res) => {
      res.resume();
      resolve(res.statusCode || 0);
    });
    req.on("error", () => resolve(0));
    req.end();
  });
}

(async () => {
  let ok = true;
  for (const p of paths) {
    const code = await get(`${HOST}${p}`);
    console.log(code, p);
    if (code >= 400 || code === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
})();
