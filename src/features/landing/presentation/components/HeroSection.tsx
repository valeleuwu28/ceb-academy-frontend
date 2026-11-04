import {
  ArrowRight,
  BookOpen,
  Check,
  Heart,
  Users,
  Clock,
  Award,
} from "lucide-react";
import { Button } from "@shared/components/Button";
import { useAuth } from "@shared/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@shared/constants/routes";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handlePrimaryCta = () => {
    if (isAuthenticated) {
      navigate(ROUTES.DASHBOARD);
    } else {
      navigate(ROUTES.LOGIN);
    }
  };

  const scrollToCourses = () => {
    const el = document.getElementById("cursos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.textCol}>
          <span className={styles.kicker}>
            Formación que transforma la vida
          </span>

          <h1 className={styles.title}>
            Crecer en la fe.
            <br />
            Caminar juntos.
          </h1>

          <p className={styles.subtitle}>
            Un espacio para acercarte a la Biblia, compartir el Evangelio y
            acompañar a tu comunidad. Aprende a tu ritmo, con sentido y con
            otros.
          </p>

          <div className={styles.actions}>
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={18} />}
              onClick={scrollToCourses}
              className={styles.primaryCta}
            >
              Explorar cursos
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handlePrimaryCta}
              className={styles.secondaryCta}
            >
              Crear mi cuenta
            </Button>
          </div>

          <p className={styles.note}>
            <Check size={16} />
            Inscripción gratuita · Sin experiencia previa
          </p>
        </div>

        <div className={styles.imageCol}>
          <img
            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80"
            alt="Comunidad compartiendo la fe"
            className={styles.image}
          />
          <div className={styles.floatingCard}>
            <span className={styles.floatingIcon}>
              <Heart size={18} />
            </span>
            <div className={styles.floatingText}>
              <strong>La fe crece cuando se comparte</strong>
              <span>Formación cristiana para la vida de hoy</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.features}>
        <div className={styles.feature}>
          <BookOpen size={18} />
          <span>Biblia y vida cotidiana</span>
        </div>
        <div className={styles.feature}>
          <Users size={18} />
          <span>Aprendizaje en comunidad</span>
        </div>
        <div className={styles.feature}>
          <Clock size={18} />
          <span>A tu propio ritmo</span>
        </div>
        <div className={styles.feature}>
          <Award size={18} />
          <span>Certificados de formación</span>
        </div>
      </div>
    </section>
  );
}
