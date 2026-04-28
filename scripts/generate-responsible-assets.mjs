import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import https from "node:https";
import { Resvg } from "@resvg/resvg-js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

function downloadToFile(url, destPath) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          downloadToFile(res.headers.location, destPath).then(resolve, reject);
          res.resume();
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`Failed to download ${url} (status ${res.statusCode})`));
          res.resume();
          return;
        }
        const chunks = [];
        res.on("data", (d) => chunks.push(d));
        res.on("end", async () => {
          try {
            await fs.mkdir(path.dirname(destPath), { recursive: true });
            await fs.writeFile(destPath, Buffer.concat(chunks));
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      })
      .on("error", reject);
  });
}

async function renderSvgToPng({ svgPath, pngPath, width = 600 }) {
  const svg = await fs.readFile(svgPath, "utf8");
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: { loadSystemFonts: false },
  });
  const pngData = resvg.render().asPng();
  await fs.writeFile(pngPath, pngData);
}

async function main() {
  const targets = [
    {
      out: path.join(publicDir, "18plus.png"),
      ensure: async (out) => {
        if (await exists(out)) return;
        await downloadToFile("https://www.gamblingaid.org/hotlink-ok/18plus-white.png", out);
      },
    },
    {
      out: path.join(publicDir, "gamcare.png"),
      ensure: async (out) => {
        if (await exists(out)) return;
        await downloadToFile(
          "https://d1ygf46rsya1tb.cloudfront.net/prod/uploads/2025/01/GamCare-helpline-logo.png",
          out,
        );
      },
    },
    {
      out: path.join(publicDir, "gambleaware.png"),
      ensure: async (out) => {
        if (await exists(out)) return;
        const svgPath = path.join(publicDir, "gambleaware.svg");
        if (await exists(svgPath)) {
          await renderSvgToPng({ svgPath, pngPath: out, width: 720 });
          return;
        }
        await downloadToFile(
          "https://images.seeklogo.com/logo-png/64/1/gamble-aware-logo-png_seeklogo-643394.png",
          out,
        );
      },
    },
    {
      out: path.join(publicDir, "gamestop.png"),
      ensure: async (out) => {
        if (await exists(out)) return;
        const svgPath = path.join(publicDir, "gamstop.svg");
        if (await exists(svgPath)) {
          await renderSvgToPng({ svgPath, pngPath: out, width: 720 });
          return;
        }
        // Best-effort fallback if the repo doesn't contain a GAMSTOP SVG.
        await downloadToFile("https://www.gamstop.co.uk/favicon-32x32.png", out);
      },
    },
  ];

  await fs.mkdir(publicDir, { recursive: true });
  for (const t of targets) {
    await t.ensure(t.out);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

