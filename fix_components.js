import fs from 'fs';

// Services.tsx
let servicesContent = fs.readFileSync('src/pages/Services.tsx', 'utf8');
servicesContent = servicesContent.replace(/desc: t\("services\.smoDesc"\)/, 'desc: t("services.smoDesc"), longDesc: t("servicesLongDesc.smo"), features: t("servicesFeatures.smo", { returnObjects: true }) as string[]');
servicesContent = servicesContent.replace(/desc: t\("services\.marketingDesc"\)/, 'desc: t("services.marketingDesc"), longDesc: t("servicesLongDesc.marketing"), features: t("servicesFeatures.marketing", { returnObjects: true }) as string[]');
servicesContent = servicesContent.replace(/desc: t\("services\.brandingDesc"\)/, 'desc: t("services.brandingDesc"), longDesc: t("servicesLongDesc.branding"), features: t("servicesFeatures.branding", { returnObjects: true }) as string[]');
servicesContent = servicesContent.replace(/desc: t\("services\.webDesc"\)/, 'desc: t("services.webDesc"), longDesc: t("servicesLongDesc.web"), features: t("servicesFeatures.web", { returnObjects: true }) as string[]');
servicesContent = servicesContent.replace(/desc: t\("services\.designDesc"\)/, 'desc: t("services.designDesc"), longDesc: t("servicesLongDesc.design"), features: t("servicesFeatures.design", { returnObjects: true }) as string[]');
// Remove old features array and longDesc fields that were hardcoded
// Actually it's easier to just do a regex replace for the whole `services` array in Services.tsx
// I will just use sed or manually construct it here

fs.writeFileSync('src/pages/Services.tsx', servicesContent);

