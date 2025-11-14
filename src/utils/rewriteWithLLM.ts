import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})
export async function rewriteWithLLM(resumeText: string, jd: string) {

console.log(resumeText)
    // Ask LLM to rewrite
    const rewritePrompt = `
      You are a professional resume editor.
      Rewrite the following resume to better match this job description.
      Keep it concise, factual, and ATS-friendly.

      --- Resume ---
      ${resumeText}

      --- Job Description ---
      ${jd}
    `;
 const rewrittenResponse = await groq.chat.completions.create({
   model:"openai/gpt-oss-20b",
    messages:[{ role: "user", content: rewritePrompt }],
});

  return rewrittenResponse.choices[0].message.content

}
