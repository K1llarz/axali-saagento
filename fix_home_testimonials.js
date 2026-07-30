import fs from 'fs';
let en = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf8'));
let ka = JSON.parse(fs.readFileSync('src/locales/ka.json', 'utf8'));

en.testimonialsData = {
  t1: { quote: "The team at Lumina transformed our outdated platform into a modern, lightning-fast application. Their attention to detail and engineering rigor is unmatched.", name: "David Chen", role: "CTO, FinTrust Global" },
  t2: { quote: "We needed a partner who understood both complex data architecture and beautiful UX. They delivered on both fronts, ahead of schedule.", name: "Sarah Williams", role: "Product Director, HealthSync" },
  t3: { quote: "Their bilingual capabilities and understanding of local markets allowed us to expand seamlessly. A truly strategic partner for our growth.", name: "Giorgi Makharadze", role: "Founder, EcoLogistics" }
};
ka.testimonialsData = {
  t1: { quote: "Lumina-ს გუნდმა ჩვენი მოძველებული პლატფორმა თანამედროვე და სწრაფ აპლიკაციად აქცია. მათი ყურადღება დეტალების მიმართ და ინჟინერიის სიზუსტე შეუდარებელია.", name: "დავით ჩენი", role: "CTO, FinTrust Global" },
  t2: { quote: "ჩვენ გვჭირდებოდა პარტნიორი, რომელსაც ესმოდა როგორც რთული მონაცემთა არქიტექტურა, ასევე ლამაზი UX. მათ ორივე მიმართულებით მოლოდინს გადააჭარბეს.", name: "სარა უილიამსი", role: "პროდუქტის დირექტორი, HealthSync" },
  t3: { quote: "მათმა ორენოვანმა შესაძლებლობებმა და ადგილობრივი ბაზრების გაგებამ საშუალება მოგვცა შეუფერხებლად გავფართოებულიყავით. ნამდვილად სტრატეგიული პარტნიორია ჩვენი ზრდისთვის.", name: "გიორგი მახარაძე", role: "დამფუძნებელი, EcoLogistics" }
};

fs.writeFileSync('src/locales/en.json', JSON.stringify(en, null, 2));
fs.writeFileSync('src/locales/ka.json', JSON.stringify(ka, null, 2));

let home = fs.readFileSync('src/pages/Home.tsx', 'utf8');

home = home.replace(/quote: "The team at Lumina transformed our outdated platform into a modern, lightning-fast application. Their attention to detail and engineering rigor is unmatched.",\s*name: "David Chen",\s*role: "CTO, FinTrust Global"/, 'quote: t("testimonialsData.t1.quote"), name: t("testimonialsData.t1.name"), role: t("testimonialsData.t1.role")');
home = home.replace(/quote: "We needed a partner who understood both complex data architecture and beautiful UX. They delivered on both fronts, ahead of schedule.",\s*name: "Sarah Williams",\s*role: "Product Director, HealthSync"/, 'quote: t("testimonialsData.t2.quote"), name: t("testimonialsData.t2.name"), role: t("testimonialsData.t2.role")');
home = home.replace(/quote: "Their bilingual capabilities and understanding of local markets allowed us to expand seamlessly. A truly strategic partner for our growth.",\s*name: "Giorgi Makharadze",\s*role: "Founder, EcoLogistics"/, 'quote: t("testimonialsData.t3.quote"), name: t("testimonialsData.t3.name"), role: t("testimonialsData.t3.role")');

fs.writeFileSync('src/pages/Home.tsx', home);
