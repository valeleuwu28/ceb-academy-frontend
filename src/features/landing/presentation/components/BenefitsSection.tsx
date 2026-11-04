import {
  Award,
  BookOpen,
  Clock,
  Smartphone,
  Users,
  CheckCircle2,
} from "lucide-react";
import styles from "./BenefitsSection.module.css";

const benefits = [
  {
    icon: BookOpen,
    title: "Contenidos de calidad",
    description:
      "Materiales elaborados con rigor teológico y pedagógico, adaptados a la realidad boliviana.",
  },
  {
    icon: Clock,
    title: "A tu propio ritmo",
    description:
      "Estudia cuando y donde quieras. Los cursos están disponibles 24/7 y sin horarios fijos.",
  },
  {
    icon: Award,
    title: "Certificado al finalizar",
    description:
      "Recibe un certificado digital verificable al completar cada curso satisfactoriamente.",
  },
  {
    icon: Smartphone,
    title: "Desde cualquier dispositivo",
    description:
      "Accede desde tu celular, tablet o computadora. La plataforma se adapta a ti.",
  },
  {
    icon: Users,
    title: "Formación para la comunidad",
    description:
      "Diseñado para catequistas, agentes pastorales y toda persona que quiera servir mejor.",
  },
  {
    icon: CheckCircle2,
    title: "100% gratuito",
    description:
      "Todos los cursos son gratuitos. Solo necesitas registrarte con tu correo.",
  },
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.kicker}>¿Por qué estudiar aquí?</span>
          <h2 className={styles.title}>
            Beneficios de formarte con CEB Academy
          </h2>
          <p className={styles.subtitle}>
            Una experiencia de aprendizaje pensada para acompañarte en tu camino
            de fe y servicio.
          </p>
        </header>

        <div className={styles.grid}>
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <div key={i} className={styles.card}>
                <div className={styles.iconBox}>
                  <Icon size={24} />
                </div>
                <h3 className={styles.cardTitle}>{benefit.title}</h3>
                <p className={styles.cardText}>{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
