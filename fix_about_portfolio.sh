#!/bin/bash
sed -i 's/export default function About() {/export default function About() {\n  const { t } = useTranslation();/g' src/pages/About.tsx
sed -i 's/export default function Portfolio() {/export default function Portfolio() {\n  const { t } = useTranslation();/g' src/pages/Portfolio.tsx
