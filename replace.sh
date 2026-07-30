#!/bin/bash
# Home.tsx
sed -i 's/Award-Winning Agency/{t("home.award")}/g' src/pages/Home.tsx
sed -i 's/Trusted by global leaders/{t("home.trusted")}/g' src/pages/Home.tsx
sed -i 's/FinTech Solution/{t("home.fintech")}/g' src/pages/Home.tsx
sed -i 's/>Progress</>{t("home.progress")}</g' src/pages/Home.tsx
sed -i 's/Global Markets Reached with Our Infrastructure/{t("home.marketsReached")}/g' src/pages/Home.tsx
sed -i 's/3 Developers Online Now/{t("home.devsOnline")}/g' src/pages/Home.tsx

# About.tsx
sed -i 's/Our Story/{t("about.story")}/g' src/pages/About.tsx
sed -i 's/Bridging the gap between engineering and design./{t("about.title")}/g' src/pages/About.tsx
sed -i 's/>Founded in 2018, we started with a simple belief: that digital experiences shouldn'\''t have to compromise between beautiful aesthetics and robust technical performance. Too often, agencies deliver one without the other.</>{t("about.desc1")}</g' src/pages/About.tsx
sed -i 's/>We assembled a team of world-class engineers, designers, and strategists to build a new kind of agency. One that understands the intricacies of modern web architecture as deeply as the nuances of typography and user psychology.</>{t("about.desc2")}</g' src/pages/About.tsx
sed -i 's/>Our Approach</>{t("about.approach")}</g' src/pages/About.tsx
sed -i 's/How we deliver exceptional results consistently./{t("about.approachSubtitle")}/g' src/pages/About.tsx
sed -i 's/>Data-Driven</>{t("about.dataDriven")}</g' src/pages/About.tsx
sed -i 's/Every decision is backed by analytics and user research, not just intuition./{t("about.dataDrivenDesc")}/g' src/pages/About.tsx
sed -i 's/>User-Centric</>{t("about.userCentric")}</g' src/pages/About.tsx
sed -i 's/We design for your actual users, solving their real problems elegantly./{t("about.userCentricDesc")}/g' src/pages/About.tsx
sed -i 's/>Iterative</>{t("about.iterative")}</g' src/pages/About.tsx
sed -i 's/We build, test, learn, and refine in rapid cycles for continuous improvement./{t("about.iterativeDesc")}/g' src/pages/About.tsx
sed -i 's/>Leadership Team</>{t("about.leadership")}</g' src/pages/About.tsx
sed -i 's/Meet the people driving our vision forward./{t("about.leadershipSubtitle")}/g' src/pages/About.tsx
sed -i 's/Ready to transform your digital presence?/{t("about.ctaTitle")}/g' src/pages/About.tsx
sed -i 's/Start a Project/{t("about.ctaButton")}/g' src/pages/About.tsx

# Services.tsx
sed -i 's/Our Expertise/{t("servicesPage.expertise")}/g' src/pages/Services.tsx
sed -i 's/>Comprehensive Digital Services</>{t("servicesPage.title")}</g' src/pages/Services.tsx
sed -i 's/Explore our suite of specialized services designed to accelerate your growth and establish your brand'\''s dominance in the digital landscape./{t("servicesPage.subtitle")}/g' src/pages/Services.tsx
sed -i 's/Key Capabilities/{t("servicesPage.capabilities")}/g' src/pages/Services.tsx
sed -i 's/Discuss this service/{t("servicesPage.discuss")}/g' src/pages/Services.tsx
sed -i 's/Not sure which service you need?/{t("servicesPage.notSure")}/g' src/pages/Services.tsx
sed -i 's/We offer free consultations to understand your business goals and recommend the best path forward./{t("servicesPage.freeConsultation")}/g' src/pages/Services.tsx
sed -i 's/>Schedule Consultation</>{t("servicesPage.schedule")}</g' src/pages/Services.tsx

# Portfolio.tsx
sed -i 's/Our Work/{t("portfolioPage.ourWork")}/g' src/pages/Portfolio.tsx
sed -i 's/>Featured Projects</>{t("portfolioPage.title")}</g' src/pages/Portfolio.tsx
sed -i 's/We partner with ambitious brands to build digital products that drive real business results. Explore some of our recent work across various industries./{t("portfolioPage.subtitle")}/g' src/pages/Portfolio.tsx

# Contact.tsx
sed -i 's/Contact Information/{t("contactPage.info")}/g' src/pages/Contact.tsx
sed -i 's/Email Us/{t("contactPage.emailUs")}/g' src/pages/Contact.tsx
sed -i 's/Call Us/{t("contactPage.callUs")}/g' src/pages/Contact.tsx
sed -i 's/Visit Us/{t("contactPage.visitUs")}/g' src/pages/Contact.tsx
sed -i 's|123 Creative Street<br />Tbilisi, 0105, Georgia|<span dangerouslySetInnerHTML={{ __html: t("contactPage.address") }} />|g' src/pages/Contact.tsx

# ChatWidget.tsx
sed -i 's/Customer Support/{t("chat.support")}/g' src/components/ui/ChatWidget.tsx
sed -i 's/>Online</>{t("chat.online")}</g' src/components/ui/ChatWidget.tsx
sed -i 's/Hi there! 👋 How can we help you today?/{t("chat.welcome")}/g' src/components/ui/ChatWidget.tsx
sed -i 's/placeholder="Type your message..."/placeholder={t("chat.placeholder")}/g' src/components/ui/ChatWidget.tsx
