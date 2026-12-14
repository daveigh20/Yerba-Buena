import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useT } from "../../i18n/LanguageContext";
import CautionBox from "../herbs/components/CautionBox";
import { useMexicanHerbs } from "./catalog";

export default function MexicanHerbsPage() {
  const t = useT();
  const { herbs } = useMexicanHerbs();
  useDocumentTitle(t.mexican.title);

  return (
    <>
      <header className="page-header">
        <h1>{t.mexican.title}</h1>
        <p className="lead muted">{t.mexican.lead}</p>
      </header>

      {herbs.length === 0 ? (
        <div className="empty-state">
          <p>{t.mexican.empty}</p>
        </div>
      ) : (
        herbs.map((herb) => (
          <section key={herb.id} id={herb.id} className="card mx-herb" aria-labelledby={`${herb.id}-title`}>
            <header>
              <h2 id={`${herb.id}-title`}>{herb.name}</h2>
              <p className="scientific">{herb.scientificName}</p>
            </header>

            <h3 className="mx-herb__title">{t.mexican.whatItIs}</h3>
            <p>{herb.whatItIs}</p>

            <h3 className="mx-herb__title">{t.mexican.benefits}</h3>
            <p>{herb.benefitsIntro}</p>
            <ul>
              {herb.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <h3 className="mx-herb__title">{t.mexican.familyUses}</h3>
            <ul>
              {herb.familyUses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>

            <CautionBox title={t.mexican.cautions}>
              <ul>
                {herb.cautions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </CautionBox>
          </section>
        ))
      )}

      {herbs.length > 0 && <p className="small muted">{t.mexican.disclaimer}</p>}
    </>
  );
}
