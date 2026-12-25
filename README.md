# AI Resume Enhancer

Upload a resume and a job description. The app rewrites the resume to fit that job and gives you the result to download.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and shadcn/ui. The rewrite runs on Groq's `openai/gpt-oss-20b`.

## How it works

1. You upload a resume as PDF or DOCX.
2. You paste a job description.
3. `POST /api/analyze` extracts the text from the file, compares it against the job description, asks the model to rewrite the resume for that description, and returns a match percentage plus the rewritten text.
4. The results view shows the score and the rewrite, with a button to download it as `enhanced_resume.txt`.

Text is pulled out of PDFs with `pdf-parse` and out of DOCX files with `mammoth`; the parser also accepts plain `.txt`. The percentage is cosine similarity between two vectors, scaled to 0-100, with the badge turning yellow at 50 and green at 80.

## Status

The match score is a placeholder right now. `src/utils/getEmbeddings.ts` returns 512 random numbers instead of calling an embedding model, so the percentage does not mean anything yet. The rewrite step is real. Wiring `getEmbeddings` to an embeddings API is the next thing to finish.

## Running it locally

You need Node.js 20.9 or newer.

```bash
npm install
```

Create `.env.local` in the project root with a Groq API key:

```
GROQ_API_KEY=your_key_here
```

Then start the dev server:

```bash
npm run dev
```

Open http://localhost:3000. `npm run build` makes a production build and `npm run lint` lints.

## Where things live

- `src/app/page.tsx` - the single page: upload, job description, analyze button, results
- `src/app/api/analyze/route.ts` - the API route that ties the pieces together
- `src/utils/parseResume.ts` - PDF, DOCX and TXT to plain text
- `src/utils/getEmbeddings.ts` - vector for a block of text (currently a stub)
- `src/utils/cosineSimilarity.ts` - the similarity score
- `src/utils/rewriteWithLLM.ts` - the Groq rewrite prompt
- `src/components/` - uploader, job description box, results view
