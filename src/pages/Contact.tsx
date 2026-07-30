import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Textarea } from "../components/ui/Textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import axios from "axios";

const getContactSchema = (t: any) => z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
});

type ContactFormValues = z.infer<ReturnType<typeof getContactSchema>>;

export default function Contact() {
  const { t } = useTranslation();
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success" | "error">("idle");
  
  const contactSchema = getContactSchema(t);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitState("loading");
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";
      await axios.post(`${apiUrl}/api/contact`, data);
      setSubmitState("success");
      reset();
      setTimeout(() => setSubmitState("idle"), 5000);
    } catch (error) {
      console.error(error);
      setSubmitState("error");
      setTimeout(() => setSubmitState("idle"), 5000);
    }
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-4">{t("contact.title")}</h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">{t("contact.subtitle")}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white dark:bg-neutral-900 p-8 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                {t("contact.form.name")}
              </label>
              <Input 
                id="name" 
                placeholder="Jane Doe" 
                {...register("name")}
                className={errors.name ? "border-red-500 focus:ring-red-500" : ""}
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                {t("contact.form.email")}
              </label>
              <Input 
                id="email" 
                type="email" 
                placeholder="jane@example.com" 
                {...register("email")}
                className={errors.email ? "border-red-500 focus:ring-red-500" : ""}
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                {t("contact.form.message")}
              </label>
              <Textarea 
                id="message" 
                placeholder="How can we help you?" 
                {...register("message")}
                className={errors.message ? "border-red-500 focus:ring-red-500" : ""}
              />
              {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
            </div>

            <Button 
              type="submit" 
              className="w-full"
              disabled={submitState === "loading"}
            >
              {submitState === "loading" ? t("contact.form.sending") : t("contact.form.submit")}
            </Button>
            
            {submitState === "success" && (
              <div className="p-4 bg-green-50 text-green-700 rounded-md text-sm font-medium border border-green-100">
                {t("contact.form.success")}
              </div>
            )}
            {submitState === "error" && (
              <div className="p-4 bg-red-50 text-red-700 rounded-md text-sm font-medium border border-red-100">
                {t("contact.form.error")}
              </div>
            )}
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-10"
        >
          <div>
            <h3 className="text-2xl font-bold text-primary dark:text-white mb-6">{t("contactPage.info")}</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-accent rounded-full shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{t("contactPage.emailUs")}</p>
                  <p className="text-lg font-medium text-primary dark:text-white">hello@agency.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-accent rounded-full shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{t("contactPage.callUs")}</p>
                  <p className="text-lg font-medium text-primary dark:text-white">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-accent rounded-full shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{t("contactPage.visitUs")}</p>
                  <p className="text-lg font-medium text-primary dark:text-white"><span dangerouslySetInnerHTML={{ __html: t("contactPage.address") }} /></p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
