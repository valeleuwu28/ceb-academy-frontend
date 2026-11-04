import { MapPin, Mail, Phone } from "lucide-react";
import styles from "./LocationSection.module.css";

export function LocationSection() {
  return (
    <section id="contacto" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.textCol}>
          <span className={styles.kicker}>Contacto</span>
          <h2 className={styles.title}>Estamos aquí para ayudarte</h2>
          <p className={styles.paragraph}>
            Si tienes dudas sobre los cursos, el proceso de inscripción o
            quieres conocer más sobre la formación que ofrece la Conferencia
            Episcopal Boliviana, no dudes en contactarnos.
          </p>

          <ul className={styles.contactList}>
            <li>
              <MapPin size={18} />
              <span>Calle Potosí, La Paz, Bolivia Piso 6</span>
            </li>
            <li>
              <Mail size={18} />
              <span>area-evangelizacion@ceb.bo</span>
            </li>
            <li>
              <Phone size={18} />
              <span>+591 2 2406855</span>
            </li>
          </ul>
        </div>

        <div className={styles.mapWrapper}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.6056716022836!2d-68.13639429999999!3d-16.4954929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915f207392718a7b%3A0xdfa08b62d765a7ee!2sConferencia%20Episcopal%20Boliviana!5e0!3m2!1ses!2sbo!4v1792601810889!5m2!1ses!2sbo"
            width="600"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            title="Ubicación CEB"
          />
        </div>
      </div>
    </section>
  );
}
