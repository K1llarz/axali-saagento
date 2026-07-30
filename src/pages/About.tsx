import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  const team = [
    {
      name: t("teamData.m1.name"),
      role: t("teamData.m1.role"),
      bio: t("teamData.m1.bio"),
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: t("teamData.m2.name"),
      role: t("teamData.m2.role"),
      bio: t("teamData.m2.bio"),
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: t("teamData.m3.name"),
      role: t("teamData.m3.role"),
      bio: t("teamData.m3.bio"),
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: t("teamData.m4.name"),
      role: t("teamData.m4.role"),
      bio: t("teamData.m4.bio"),
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <div className="pt-32 pb-24 w-full">
      {/* Story & Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="h-px w-8 bg-accent"></span>
              <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{t("about.story")}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary dark:text-white mb-6">
              {t("about.title")}
            </h1>
            <div className="space-y-6 text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">
              <p>
                {t("about.desc1")}
              </p>
              <p>
                {t("about.desc2")}
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-accent/5 rounded-3xl transform rotate-3 scale-105"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
              alt="Team collaboration" 
              className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
            />
          </div>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="bg-primary text-white py-24 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("about.approach")}</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">{t("about.approachSubtitle")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: t("about.dataDriven"), desc: t("about.dataDrivenDesc") },
              { title: t("about.userCentric"), desc: t("about.userCentricDesc") },
              { title: t("about.iterative"), desc: t("about.iterativeDesc") }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-neutral-800/50 border border-neutral-700 p-8 rounded-2xl"
              >
                <div className="w-12 h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center font-bold text-xl mb-6">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-4">{t("about.leadership")}</h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400">{t("about.leadershipSubtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-5 aspect-square bg-neutral-100 dark:bg-neutral-800">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-lg font-bold text-primary dark:text-white">{member.name}</h3>
              <p className="text-sm font-medium text-accent mb-3">{member.role}</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
