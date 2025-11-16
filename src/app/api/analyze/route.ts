import { NextResponse } from "next/server";
import { cosineSimilarity } from "@/utils/cosineSimilarity";
import { rewriteWithLLM } from "@/utils/rewriteWithLLM";
import { getEmbeddings } from "@/utils/getEmbeddings";
import { parseResume } from "@/utils/parseResume";

async function fileToText(file:File):Promise<string>{
    const buffer = await file.arrayBuffer();
    return parseResume(buffer, file.name);
}

export async function POST(req:Request){
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File | null;
        const jd = formData.get("jd") as string | null;

        if (!file || !jd) {
            return NextResponse.json({ error: "Missing file or job description." }, { status: 400 });
        }
                
        const resumeText = await fileToText(file);
      // resumeText = await parseResume(resumeText, file.name);   
        console.log(resumeText,"parseResume")
        const resumeEmbedding = await getEmbeddings(resumeText);
        const jdEmbedding = await getEmbeddings(jd);

        const score = Math.round(cosineSimilarity(resumeEmbedding,jdEmbedding)*100);

        const rewrittenText = await rewriteWithLLM(resumeText, jd);
        return NextResponse.json({
            score,
            rewrittenText
        })
    }
    catch (error: unknown) {
         console.error(" Error in /api/analyze:", error);
        const message = error instanceof Error ? error.message : String(error);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}