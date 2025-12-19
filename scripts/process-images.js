import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

// ==========================
// CONFIG
// ==========================
const BASE_DIR = '/data/catalog_bc';

const COLOR_MAP = {
  AZUL: "#0057FF",
  PRETO: "#000000",
  BRANCO: "#FFFFFF",
  VERDE: "#008000",
  VERMELHO: "#C10040",
  VINHO: "#7B1126",
  AMARELO: "#FFC700",
  LARANJA: "#FF7A00",
  ROSA: "#FF5CA8",
  ROSE: "#C27BA0",
  ROXO: "#6A0DAD",
  PRATA: "#C0C0C0",
  DOURADO: "#D4AF37",
  CHUMBO: "#555555",
  CINZA: "#9E9E9E",
  MARROM: "#7A4A2E",
  BEGE: "#E8D5B7"
};

const MATERIAL_MAP = {
  MADEIRA: "wood",
  BAMBU: "bamboo",
  INOX: "stainless-steel",
  AÇO: "steel",
  METAL: "metal"
};

// ==========================
// START
// ==========================
const SKU = process.argv[2];
if (!SKU) {
  console.error('❌ SKU not provided');
  process.exit(1);
}

const productDir = path.join(BASE_DIR, SKU);
const zipPath = path.join(BASE_DIR, `${SKU}.zip`);

(async () => {
  try {
    // --------------------------
    // 1. Prepare folder
    // --------------------------
    await fsp.mkdir(productDir, { recursive: true });

    // --------------------------
    // 2. Unzip images (flatten)
    // --------------------------
    if (fs.existsSync(zipPath)) {
      const { execSync } = await import('child_process');
      execSync(
        `unzip -o -j "${zipPath}" -d "${productDir}"`,
        { stdio: 'inherit' }
      );
      await fsp.unlink(zipPath);
    }

    // --------------------------
    // 3. Read images
    // --------------------------
    const files = (await fsp.readdir(productDir))
      .filter(f => /\.(jpg|jpeg|png)$/i.test(f));

    if (files.length === 0) {
      console.warn('⚠️ No images found');
      return;
    }

    let order = 1;
    const detectedColors = new Set();
    const detectedMaterials = new Set();
    const images = [];

    // --------------------------
    // 4. Process images
    // --------------------------
    for (const file of files) {
      const sourcePath = path.join(productDir, file);
      const upper = file.toUpperCase();

      let hex = null;

      // Detect color by filename
      for (const ptColor in COLOR_MAP) {
        if (
          upper.includes(`-${ptColor}-`) ||
          upper.endsWith(`-${ptColor}.JPG`) ||
          upper.endsWith(`-${ptColor}.PNG`)
        ) {
          hex = COLOR_MAP[ptColor];
          detectedColors.add(hex);
          break;
        }
      }

      // Detect material by filename
      for (const key in MATERIAL_MAP) {
        if (upper.includes(key)) {
          detectedMaterials.add(MATERIAL_MAP[key]);
        }
      }

      // Final WebP filename
      const finalName = hex
        ? `${SKU}-${hex}.webp`
        : `${SKU}-${String(order++).padStart(2, '0')}.webp`;

      const webpPath = path.join(productDir, finalName);

      // Convert to WebP
      await sharp(sourcePath)
        .webp({ quality: 80 })
        .toFile(webpPath);

      // Remove original image
      await fsp.unlink(sourcePath);

      images.push({
        file: finalName,
        color_hex: hex
      });
    }

    // --------------------------
    // 5. Save MEDIA manifest
    // --------------------------
    const mediaManifest = {
      sku: SKU,
      media: {
        images
      },
      attributes: {
        available_colors: [...detectedColors],
        materials: [...detectedMaterials]
      }
    };

    await fsp.writeFile(
      path.join(productDir, 'manifest.media.json'),
      JSON.stringify(mediaManifest, null, 2)
    );

    // --------------------------
    // 6. Output for n8n
    // --------------------------
    const output = {
      sku: SKU,
      media_manifest_path: path.join(productDir, 'manifest.media.json'),
      images_converted: images.length
    };

console.log(JSON.stringify(output));


  } catch (err) {
    console.error('❌ Error processing media:', err);
    process.exit(1);
  }
})();
