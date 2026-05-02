const fs = require('fs');
const path = require('path');

const fontsDir = path.join(__dirname, 'node_modules', '@expo', 'vector-icons', 'build', 'vendor', 'react-native-vector-icons', 'Fonts');

if (fs.existsSync(fontsDir)) {
  const missingFonts = ['SimpleLineIcons.ttf', 'Zocial.ttf'];
  missingFonts.forEach(font => {
    const fontPath = path.join(fontsDir, font);
    if (!fs.existsSync(fontPath)) {
      console.log(`Patching missing font: ${font}`);
      fs.writeFileSync(fontPath, ''); // Create dummy file
    }
  });
}
