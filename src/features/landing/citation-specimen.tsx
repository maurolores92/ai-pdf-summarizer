/** Shows, with a passage from the sample document, how a summary points to its source. */
export function CitationSpecimen() {
  return (
    <section aria-labelledby="specimen-title" className="space-y-6">
      <h2 id="specimen-title" className="font-serif text-2xl font-semibold sm:text-3xl">
        Del resumen a la fuente
      </h2>
      <div className="grid gap-px overflow-hidden rounded-xl border border-rule bg-rule md:grid-cols-2">
        <figure className="space-y-4 bg-sheet p-6 sm:p-8">
          <figcaption className="text-sm font-medium text-muted">Lo que lees</figcaption>
          <p className="font-serif text-xl leading-relaxed">
            <strong>El exceso de agua es el error más común:</strong> conviene regar solo
            cuando los primeros centímetros de tierra están secos.{' '}
            <span className="rounded-sm bg-marker px-1.5 py-0.5 font-sans text-xs font-semibold text-on-marker">
              3
            </span>
          </p>
        </figure>
        <figure className="space-y-4 bg-sheet p-6 sm:p-8">
          <figcaption className="text-sm font-medium text-muted">
            Lo que dice la página 3
          </figcaption>
          <blockquote className="font-serif leading-relaxed text-muted">
            Se pierden más plantas por exceso de agua que por falta de ella.{' '}
            <span className="bg-marker box-decoration-clone px-0.5 text-on-marker">
              Introduce un dedo en la tierra: si los primeros tres centímetros están
              secos, riega.
            </span>{' '}
            Si todavía hay humedad, espera al día siguiente.
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
