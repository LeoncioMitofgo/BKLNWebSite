// =============================================================
// print-app.jsx — Renderiza los 3 libros completos para el PDF
// Cargado por print.html (window.__PRINT_MODE = true ya activado)
// =============================================================

// Portada con tabla de contenidos
function PrintCover() {
  const books = TOC.filter(t => !t.kind);
  return (
    <div className="print-cover">
      <div className="print-cover-tag">// BKLN Software &amp; Systems · Serie de aprendizaje</div>
      <h1>Python<br /><em>desde cero.</em></h1>
      <div className="print-cover-sub">// serie en tres libros · 24 módulos · ed. 01 · 2026</div>

      <div className="print-cover-toc">
        {books.map(book => (
          <div key={book.bookId} className="print-cover-toc-book">
            <div className="print-cover-toc-book-label">
              {book.bookNum} — {book.bookTitle.split(' — ')[0]}
            </div>
            {book.chapters.map(ch => (
              <div key={ch.id} className="print-cover-toc-chapter">
                <span>{ch.num}. {ch.title}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="print-cover-footer">
        <span>hello@bklnsoftware.tech · bklnsoftware.tech</span>
        <span>+240 222 798 086</span>
        <span>Malabo · Guinea Ecuatorial</span>
      </div>
    </div>
  );
}

// Nota al lector
function PrintNota() {
  return (
    <div className="print-nota">
      <ChapterHeader
        book="// antes de empezar"
        title="Nota al lector"
        dek="Cómo aprovechar este libro en su versión en PDF."
      />
      <p>
        Este libro se pensó como una experiencia interactiva en la web: los ejercicios se
        ejecutan con Python directamente en el navegador, los quizzes se responden con un clic
        y el progreso se guarda solo.
      </p>
      <p>
        En esta versión en PDF tienes el contenido completo: las explicaciones, el código de
        todos los ejemplos y ejercicios, las pistas y la respuesta correcta de cada quiz,
        para leerlo sin conexión en cualquier dispositivo o imprimirlo.
      </p>
      <p>
        Para escribir y ejecutar los ejercicios sin instalar nada, abre la versión web en
        <strong> bklnsoftware.tech/cursos</strong>.
      </p>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--ink-3)' }}>
        // versión web: bklnsoftware.tech · contacto: hello@bklnsoftware.tech · +240 222 798 086
      </p>
    </div>
  );
}

// Divisor entre libros
function PrintBookDivider({ roman, title, subtitle, chapters }) {
  return (
    <div className="print-book-divider">
      <div className="print-book-divider-roman">{roman}</div>
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <div className="print-book-divider-chapters">
        {chapters.map(ch => (
          <div key={ch.id}>{ch.num}. {ch.title}</div>
        ))}
      </div>
    </div>
  );
}

function PrintApp() {
  const noop = () => { };
  const books = TOC.filter(t => !t.kind);
  const [b1, b2, b3] = books;

  return (
    <div className="print-book">
      <PrintCover />
      <PrintNota />

      <PrintBookDivider
        roman="i"
        title="Python básico"
        subtitle="Primeros pasos en programación"
        chapters={b1.chapters}
      />
      <ChapterL1M1 onNav={noop} />
      <ChapterL1M2 onNav={noop} />
      <ChapterL1M3 onNav={noop} />
      <ChapterL1M4 onNav={noop} />
      <ChapterL1M5 onNav={noop} />
      <ChapterL1M6 onNav={noop} />
      <ChapterL1M7 onNav={noop} />
      <ChapterL1M8 onNav={noop} />

      <PrintBookDivider
        roman="ii"
        title="Python intermedio"
        subtitle="Programando con estructura"
        chapters={b2.chapters}
      />
      <ChapterL2M1 onNav={noop} />
      <ChapterL2M2 onNav={noop} />
      <ChapterL2M3 onNav={noop} />
      <ChapterL2M4 onNav={noop} />
      <ChapterL2M5 onNav={noop} />
      <ChapterL2M6 onNav={noop} />
      <ChapterL2M7 onNav={noop} />
      <ChapterL2M8 onNav={noop} />

      <PrintBookDivider
        roman="iii"
        title="Python avanzado"
        subtitle="Del código al mundo real"
        chapters={b3.chapters}
      />
      <ChapterL3M1 onNav={noop} />
      <ChapterL3M2 onNav={noop} />
      <ChapterL3M3 onNav={noop} />
      <ChapterL3M4 onNav={noop} />
      <ChapterL3M5 onNav={noop} />
      <ChapterL3M6 onNav={noop} />
      <ChapterL3M7 onNav={noop} />
      <ChapterL3M8 onNav={noop} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PrintApp />);
window.__PRINT_READY = true;
