import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Code, Paintbrush, Share2, Megaphone, Sparkles } from "lucide-react";
import { Button } from "../components/ui/Button";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-neutral-50 dark:bg-neutral-950">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            <div className="col-span-1 lg:col-span-7 flex flex-col justify-center">
              <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
                <span className="h-px w-8 bg-accent"></span>
                <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{t("home.award")}</span>
              </motion.div>
              <motion.h1 
                variants={fadeInUp}
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-primary dark:text-white leading-[1.05] mb-6"
              >
                {t("hero.title")}
              </motion.h1>
              <motion.p 
                variants={fadeInUp}
                className="text-lg md:text-xl text-neutral-500 dark:text-neutral-400 max-w-lg mb-8 leading-relaxed"
              >
                {t("hero.subtitle")}
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    {t("hero.cta")}
                  </Button>
                </Link>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-700 border-2 border-white dark:border-neutral-900"></div>
                    <div className="w-10 h-10 rounded-full bg-neutral-300 dark:bg-neutral-600 border-2 border-white dark:border-neutral-900"></div>
                    <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 border-2 border-white dark:border-neutral-900 flex items-center justify-center text-[10px] font-bold text-accent">+40</div>
                  </div>
                  <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500">{t("home.trusted")}</span>
                </div>
              </motion.div>
            </div>
            
            <div className="col-span-1 lg:col-span-5 relative hidden lg:flex items-center justify-center h-[500px]">
              <div className="relative w-full h-full pr-10 py-10">
                {/* Main Card Mockup */}
                <motion.div 
                  initial={{ opacity: 0, y: 50, rotate: 0 }}
                  animate={{ opacity: 1, y: 0, rotate: 3 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute top-0 right-10 w-[320px] h-[440px] bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800 overflow-hidden z-20"
                >
                  <div className="h-1/2 bg-primary p-8 relative overflow-hidden">
                     <div className="absolute bottom-[-20px] right-[-20px] w-40 h-40 bg-white/10 rounded-full"></div>
                     <div className="text-white/40 text-[10px] font-mono mb-2 uppercase tracking-widest">Active Project</div>
                     <div className="text-white text-2xl font-bold">{t("home.fintech")}</div>
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded w-full"></div>
                    <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded w-5/6"></div>
                    <div className="mt-4 flex justify-between items-end">
                      <div>
                        <div className="text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase">{t("home.progress")}</div>
                        <div className="text-lg font-bold text-primary dark:text-white">84%</div>
                      </div>
                      <div className="w-12 h-12 rounded-full border-4 border-accent border-t-neutral-100 dark:border-t-neutral-800"></div>
                    </div>
                  </div>
                </motion.div>
                {/* Secondary Card Mockup */}
                <motion.div 
                  initial={{ opacity: 0, x: -50, rotate: 0 }}
                  animate={{ opacity: 1, x: 0, rotate: -6 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="absolute bottom-10 left-0 w-[280px] h-[200px] bg-primary rounded-3xl shadow-xl z-10 flex flex-col justify-center p-8"
                >
                  <div className="text-indigo-400 text-4xl font-bold mb-2 tracking-tighter">12+</div>
                  <div className="text-white text-sm font-medium opacity-80 leading-snug">{t("home.marketsReached")}</div>
                </motion.div>
                
                {/* Floating Stats Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="absolute bottom-24 right-0 z-30"
                >
                  <div className="bg-white dark:bg-neutral-800 px-4 py-2 rounded-xl shadow-lg border border-neutral-100 dark:border-neutral-700 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs font-bold text-neutral-700 dark:text-neutral-300">{t("home.devsOnline")}</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-4">{t("services.title")}</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Share2, title: t("services.smo"), desc: t("services.smoDesc") },
              { icon: Megaphone, title: t("services.marketing"), desc: t("services.marketingDesc") },
              { icon: Sparkles, title: t("services.branding"), desc: t("services.brandingDesc") },
              { icon: Code, title: t("services.web"), desc: t("services.webDesc") },
              { icon: Paintbrush, title: t("services.design"), desc: t("services.designDesc") },
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="bg-neutral-50 dark:bg-neutral-950 p-8 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950 text-accent rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-primary dark:text-white mb-3">{service.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-4">{t("portfolio.title")}</h2>
              <div className="w-20 h-1 bg-accent rounded-full mb-6 md:mb-0"></div>
              <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mt-4">{t("portfolio.subtitle")}</p>
            </div>
            <Link to="/portfolio" className="shrink-0">
              <Button variant="outline" className="group">
                {t("portfolio.viewAll")}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {[
              {
                title: t("portfolioData.p1.title"), category: t("portfolioData.p1.category"), description: t("portfolioData.p1.desc"), image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: t("portfolioData.p2.title"), category: t("portfolioData.p2.category"), description: t("portfolioData.p2.desc"), image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800"
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group cursor-pointer flex flex-col"
              >
                <Link to="/portfolio">
                  <div className="relative overflow-hidden rounded-2xl mb-6 bg-neutral-100 dark:bg-neutral-800 aspect-[4/3]">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500"></div>
                  </div>
                  <div className="flex flex-col flex-1">
                    <span className="text-xs font-bold tracking-widest text-accent uppercase mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-primary dark:text-white mb-3 group-hover:text-accent dark:group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-4">{t("testimonials.title")}</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">{t("testimonials.subtitle")}</p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                quote: t("testimonialsData.t1.quote"), name: t("testimonialsData.t1.name"), role: t("testimonialsData.t1.role")
              },
              {
                quote: t("testimonialsData.t2.quote"), name: t("testimonialsData.t2.name"), role: t("testimonialsData.t2.role")
              },
              {
                quote: t("testimonialsData.t3.quote"), name: t("testimonialsData.t3.name"), role: t("testimonialsData.t3.role")
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-neutral-50 dark:bg-neutral-950 p-8 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex flex-col"
              >
                <div className="flex text-accent mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed italic mb-8 flex-grow">
                  "{testimonial.quote}"
                </p>
                <div>
                  <h4 className="font-bold text-primary dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl font-bold mb-6"
            >
              {t("homeCta.title")}
            </motion.h2>
            <motion.div
              variants={fadeInUp}
            >
              <Link to="/contact">
                <Button size="lg" className="bg-white text-primary hover:bg-neutral-100 font-bold">
                  {t("homeCta.button")}
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
