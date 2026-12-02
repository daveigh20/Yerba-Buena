import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useT } from "../../i18n/LanguageContext";

export default function MexicanHerbsPage() {
  const t = useT();
  useDocumentTitle(t.mexican.title);

  return (
    <>
      <header className="page-header">
        <h1>{t.mexican.title}</h1>
        <p className="lead muted">{t.mexican.lead}</p>
      </header>

      <div className="empty-state">
        <p>{t.mexican.empty}</p>
      </div>
    </>
  );
}
