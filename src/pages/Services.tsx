import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Code, Paintbrush, Share2, Megaphone, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function Services() {
  const { t } = useTranslation();
  
  const services = [
    { 
      id: "smo", 
      icon: Share2, 
      title: t("services.smo"), 
      desc: t("services.smoDesc"), longDesc: t("servicesLongDesc.smo"), features: t("servicesFeatures.smo", { returnObjects: true }) as string[],
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800"
    },
    { 
      id: "marketing", 
      icon: Megaphone, 
      title: t("services.marketing"), 
      desc: t("services.marketingDesc"), longDesc: t("servicesLongDesc.marketing"), features: t("servicesFeatures.marketing", { returnObjects: true }) as string[],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    { 
      id: "branding", 
      icon: Sparkles, 
      title: t("services.branding"), 
      desc: t("services.brandingDesc"), longDesc: t("servicesLongDesc.branding"), features: t("servicesFeatures.branding", { returnObjects: true }) as string[],
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800"
    },
    { 
      id: "web", 
      icon: Code, 
      title: t("services.web"), 
      desc: t("services.webDesc"), longDesc: t("servicesLongDesc.web"), features: t("servicesFeatures.web", { returnObjects: true }) as string[],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
    },
    { 
      id: "design", 
      icon: Paintbrush, 
      title: t("services.design"), 
      desc: t("services.designDesc"), longDesc: t("servicesLongDesc.design"), features: t("servicesFeatures.design", { returnObjects: true }) as string[],
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800"
    },
  ];

  return (
    <div className="w-full bg-neutral-50 dark:bg-neutral-950">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24 bg-white dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="h-px w-8 bg-accent"></span>
              <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{t("servicesPage.expertise")}</span>
              <span className="h-px w-8 bg-accent"></span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary dark:text-white tracking-tight mb-6">{t("servicesPage.title")}</h1>
            <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">{t("servicesPage.subtitle")}</p>
          </motion.div>
        </div>
      </section>

      {/* Services Sections */}
      <div className="py-12">
        {services.map((service, idx) => (
          <section key={service.id} className="py-16 md:py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className="w-16 h-16 bg-white dark:bg-neutral-900 text-accent rounded-2xl flex items-center justify-center shadow-md border border-neutral-100 dark:border-neutral-800">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-primary dark:text-white tracking-tight">{service.title}</h2>
                  <p className="text-xl text-neutral-500 dark:text-neutral-400 font-medium leading-relaxed">
                    {service.desc}
                  </p>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {service.longDesc}
                  </p>
                  
                  <div className="pt-6">
                    <h3 className="text-xs font-bold tracking-widest text-primary dark:text-white uppercase mb-5">{t("servicesPage.capabilities")}</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start text-sm text-neutral-600 dark:text-neutral-300 font-medium">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-8">
                    <Link to="/contact">
                      <Button variant="outline" className="group border-2 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800 dark:text-white">
                        {t("servicesPage.discuss")}
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Image */}
                <div className="flex-1 w-full">
                  <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-neutral-200/50 dark:shadow-none aspect-[4/3] group">
                    <div className="absolute inset-0 bg-primary/10 dark:bg-neutral-900/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        ))}
      </div>
      
      {/* CTA Section */}
      <section className="py-32 bg-primary text-white border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight"
          >
            {t("about.ctaTitle")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            {t("servicesPage.freeConsultation")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-neutral-100 shadow-xl font-bold">
                {t("servicesPage.schedule")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
