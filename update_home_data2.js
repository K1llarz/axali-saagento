import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf8');

content = content.replace(/title: "Global FinTech Platform",\s*category: "Web Application",\s*description: "A comprehensive dashboard for international money transfers and currency exchange, built with security and high throughput in mind. Processes over \$2M daily.",\s*image: "[^"]+"/g, 'title: t("portfolioData.p1.title"), category: t("portfolioData.p1.category"), description: t("portfolioData.p1.desc"), image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"');
content = content.replace(/title: "EcoRetail E-Commerce",\s*category: "E-Commerce",\s*description: "A headless Shopify integration for a sustainable fashion brand. Features lightning-fast page loads, complex variant management, and 3D product previews.",\s*image: "[^"]+"/g, 'title: t("portfolioData.p2.title"), category: t("portfolioData.p2.category"), description: t("portfolioData.p2.desc"), image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800"');

fs.writeFileSync('src/pages/Home.tsx', content);
