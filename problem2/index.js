const fs = require('fs/promises');
(async () => {
  try {
    const inputPath = 'input.txt';
    const outputPath = 'output.txt';
    const content = await fs.readFile(inputPath, 'utf8');
    console.log(content);
    await fs.writeFile(outputPath, content, 'utf8');
    console.log(`Wrote ${outputPath}`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exitCode = 1;
  }
})();
