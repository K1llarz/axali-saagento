import fs from 'fs';

let en = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf8'));
let ka = JSON.parse(fs.readFileSync('src/locales/ka.json', 'utf8'));

en.portfolioData = {
  p1: { title: "Global FinTech Platform", category: "Web Application", desc: "A comprehensive dashboard for international money transfers and currency exchange, built with security and high throughput in mind. Processes over $2M daily." },
  p2: { title: "EcoRetail E-Commerce", category: "E-Commerce", desc: "A headless Shopify integration for a sustainable fashion brand. Features lightning-fast page loads, complex variant management, and 3D product previews." },
  p3: { title: "MediCare Patient Portal", category: "HealthTech", desc: "A secure, HIPAA-compliant patient management system. Includes real-time telehealth video integration, appointment scheduling, and automated prescription refills." },
  p4: { title: "Apex Logistics Tracker", category: "SaaS Platform", desc: "Real-time supply chain visibility tool. Integrates with IoT sensors to track shipping containers globally, providing predictive arrival analytics." },
  p5: { title: "Nexus Corporate Rebrand", category: "Branding & Web", desc: "A complete rebrand and digital presence overhaul for a Fortune 500 consulting firm. Custom CMS integration with dynamic case study generation." },
  p6: { title: "DataViz Analytics", category: "UI/UX Design", desc: "An enterprise analytics dashboard turning complex data lakes into actionable insights. Features customizable charting engines and automated PDF reporting." }
};

ka.portfolioData = {
  p1: { title: "გლობალური ფინტექ პლატფორმა", category: "ვებ აპლიკაცია", desc: "საერთაშორისო ფულადი გზავნილებისა და ვალუტის გადაცვლის ყოვლისმომცველი პანელი. ამუშავებს 2 მილიონ დოლარზე მეტს ყოველდღიურად." },
  p2: { title: "EcoRetail ელექტრონული კომერცია", category: "ელექტრონული კომერცია", desc: "მდგრადი მოდის ბრენდისთვის Shopify ინტეგრაცია. გამოირჩევა გვერდის სწრაფი ჩატვირთვით, ვარიანტების რთული მართვით და 3D პროდუქტის გადახედვით." },
  p3: { title: "MediCare პაციენტების პორტალი", category: "HealthTech", desc: "უსაფრთხო, პაციენტების მართვის სისტემა. მოიცავს ტელემედიცინის ვიდეო ინტეგრაციას, ვიზიტის დაჯავშნას და ავტომატურ რეცეპტებს." },
  p4: { title: "Apex ლოგისტიკის ტრეკერი", category: "SaaS პლატფორმა", desc: "მიწოდების ჯაჭვის ხილვადობის ინსტრუმენტი რეალურ დროში. ინტეგრირდება IoT სენსორებთან გლობალურად გადაზიდვის კონტეინერების თვალყურის სადევნებლად." },
  p5: { title: "Nexus კორპორატიული რებრენდინგი", category: "ბრენდინგი და ვებ", desc: "სრული რებრენდინგი და ციფრული იმიჯის განახლება Fortune 500-ის საკონსულტაციო ფირმისთვის. მორგებული CMS ინტეგრაცია." },
  p6: { title: "DataViz ანალიტიკა", category: "UI/UX დიზაინი", desc: "კორპორატიული ანალიტიკის პანელი. შეიცავს კონფიგურირებადი დიაგრამების ინსტრუმენტებს და ავტომატიზირებულ PDF ანგარიშებს." }
};

fs.writeFileSync('src/locales/en.json', JSON.stringify(en, null, 2));
fs.writeFileSync('src/locales/ka.json', JSON.stringify(ka, null, 2));
