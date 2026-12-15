import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useT } from "../../i18n/LanguageContext";
import CautionBox from "../herbs/components/CautionBox";
import Highlight from "../herbs/components/Highlight";
import { useMexicanHerbs } from "./catalog";
import { searchMexicanHerbs } from "./search";

export default function MexicanHerbsPage() {
  const t = useT();
  const { herbs } = useMexicanHerbs();
  useDocumentTitle(t.mexican.title);
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const hasQuery = query.trim() !== "";
  const results = useMemo(() => searchMexicanHerbs(herbs, query), [herbs, query]);

  const setQuery = (q: string) => {
    const next = new URLSearchParams(params);
    if (q) next.set("q", q);
    else next.delete("q");
    setParams(next, { replace: true });
  };

  return (
    <>
      <header className="page-header">
        <h1>{t.mexican.title}</h1>
        <p className="lead muted">{t.mexican.lead}</p>
      </header>

      {herbs.length > 0 && (
        <>
          <form role="search" className="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="mexican-herb-search" className="visually-hidden">
              {t.mexican.searchLabel}
            </label>
            <input
              id="mexican-herb-search"
              type="search"
              className="search__input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.mexican.searchPlaceholder}
              autoComplete="off"
            />
          </form>

          {!hasQuery && (
            <div className="toolbar">
              <div className="suggestions">
                <span className="small muted">{t.herbs.try}</span>
                {t.mexican.suggestions.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="small muted" aria-live="polite">
            {t.japanese.count(results.length)}
          </p>
        </>
      )}

      {herbs.length === 0 ? (
        <div className="empty-state">
          <p>{t.mexican.empty}</p>
        </div>
      ) : results.length === 0 ? (
        <div className="empty-state">
          <p>{t.herbs.noMatch(query, false)}</p>
          <p className="muted">{t.mexican.noMatchHint}</p>
          <button type="button" className="button button--secondary" onClick={() => setQuery("")}>
            {t.herbs.clear}
          </button>
        </div>
      ) : (
        results.map((herb) => (
          <section key={herb.id} id={herb.id} className="card mx-herb" aria-labelledby={`${herb.id}-title`}>
            <header>
              <h2 id={`${herb.id}-title`}>
                <Highlight text={herb.name} query={query} />
              </h2>
              <p className="scientific">
                <Highlight text={herb.scientificName} query={query} />
              </p>
            </header>

            <h3 className="mx-herb__title">{t.mexican.whatItIs}</h3>
            <p>{herb.whatItIs}</p>

            <h3 className="mx-herb__title">{t.mexican.benefits}</h3>
            {herb.benefitsIntro && <p>{herb.benefitsIntro}</p>}
            {herb.benefits.map((b) => (
              <p key={b}>{b}</p>
            ))}

            {herb.familyUses && (
              <>
                <h3 className="mx-herb__title">{t.mexican.familyUses}</h3>
                {/* Japanese and Chinese sentences run together without spaces. */}
                <p>{herb.familyUses.join(/[。！？]$/.test(herb.familyUses[0] ?? "") ? "" : " ")}</p>
              </>
            )}

            {herb.howToUse && (
              <>
                <h3 className="mx-herb__title">{t.mexican.howToUse}</h3>
                {herb.howToUse.map((u) => (
                  <p key={u}>{u}</p>
                ))}
              </>
            )}

            <CautionBox title={t.mexican.cautions}>
              {herb.cautions.map((c) => (
                <p key={c}>{c}</p>
              ))}
            </CautionBox>
          </section>
        ))
      )}

      {herbs.length > 0 && <p className="small muted">{t.mexican.disclaimer}</p>}
    </>
  );
}
