# CV source

`cv.tex` is the single source of truth for the PDF served at `/resume.pdf`.

Build it from the repository root:

```bash
cd resume
pdflatex -interaction=nonstopmode -halt-on-error cv.tex
cp cv.pdf ../public/resume.pdf
```

The CV is deliberately factual. Every project claim maps to a public repository;
metrics are included only where the repository contains the measurement. Update the
`.tex` source and rebuild rather than editing the PDF by hand.
