const fs = require('fs');
const path = require('path');

const fontsDir = path.join(__dirname, 'src/static/fonts');
const assetsDir = path.join(__dirname, 'src/assets');
const outputDir = path.join(__dirname, 'src/services/bookGenerator/assets');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function convertFont(inputPath, outputName, exportName) {
  if (fs.existsSync(inputPath)) {
    const fontStr = fs.readFileSync(inputPath, 'base64');
    const content = `export const ${exportName} = "${fontStr}";\n`;
    fs.writeFileSync(path.join(outputDir, outputName), content);
    console.log(`Generated ${outputName}`);
  } else {
    console.log(`Missing ${inputPath}`);
  }
}

function convertAsset(inputPath, outputName, exportName) {
  if (fs.existsSync(inputPath)) {
    const assetStr = fs.readFileSync(inputPath, 'base64');
    let mimeType = 'image/png';
    if (inputPath.endsWith('.jpg') || inputPath.endsWith('.jpeg')) mimeType = 'image/jpeg';
    const content = `export const ${exportName} = "data:${mimeType};base64,${assetStr}";\n`;
    fs.writeFileSync(path.join(outputDir, outputName), content);
    console.log(`Generated ${outputName}`);
  } else {
    console.log(`Missing ${inputPath}`);
  }
}

// Convert Fonts
convertFont(path.join(fontsDir, 'BROTHER-Bold.ttf'), 'BrotherBoldFont.ts', 'BrotherBoldBase64');
convertFont(path.join(assetsDir, 'LibreCaslonText-Regular.ttf'), 'CaslonFont.ts', 'CaslonBase64');

// Convert Static Assets
convertAsset(path.join(assetsDir, 'LOGO_KAIDSBOOK.png'), 'LogoKaidsbook.ts', 'LogoKaidsbookBase64');
convertAsset(path.join(assetsDir, 'TEXTO_CONTRA_PORTADA.png'), 'TextoContraPortada.ts', 'TextoContraPortadaBase64');
convertAsset(path.join(assetsDir, 'Última página de todos los libros, con mismo texto.jpg'), 'UltimaPagina.ts', 'UltimaPaginaBase64');

console.log("Done");
