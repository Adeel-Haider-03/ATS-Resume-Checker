import { GoogleGenerativeAI } from '@google/generative-ai';

const MAX_RESUME_CHARS = 30000;
const MAX_JOB_CHARS = 15000;

// Vercel serverless function. It runs on the server, so the Gemini key never reaches the browser.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST.' });
  }

  const { resume, jobDescription } = req.body ?? {};
  if (
    typeof resume !== 'string' || !resume.trim() ||
    typeof jobDescription !== 'string' || !jobDescription.trim()
  ) {
    return res.status(400).json({ error: 'Please provide both a resume and a job description.' });
  }
  if (resume.length > MAX_RESUME_CHARS || jobDescription.length > MAX_JOB_CHARS) {
    return res.status(413).json({ error: 'The resume or job description is too long.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('GEMINI_API_KEY is not set');
    return res.status(500).json({ error: 'The analysis service is not configured.' });
  }

  try {
    const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
      model: 'gemini-3.1-flash-lite-preview',
    });
    const prompt = `This is the resume: ${resume} and this is the job description: ${jobDescription}. Please provide an ATS score out of 100 and suggestions for improvement. Do not end with a question.`;
    const result = await model.generateContent(prompt);
    return res.status(200).json({ analysis: result.response.text() });
  } catch (error) {
    console.error('Gemini request failed:', error);
    return res.status(502).json({ error: 'The analysis failed. Please try again later.' });
  }
}
