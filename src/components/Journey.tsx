import { ArrowDownIcon, CalendarDays } from "lucide-react";
import { motion } from "motion/react";
import { JourneyCard } from "./CardJourney";
import { Button } from "./ui/shadcn/button";
import { JourneyData } from "@/data/JourneyData";
import { Link } from "react-router-dom";

export default function Journey() {
  return (
    <section id="jornada" className="flex min-h-screen w-full flex-col justify-center px-5">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mb-10 mt-20 flex flex-col items-center gap-2"
      >
        <h2 className="text-center font-playfair text-4xl font-bold">Minha Jornada</h2>
        <div className="h-1 w-24 rounded-full bg-linear-to-r from-transparent via-primary to-transparent" />
        <p className="block max-w-2xl text-center font-space text-muted-foreground">
          Um caminho de aprendizado contínuo, explorando novas tecnologias e promovendo inovação.
        </p>
      </motion.div>

      <div className="relative mx-auto flex w-full max-w-3xl flex-col gap-10 py-6 sm:gap-12">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-linear-to-b from-transparent via-primary/35 to-transparent" />

        {JourneyData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
            className="group relative pl-6 sm:pl-8"
          >
            <span className="absolute -left-[4px] top-5 size-[9px] rounded-full bg-primary shadow-[0_0_12px_color-mix(in_oklab,var(--primary)_45%,transparent)] ring-4 ring-background transition-shadow duration-300 group-hover:shadow-[0_0_18px_color-mix(in_oklab,var(--primary)_65%,transparent)]" />
            <JourneyCard data={item}>
              <div className="rounded-xl border border-transparent py-1 pr-2 transition-all duration-300 group-hover:border-border/60 group-hover:bg-card/30 group-hover:px-3 group-hover:py-3">
                <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-wide text-primary/80">
                  <CalendarDays className="size-3.5" />
                  <span>{item.period}</span>
                </div>
                <h3 className="font-roboto text-lg font-semibold leading-snug text-foreground sm:text-xl">
                  {item.institution}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground sm:text-base">{item.title}</p>
                <span className="mt-2 inline-block text-xs text-muted-foreground/70 transition-colors group-hover:text-primary/80">
                  Ver detalhes
                </span>
              </div>
            </JourneyCard>
          </motion.div>
        ))}
      </div>

      <footer className="mb-8 mt-10 flex justify-center">
        <Link to="/#projects">
          <Button variant="outline" size="icon" className="animate-bounce rounded-full" aria-label="Ir para projetos">
            <ArrowDownIcon />
          </Button>
        </Link>
      </footer>
    </section>
  );
}
