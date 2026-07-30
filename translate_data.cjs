const fs = require('fs');

const en = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf8'));
const ka = JSON.parse(fs.readFileSync('src/locales/ka.json', 'utf8'));

// Services longDesc and features
en.servicesLongDesc = {
  smo: "Our Social Media Optimization strategies go beyond posting. We build vibrant communities around your brand, creating engaging content that sparks conversations and builds lasting relationships with your audience.",
  marketing: "We leverage data-driven insights to create comprehensive digital marketing campaigns that deliver measurable ROI. From SEO to paid acquisition, we ensure your message reaches the right people at the right time.",
  branding: "Your brand is more than a logo; it's the feeling people get when they interact with your business. We craft cohesive, memorable brand identities that stand out in crowded markets and resonate with your target demographic.",
  web: "We build digital platforms that are as robust as they are beautiful. Our engineering team specializes in scalable, modern web architectures that deliver blazing-fast performance and seamless user experiences across all devices.",
  design: "Our design process starts with empathy. We conduct deep user research to inform our intuitive UI/UX designs, ensuring every interaction on your platform is frictionless, accessible, and visually stunning."
};
en.servicesFeatures = {
  smo: ["Content Strategy", "Community Management", "Social Advertising", "Analytics & Reporting"],
  marketing: ["Search Engine Optimization (SEO)", "Pay-Per-Click (PPC)", "Email Marketing", "Conversion Rate Optimization"],
  branding: ["Brand Identity Design", "Logo Design", "Brand Guidelines", "Tone of Voice Development"],
  web: ["Custom React/Next.js Apps", "E-Commerce Platforms", "CMS Integration", "Performance Optimization"],
  design: ["UI/UX Prototyping", "Wireframing", "Design Systems", "User Research"]
};

ka.servicesLongDesc = {
  smo: "ჩვენი სოციალური მედიის ოპტიმიზაციის სტრატეგიები სცდება მხოლოდ პოსტების განთავსებას. ჩვენ ვქმნით აქტიურ საზოგადოებებს თქვენი ბრენდის გარშემო და მიმზიდველ კონტენტს, რომელიც იწვევს ინტერესს.",
  marketing: "ჩვენ ვიყენებთ მონაცემებზე დაფუძნებულ მიდგომებს ყოვლისმომცველი ციფრული მარკეტინგული კამპანიების შესაქმნელად, რომლებსაც მოაქვთ გაზომვადი ROI. SEO-დან ფასიან რეკლამებამდე.",
  branding: "თქვენი ბრენდი მეტია ვიდრე ლოგო; ეს არის განცდა, რომელიც ადამიანებს უჩნდებათ თქვენს ბიზნესთან ურთიერთობისას. ჩვენ ვქმნით დასამახსოვრებელ ბრენდის იდენტობას.",
  web: "ჩვენ ვქმნით ციფრულ პლატფორმებს, რომლებიც ისეთივე ძლიერია, როგორც ლამაზი. ჩვენი ინჟინრების გუნდი სპეციალიზირებულია სკალირებად, თანამედროვე ვებ-არქიტექტურაზე.",
  design: "ჩვენი დიზაინის პროცესი იწყება ემპათიით. ჩვენ ვატარებთ მომხმარებელთა სიღრმისეულ კვლევას ინტუიციური UI/UX დიზაინის შესაქმნელად."
};
ka.servicesFeatures = {
  smo: ["კონტენტის სტრატეგია", "საზოგადოების მართვა", "სოციალური რეკლამა", "ანალიტიკა და რეპორტინგი"],
  marketing: ["SEO ოპტიმიზაცია", "Pay-Per-Click (PPC)", "ელ. ფოსტის მარკეტინგი", "კონვერსიის ოპტიმიზაცია"],
  branding: ["ბრენდის იდენტობის დიზაინი", "ლოგოს დიზაინი", "ბრენდის გაიდლაინები", "კომუნიკაციის სტილის შემუშავება"],
  web: ["React/Next.js აპლიკაციები", "ელექტრონული კომერცია", "CMS ინტეგრაცია", "წარმადობის ოპტიმიზაცია"],
  design: ["UI/UX პროტოტიპირება", "Wireframing", "დიზაინ სისტემები", "მომხმარებელთა კვლევა"]
};

