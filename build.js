const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const sectionsDirectory = path.join(root, 'sections');
const templatePath = path.join(root, 'template.html');
const sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'contact'];

function removeFixedActiveNavigation(html) {
  return html.replace(/<a\b[^>]*>/gi, anchor => {
    if (!/\bnav-link\b/.test(anchor)) {
      return anchor;
    }
    return anchor.replace(/class=(["'])(.*?)\1/i, (match, quote, classes) => {
      const cleanClasses = classes.split(/\s+/).filter(name => name !== 'active').join(' ');
      return `class=${quote}${cleanClasses}${quote}`;
    });
  });
}

function buildPortfolio() {
  if (!fs.existsSync(templatePath)) {
    throw new Error('Modèle absent : template.html est nécessaire pour assembler le portfolio.');
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  if (!template.includes('<!-- PORTFOLIO_SECTIONS -->')) {
    throw new Error('Le marqueur PORTFOLIO_SECTIONS est absent de template.html.');
  }

  const content = sectionIds.map(id => {
    const file = path.join(sectionsDirectory, `${id}.html`);
    if (!fs.existsSync(file)) {
      throw new Error(`Section manquante : sections/${id}.html`);
    }
    return `<!-- section:${id} -->\n${fs.readFileSync(file, 'utf8').trim()}\n<!-- /section:${id} -->`;
  }).join('\n\n');

  let html = template.replace('<!-- PORTFOLIO_SECTIONS -->', content);
  html = removeFixedActiveNavigation(html);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Portfolio | Adja Coura Ndour</title>');
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    "<meta name=\"description\" content=\"Portfolio d'Adja Coura Ndour, développeuse Full Stack à Dakar.\" />"
  );
  fs.writeFileSync(path.join(root, 'index.html'), html);
  console.log(`Portfolio assemblé dans index.html (${sectionIds.length} sections sur une seule page).`);
}

try {
  buildPortfolio();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
