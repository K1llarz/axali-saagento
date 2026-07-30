#!/bin/bash
# About.tsx
sed -i 's/import { motion } from "motion\/react";/import { motion } from "motion\/react";\nimport { useTranslation } from "react-i18next";/g' src/pages/About.tsx
sed -i 's/export function About() {/export function About() {\n  const { t } = useTranslation();/g' src/pages/About.tsx

# Portfolio.tsx
sed -i 's/import { motion } from "motion\/react";/import { motion } from "motion\/react";\nimport { useTranslation } from "react-i18next";/g' src/pages/Portfolio.tsx
sed -i 's/export function Portfolio() {/export function Portfolio() {\n  const { t } = useTranslation();/g' src/pages/Portfolio.tsx

# ChatWidget.tsx
sed -i 's/import { MessageSquare, X, Send } from "lucide-react";/import { MessageSquare, X, Send } from "lucide-react";\nimport { useTranslation } from "react-i18next";/g' src/components/ui/ChatWidget.tsx
sed -i 's/export function ChatWidget() {/export function ChatWidget() {\n  const { t } = useTranslation();/g' src/components/ui/ChatWidget.tsx