// Portfolio
en.portfolioData = {
  fintech: { title: "Global FinTech Platform", category: "Web App", desc: "A robust financial dashboard processing millions in daily transactions with real-time analytics." },
  ecommerce: { title: "EcoRetail E-Commerce", category: "E-Commerce", desc: "A sustainable headless e-commerce platform that increased conversion rates by 45%." },
  health: { title: "HealthTech Portal", category: "UI/UX Design", desc: "An intuitive patient management system designed for healthcare professionals." },
  crypto: { title: "Crypto Exchange", category: "Mobile App", desc: "A secure and lightning-fast cryptocurrency trading platform with biometric auth." },
  ai: { title: "AI Content Generator", category: "SaaS", desc: "An artificial intelligence writing assistant with seamless enterprise integrations." },
  smart: { title: "Smart Home Hub", category: "IoT Interface", desc: "A unified control center for connected home devices with predictive automation." }
};
ka.portfolioData = {
  fintech: { title: "გლობალური ფინტექ პლატფორმა", category: "ვებ აპლიკაცია", desc: "მძლავრი ფინანსური პანელი, რომელიც ამუშავებს მილიონობით ტრანზაქციას ყოველდღიურად რეალურ დროში ანალიტიკით." },
  ecommerce: { title: "EcoRetail ელ. კომერცია", category: "ელ. კომერცია", desc: "მდგრადი ელექტრონული კომერციის პლატფორმა, რომელმაც გაზარდა კონვერსია 45%-ით." },
  health: { title: "HealthTech პორტალი", category: "UI/UX დიზაინი", desc: "ინტუიციური პაციენტების მართვის სისტემა, შექმნილი ჯანდაცვის პროფესიონალებისთვის." },
  crypto: { title: "კრიპტო ბირჟა", category: "მობილური აპლიკაცია", desc: "უსაფრთხო და სწრაფი კრიპტოვალუტის სავაჭრო პლატფორმა ბიომეტრიული ავთენტიფიკაციით." },
  ai: { title: "AI კონტენტის გენერატორი", category: "SaaS", desc: "ხელოვნური ინტელექტის მწერალი ასისტენტი უწყვეტი კორპორატიული ინტეგრაციებით." },
  smart: { title: "ჭკვიანი სახლის ჰაბი", category: "IoT ინტერფეისი", desc: "დაკავშირებული სახლის მოწყობილობების ერთიანი მართვის ცენტრი." }
};

// Testimonials
en.testimonialsData = {
  t1: { quote: "The team at Lumina transformed our outdated platform into a modern, lightning-fast application. Their attention to detail and engineering rigor is unmatched.", name: "David Chen", role: "CTO, Finova" },
  t2: { quote: "Not only did they deliver a beautiful design, but the strategic thinking behind the user experience helped us double our user engagement metrics within three months.", name: "Sarah Jenkins", role: "Product Director, HealthSync" },
  t3: { quote: "A rare combination of incredible design talent and deep technical expertise. They are true partners who care about our business success as much as we do.", name: "Marcus Thorne", role: "CEO, Nexus Innovations" }
};
ka.testimonialsData = {
  t1: { quote: "Lumina-ს გუნდმა ჩვენი მოძველებული პლატფორმა თანამედროვე და სწრაფ აპლიკაციად აქცია. მათი ყურადღება დეტალების მიმართ და ინჟინერიის სიზუსტე შეუდარებელია.", name: "დავით ჩენი", role: "CTO, Finova" },
  t2: { quote: "მათ არა მხოლოდ ლამაზი დიზაინი შექმნეს, არამედ სტრატეგიული აზროვნება მომხმარებლის გამოცდილების უკან დაგვეხმარა გაგვეორმაგებინა ჩართულობა სამ თვეში.", name: "სარა ჯენკინსი", role: "პროდუქტის დირექტორი, HealthSync" },
  t3: { quote: "წარმოუდგენელი დიზაინის ნიჭის და ღრმა ტექნიკური ექსპერტიზის იშვიათი კომბინაცია. ისინი ნამდვილი პარტნიორები არიან, რომლებიც ისევე ზრუნავენ ჩვენი ბიზნესის წარმატებაზე, როგორც ჩვენ.", name: "მარკუს ტორნი", role: "CEO, Nexus Innovations" }
};

// Team
en.teamData = {
  m1: { name: "Alexander Reed", role: "Chief Executive Officer", bio: "Former VP of Engineering at a Fortune 500 company. Alexander drives the strategic vision and growth of the agency." },
  m2: { name: "Sarah Chen", role: "Chief Technology Officer", bio: "Systems architect with a passion for scalable cloud infrastructure. Sarah ensures our technical solutions are robust and future-proof." },
  m3: { name: "Marcus Johnson", role: "Lead Product Designer", bio: "Award-winning UX/UI designer focused on creating intuitive, accessible, and beautiful user experiences." },
  m4: { name: "Elena Rodriguez", role: "Head of Marketing", bio: "Growth expert specializing in data-driven acquisition strategies and brand positioning across digital channels." }
};
ka.teamData = {
  m1: { name: "ალექსანდრე რიდი", role: "მთავარი აღმასრულებელი დირექტორი", bio: "ყოფილი ინჟინერიის VP Fortune 500-ის კომპანიაში. ალექსანდრე მართავს სააგენტოს სტრატეგიულ ხედვას და ზრდას." },
  m2: { name: "სარა ჩენი", role: "მთავარი ტექნოლოგიური ოფიცერი", bio: "სისტემების არქიტექტორი დიდი ინტერესით სკალირებად ქლაუდ ინფრასტრუქტურის მიმართ. სარა უზრუნველყოფს ჩვენი ტექნიკური გადაწყვეტილებების საიმედოობას." },
  m3: { name: "მარკუს ჯონსონი", role: "მთავარი პროდუქტის დიზაინერი", bio: "ჯილდოს მფლობელი UX/UI დიზაინერი, ორიენტირებული ინტუიციური, ხელმისაწვდომი და ლამაზი მომხმარებლის გამოცდილების შექმნაზე." },
  m4: { name: "ელენა როდრიგესი", role: "მარკეტინგის ხელმძღვანელი", bio: "ზრდის ექსპერტი, რომელიც სპეციალიზირებულია მონაცემებზე დაფუძნებულ სტრატეგიებსა და ბრენდის პოზიციონირებაზე." }
};


fs.writeFileSync('src/locales/en.json', JSON.stringify(en, null, 2));
fs.writeFileSync('src/locales/ka.json', JSON.stringify(ka, null, 2));
