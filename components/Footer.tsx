import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand" style={{ marginBottom: "14px" }}>
              <span className="brand-name serif">Essenti&apos;Elle</span>
              <span className="brand-tag script">Formation et Bien-être</span>
            </div>
            <p style={{ maxWidth: "280px" }}>
              Centre de formation professionnelle 100% féminin — bien-être et
              développement personnel.
            </p>
          </div>
          <div>
            <h5>Contact</h5>
            
            <a href="https://wa.me/20146674">WhatsApp Tunisie</a>
            <a
              href="https://www.tiktok.com/@essentielle.formation.tn"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
            <a
              href="https://www.instagram.com/essentielle_formation_tunisie"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61596536648258"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a href="mailto:Essentielleformationtunisie@gmail.com">
              Essentielleformationtunisie@gmail.com
            </a>
          </div>
          <div>
            <h5>Informations</h5>
            <a href="/mentions-legales">Mentions légales</a>
            <a href="/cgv">CGV</a>
            <Link href="/politique-de-confidentialite">
              Politique de confidentialité
            </Link>
            <Link href="/formations">Catalogue des formations</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Essenti&apos;Elle. Tous droits réservés.</span>
          <span>Design maquette — aperçu de travail</span>
        </div>
      </div>
    </footer>
  );
}