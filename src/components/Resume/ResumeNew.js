import React, { useState, useEffect } from "react";
import pdf from "../../Assets/CV Rick Fortuin-2026.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(800);

  useEffect(() => {
    const fit = () => setWidth(Math.min(820, window.innerWidth - 32));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <main className="page">
      <header className="page-head wrap section-row">
        <div>
          <p className="eyebrow">Cv</p>
          <h1 className="page-title">Mijn cv</h1>
        </div>
        <a href={pdf} target="_blank" rel="noreferrer" className="btn-solid">
          <AiOutlineDownload aria-hidden="true" /> Download pdf
        </a>
      </header>
      <section className="wrap section cv-sheet" id="cv">
        <Document file={pdf} loading={<p className="lead">Cv wordt geladen…</p>}>
          <Page pageNumber={1} width={width} renderTextLayer={false} />
        </Document>
      </section>
    </main>
  );
}

export default ResumeNew;
