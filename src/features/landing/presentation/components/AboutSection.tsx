import { BookOpen, Users, Heart } from "lucide-react";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <section id="nosotros" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* IZQUIERDA: tarjetas */}
          <div className={styles.cardsCol}>
            <div className={styles.infoCard}>
              <div className={styles.thumb}>
                <BookOpen size={22} />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>Fieles a la doctrina</h3>
                <p className={styles.cardText}>
                  Contenidos revisados y alineados con el magisterio de la
                  Iglesia Católica.
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.thumb}>
                <Users size={22} />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>Formación comunitaria</h3>
                <p className={styles.cardText}>
                  Diseñados para acompañar procesos de fe en comunidad y
                  parroquias.
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.thumb}>
                <Heart size={22} />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>Accesible para todos</h3>
                <p className={styles.cardText}>
                  Cursos gratuitos, online y disponibles las 24 horas del día.
                </p>
              </div>
            </div>
          </div>

          {/* DERECHA: texto */}
          <div className={styles.textCol}>
            <span className={styles.kicker}>Sobre nosotros</span>
            <h2 className={styles.title}>
              Formación al servicio de la Iglesia en Bolivia
            </h2>
            <p className={styles.paragraph}>
              <strong>CEB Academy</strong> es la plataforma de formación virtual
              de la Conferencia Episcopal Boliviana, creada para acompañar y
              fortalecer la formación de catequistas, agentes pastorales y todos
              los fieles que desean profundizar en su fe.
            </p>
            <p className={styles.paragraph}>
              Nuestro compromiso es ofrecer una formación accesible, cercana y
              fiel al magisterio de la Iglesia, adaptada a la realidad boliviana
              y disponible para todos, sin importar dónde se encuentren.
            </p>

            <blockquote className={styles.quote}>
              "Una fe que se aprende, se vive y se comparte."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
