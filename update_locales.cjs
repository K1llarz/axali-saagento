const fs = require('fs');

const en = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf8'));
const ka = JSON.parse(fs.readFileSync('src/locales/ka.json', 'utf8'));

// Add missing keys to en
en.home = {
  award: "Award-Winning Agency",
  trusted: "Trusted by global leaders",
  fintech: "FinTech Solution",
  progress: "Progress",
  marketsReached: "Global Markets Reached with Our Infrastructure",
  devsOnline: "3 Developers Online Now"
};

en.about = {
  story: "Our Story",
  title: "Bridging the gap between engineering and design.",
  desc1: "Founded in 2018, we started with a simple belief: that digital experiences shouldn't have to compromise between beautiful aesthetics and robust technical performance. Too often, agencies deliver one without the other.",
  desc2: "We assembled a team of world-class engineers, designers, and strategists to build a new kind of agency. One that understands the intricacies of modern web architecture as deeply as the nuances of typography and user psychology.",
  approach: "Our Approach",
  approachSubtitle: "How we deliver exceptional results consistently.",
  dataDriven: "Data-Driven",
  dataDrivenDesc: "Every decision is backed by analytics and user research, not just intuition.",
  userCentric: "User-Centric",
  userCentricDesc: "We design for your actual users, solving their real problems elegantly.",
  iterative: "Iterative",
  iterativeDesc: "We build, test, learn, and refine in rapid cycles for continuous improvement.",
  leadership: "Leadership Team",
  leadershipSubtitle: "Meet the people driving our vision forward.",
  ctaTitle: "Ready to transform your digital presence?",
  ctaButton: "Start a Project"
};

en.servicesPage = {
  expertise: "Our Expertise",
  title: "Comprehensive Digital Services",
  subtitle: "Explore our suite of specialized services designed to accelerate your growth and establish your brand's dominance in the digital landscape.",
  capabilities: "Key Capabilities",
  discuss: "Discuss this service",
  notSure: "Not sure which service you need?",
  freeConsultation: "We offer free consultations to understand your business goals and recommend the best path forward.",
  schedule: "Schedule Consultation"
};

en.portfolioPage = {
  ourWork: "Our Work",
  title: "Featured Projects",
  subtitle: "We partner with ambitious brands to build digital products that drive real business results. Explore some of our recent work across various industries."
};

en.contactPage = {
  info: "Contact Information",
  emailUs: "Email Us",
  callUs: "Call Us",
  visitUs: "Visit Us",
  address: "123 Creative Street<br />Tbilisi, 0105, Georgia"
};

en.chat = {
  support: "Customer Support",
  online: "Online",
  welcome: "Hi there! 👋 How can we help you today?",
  placeholder: "Type your message..."
};

// Add missing keys to ka
ka.home = {
  award: "ჯილდოს მფლობელი სააგენტო",
  trusted: "ენდობიან გლობალური ლიდერები",
  fintech: "ფინტექ გადაწყვეტილებები",
  progress: "პროგრესი",
  marketsReached: "გლობალური ბაზრები ჩვენი ინფრასტრუქტურით",
  devsOnline: "3 დეველოპერი ონლაინ რეჟიმში"
};

ka.about = {
  story: "ჩვენი ისტორია",
  title: "ვაკავშირებთ ინჟინერიასა და დიზაინს.",
  desc1: "დაარსდა 2018 წელს მარტივი იდეით: ციფრულ გამოცდილებას არ უნდა უწევდეს კომპრომისზე წასვლა ესთეტიკასა და ტექნიკურ შესრულებას შორის. ძალიან ხშირად, სააგენტოები გვთავაზობენ ერთ-ერთს.",
  desc2: "ჩვენ შევკრიბეთ მსოფლიო დონის ინჟინრების, დიზაინერების და სტრატეგების გუნდი, რათა შეგვექმნა ახალი ტიპის სააგენტო. სააგენტო, რომელსაც ესმის თანამედროვე ვებ-არქიტექტურის სირთულეები ისევე კარგად, როგორც ტიპოგრაფიისა და მომხმარებელთა ფსიქოლოგიის ნიუანსები.",
  approach: "ჩვენი მიდგომა",
  approachSubtitle: "როგორ ვიღებთ გამორჩეულ შედეგებს სტაბილურად.",
  dataDriven: "მონაცემებზე დაფუძნებული",
  dataDrivenDesc: "ყოველი გადაწყვეტილება ეფუძნება ანალიტიკას და მომხმარებელთა კვლევას და არა მხოლოდ ინტუიციას.",
  userCentric: "მომხმარებელზე ორიენტირებული",
  userCentricDesc: "ჩვენ ვქმნით დიზაინს თქვენი რეალური მომხმარებლებისთვის და ელეგანტურად ვჭრით მათ პრობლემებს.",
  iterative: "იტერაციული",
  iterativeDesc: "ჩვენ ვქმნით, ვტესტავთ, ვსწავლობთ და ვაუმჯობესებთ სწრაფი ციკლებით მუდმივი განვითარებისთვის.",
  leadership: "ხელმძღვანელობა",
  leadershipSubtitle: "გაიცანით ადამიანები, რომლებიც მართავენ ჩვენს ხედვას.",
  ctaTitle: "მზად ხართ შეცვალოთ თქვენი ციფრული იმიჯი?",
  ctaButton: "დაიწყე პროექტი"
};

ka.servicesPage = {
  expertise: "ჩვენი გამოცდილება",
  title: "ყოვლისმომცველი ციფრული სერვისები",
  subtitle: "აღმოაჩინეთ ჩვენი სპეციალიზებული სერვისების ნაკრები, რომელიც შექმნილია თქვენი ზრდის დასაჩქარებლად და ციფრულ სამყაროში თქვენი ბრენდის პოზიციების გასამყარებლად.",
  capabilities: "ძირითადი შესაძლებლობები",
  discuss: "განიხილეთ სერვისი",
  notSure: "არ ხართ დარწმუნებული რომელი სერვისი გჭირდებათ?",
  freeConsultation: "ჩვენ გთავაზობთ უფასო კონსულტაციებს თქვენი ბიზნეს მიზნების გასაგებად და საუკეთესო გზის შესარჩევად.",
  schedule: "კონსულტაციის დაჯავშნა"
};

ka.portfolioPage = {
  ourWork: "ჩვენი ნამუშევრები",
  title: "გამორჩეული პროექტები",
  subtitle: "ჩვენ ვთანამშრომლობთ ამბიციურ ბრენდებთან, რათა შევქმნათ ციფრული პროდუქტები, რომლებსაც რეალური შედეგი მოაქვთ. აღმოაჩინეთ ჩვენი უახლესი ნამუშევრები სხვადასხვა ინდუსტრიაში."
};

ka.contactPage = {
  info: "საკონტაქტო ინფორმაცია",
  emailUs: "მოგვწერეთ",
  callUs: "დაგვირეკეთ",
  visitUs: "გვეწვიეთ",
  address: "კრეატივის ქუჩა 123<br />თბილისი, 0105, საქართველო"
};

ka.chat = {
  support: "მომხმარებელთა მხარდაჭერა",
  online: "ონლაინ",
  welcome: "გამარჯობა! 👋 რით შეგვიძლია დაგეხმაროთ დღეს?",
  placeholder: "დაწერეთ თქვენი შეტყობინება..."
};

fs.writeFileSync('src/locales/en.json', JSON.stringify(en, null, 2));
fs.writeFileSync('src/locales/ka.json', JSON.stringify(ka, null, 2));
