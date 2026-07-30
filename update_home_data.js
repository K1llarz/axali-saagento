import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf8');

// Replace portfolio objects
content = content.replace(/title: "Global FinTech Platform",\s*category: "Web App",\s*image: "[^"]+",\s*desc: "A robust financial dashboard processing millions in daily transactions with real-time analytics."/, 'title: t("portfolioData.p1.title"), category: t("portfolioData.p1.category"), image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800", desc: t("portfolioData.p1.desc")');
content = content.replace(/title: "EcoRetail E-Commerce",\s*category: "E-Commerce",\s*image: "[^"]+",\s*desc: "A sustainable headless e-commerce platform that increased conversion rates by 45%."/, 'title: t("portfolioData.p2.title"), category: t("portfolioData.p2.category"), image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800", desc: t("portfolioData.p2.desc")');

// Replace testimonials
content = content.replace(/quote: "The team at Lumina transformed our outdated platform into a modern, lightning-fast application. Their attention to detail and engineering rigor is unmatched.",\s*name: "David Chen",\s*role: "CTO, Finova"/, 'quote: t("testimonialsData.t1.quote"), name: t("testimonialsData.t1.name"), role: t("testimonialsData.t1.role")');
content = content.replace(/quote: "Not only did they deliver a beautiful design, but the strategic thinking behind the user experience helped us double our user engagement metrics within three months.",\s*name: "Sarah Jenkins",\s*role: "Product Director, HealthSync"/, 'quote: t("testimonialsData.t2.quote"), name: t("testimonialsData.t2.name"), role: t("testimonialsData.t2.role")');
content = content.replace(/quote: "A rare combination of incredible design talent and deep technical expertise. They are true partners who care about our business success as much as we do.",\s*name: "Marcus Thorne",\s*role: "CEO, Nexus Innovations"/, 'quote: t("testimonialsData.t3.quote"), name: t("testimonialsData.t3.name"), role: t("testimonialsData.t3.role")');

fs.writeFileSync('src/pages/Home.tsx', content);
