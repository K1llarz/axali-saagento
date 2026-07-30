import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function Portfolio() {
  const { t } = useTranslation();

  const projects = [
    {
      title: t("portfolioData.p1.title"),
      category: t("portfolioData.p1.category"),
      description: t("portfolioData.p1.desc"),
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: t("portfolioData.p2.title"),
      category: t("portfolioData.p2.category"),
      description: t("portfolioData.p2.desc"),
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: t("portfolioData.p3.title"),
      category: t("portfolioData.p3.category"),
      description: t("portfolioData.p3.desc"),
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: t("portfolioData.p4.title"),
      category: t("portfolioData.p4.category"),
      description: t("portfolioData.p4.desc"),
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: t("portfolioData.p5.title"),
      category: t("portfolioData.p5.category"),
      description: t("portfolioData.p5.desc"),
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: t("portfolioData.p6.title"),
      category: t("portfolioData.p6.category"),
      description: t("portfolioData.p6.desc"),
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="pt-32 pb-24 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-accent"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{t("portfolioPage.ourWork")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary dark:text-white mb-6">
            {t("portfolioPage.title")}
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">
            {t("portfolioPage.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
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
                <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
