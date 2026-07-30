import fs from 'fs';
let content = fs.readFileSync('src/pages/About.tsx', 'utf8');

// Move const team inside About function
content = content.replace(/const team = \[(.|\n)*?\];\n\nexport default function About\(\) \{\n  const \{ t \} = useTranslation\(\);/m, 
`export default function About() {\n  const { t } = useTranslation();\n\n  const team = [\n    {\n      name: t("teamData.m1.name"),\n      role: t("teamData.m1.role"),\n      bio: t("teamData.m1.bio"),\n      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"\n    },\n    {\n      name: t("teamData.m2.name"),\n      role: t("teamData.m2.role"),\n      bio: t("teamData.m2.bio"),\n      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"\n    },\n    {\n      name: t("teamData.m3.name"),\n      role: t("teamData.m3.role"),\n      bio: t("teamData.m3.bio"),\n      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"\n    },\n    {\n      name: t("teamData.m4.name"),\n      role: t("teamData.m4.role"),\n      bio: t("teamData.m4.bio"),\n      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"\n    }\n  ];\n`);
fs.writeFileSync('src/pages/About.tsx', content);
