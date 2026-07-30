import fs from 'fs';

let home = fs.readFileSync('src/pages/Home.tsx', 'utf8');
let portfolio = fs.readFileSync('src/pages/Portfolio.tsx', 'utf8');

// Replace portfolio objects
const regexPortfolio = /title: "([^"]+)",\s*category: "([^"]+)",\s*image: "[^"]+",\s*desc: "([^"]+)"/g;

home = home.replace(/title: "Global FinTech Platform",\s*category: "Web App",\s*image: "[^"]+",\s*desc: "A robust financial dashboard processing millions in daily transactions with real-time analytics."/, 'title: t("portfolioData.fintech.title"), category: t("portfolioData.fintech.category"), image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800", desc: t("portfolioData.fintech.desc")');
home = home.replace(/title: "EcoRetail E-Commerce",\s*category: "E-Commerce",\s*image: "[^"]+",\s*desc: "A sustainable headless e-commerce platform that increased conversion rates by 45%."/, 'title: t("portfolioData.ecommerce.title"), category: t("portfolioData.ecommerce.category"), image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800", desc: t("portfolioData.ecommerce.desc")');

portfolio = portfolio.replace(/title: "Global FinTech Platform",\s*category: "Web App",\s*image: "[^"]+",\s*description: "A robust financial dashboard processing millions in daily transactions with real-time analytics."/, 'title: t("portfolioData.fintech.title"), category: t("portfolioData.fintech.category"), image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800", description: t("portfolioData.fintech.desc")');
portfolio = portfolio.replace(/title: "EcoRetail E-Commerce",\s*category: "E-Commerce",\s*image: "[^"]+",\s*description: "A sustainable headless e-commerce platform that increased conversion rates by 45%."/, 'title: t("portfolioData.ecommerce.title"), category: t("portfolioData.ecommerce.category"), image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800", description: t("portfolioData.ecommerce.desc")');
portfolio = portfolio.replace(/title: "HealthTech Portal",\s*category: "UI\/UX Design",\s*image: "[^"]+",\s*description: "An intuitive patient management system designed for healthcare professionals."/, 'title: t("portfolioData.health.title"), category: t("portfolioData.health.category"), image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800", description: t("portfolioData.health.desc")');
portfolio = portfolio.replace(/title: "Crypto Exchange",\s*category: "Mobile App",\s*image: "[^"]+",\s*description: "A secure and lightning-fast cryptocurrency trading platform with biometric auth."/, 'title: t("portfolioData.crypto.title"), category: t("portfolioData.crypto.category"), image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=800", description: t("portfolioData.crypto.desc")');
portfolio = portfolio.replace(/title: "AI Content Generator",\s*category: "SaaS",\s*image: "[^"]+",\s*description: "An artificial intelligence writing assistant with seamless enterprise integrations."/, 'title: t("portfolioData.ai.title"), category: t("portfolioData.ai.category"), image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800", description: t("portfolioData.ai.desc")');
portfolio = portfolio.replace(/title: "Smart Home Hub",\s*category: "IoT Interface",\s*image: "[^"]+",\s*description: "A unified control center for connected home devices with predictive automation."/, 'title: t("portfolioData.smart.title"), category: t("portfolioData.smart.category"), image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800", description: t("portfolioData.smart.desc")');

// Home testimonials
home = home.replace(/quote: "The team at Lumina transformed our outdated platform into a modern, lightning-fast application. Their attention to detail and engineering rigor is unmatched.",\s*name: "David Chen",\s*role: "CTO, Finova"/, 'quote: t("testimonialsData.t1.quote"), name: t("testimonialsData.t1.name"), role: t("testimonialsData.t1.role")');
home = home.replace(/quote: "Not only did they deliver a beautiful design, but the strategic thinking behind the user experience helped us double our user engagement metrics within three months.",\s*name: "Sarah Jenkins",\s*role: "Product Director, HealthSync"/, 'quote: t("testimonialsData.t2.quote"), name: t("testimonialsData.t2.name"), role: t("testimonialsData.t2.role")');
home = home.replace(/quote: "A rare combination of incredible design talent and deep technical expertise. They are true partners who care about our business success as much as we do.",\s*name: "Marcus Thorne",\s*role: "CEO, Nexus Innovations"/, 'quote: t("testimonialsData.t3.quote"), name: t("testimonialsData.t3.name"), role: t("testimonialsData.t3.role")');


fs.writeFileSync('src/pages/Home.tsx', home);
fs.writeFileSync('src/pages/Portfolio.tsx', portfolio);

// About team
let about = fs.readFileSync('src/pages/About.tsx', 'utf8');
about = about.replace(/name: "Alexander Reed",\s*role: "Chief Executive Officer",\s*bio: "Former VP of Engineering at a Fortune 500 company. Alexander drives the strategic vision and growth of the agency.",\s*image/g, 'name: t("teamData.m1.name"), role: t("teamData.m1.role"), bio: t("teamData.m1.bio"), image');
about = about.replace(/name: "Sarah Chen",\s*role: "Chief Technology Officer",\s*bio: "Systems architect with a passion for scalable cloud infrastructure. Sarah ensures our technical solutions are robust and future-proof.",\s*image/g, 'name: t("teamData.m2.name"), role: t("teamData.m2.role"), bio: t("teamData.m2.bio"), image');
about = about.replace(/name: "Marcus Johnson",\s*role: "Lead Product Designer",\s*bio: "Award-winning UX\/UI designer focused on creating intuitive, accessible, and beautiful user experiences.",\s*image/g, 'name: t("teamData.m3.name"), role: t("teamData.m3.role"), bio: t("teamData.m3.bio"), image');
about = about.replace(/name: "Elena Rodriguez",\s*role: "Head of Marketing",\s*bio: "Growth expert specializing in data-driven acquisition strategies and brand positioning across digital channels.",\s*image/g, 'name: t("teamData.m4.name"), role: t("teamData.m4.role"), bio: t("teamData.m4.bio"), image');

fs.writeFileSync('src/pages/About.tsx', about);

