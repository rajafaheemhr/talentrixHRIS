import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY || "default_key"
});

export interface CandidateAIAnalysis {
  score: number; // 0-100
  fitLevel: "best_fit" | "moderate" | "not_fit";
  strengths: string[];
  concerns: string[];
  recommendation: string;
  skillsMatch: {
    skill: string;
    level: "high" | "medium" | "low";
  }[];
}

export async function analyzeCandidateForPosition(
  candidateData: {
    fullName: string;
    experienceLevel: string;
    degree: string;
    university: string;
    cgpa?: string;
    coverLetter?: string;
    resumeText?: string;
  },
  jobRequirements: string
): Promise<CandidateAIAnalysis> {
  try {
    const prompt = `
Analyze this candidate for the given job position and provide a comprehensive assessment.

CANDIDATE INFORMATION:
- Name: ${candidateData.fullName}
- Experience Level: ${candidateData.experienceLevel}
- Education: ${candidateData.degree} from ${candidateData.university}
- CGPA: ${candidateData.cgpa || "Not provided"}
- Cover Letter: ${candidateData.coverLetter || "Not provided"}
- Resume Content: ${candidateData.resumeText || "Not provided"}

JOB REQUIREMENTS:
${jobRequirements}

Please provide a detailed analysis in the following JSON format:
{
  "score": <number between 0-100>,
  "fitLevel": <"best_fit" if score >= 80, "moderate" if score 60-79, "not_fit" if score < 60>,
  "strengths": [<array of candidate's key strengths relevant to the position>],
  "concerns": [<array of potential concerns or gaps>],
  "recommendation": "<detailed recommendation for hiring decision>",
  "skillsMatch": [
    {
      "skill": "<skill name>",
      "level": "<high/medium/low based on candidate's proficiency>"
    }
  ]
}

Base your assessment on:
1. Relevant experience and skills match
2. Educational background alignment
3. Communication skills (from cover letter)
4. Overall profile fit for the role
5. Potential for growth and learning
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert HR analyst specializing in candidate assessment. Provide objective, detailed analysis based on the candidate's qualifications and job requirements."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const analysis = JSON.parse(response.choices[0].message.content || "{}");
    
    // Validate and ensure proper structure
    return {
      score: Math.max(0, Math.min(100, analysis.score || 0)),
      fitLevel: analysis.fitLevel || (analysis.score >= 80 ? "best_fit" : analysis.score >= 60 ? "moderate" : "not_fit"),
      strengths: Array.isArray(analysis.strengths) ? analysis.strengths : [],
      concerns: Array.isArray(analysis.concerns) ? analysis.concerns : [],
      recommendation: analysis.recommendation || "Unable to generate recommendation",
      skillsMatch: Array.isArray(analysis.skillsMatch) ? analysis.skillsMatch : [],
    };
  } catch (error) {
    console.error("Error analyzing candidate:", error);
    // Return a default analysis in case of error
    return {
      score: 50,
      fitLevel: "moderate",
      strengths: ["Profile requires manual review"],
      concerns: ["AI analysis unavailable"],
      recommendation: "Manual review recommended due to analysis error",
      skillsMatch: [],
    };
  }
}

export async function parseResumeText(resumeText: string): Promise<{
  skills: string[];
  experience: string[];
  education: string[];
  summary: string;
}> {
  try {
    const prompt = `
Parse the following resume text and extract key information in JSON format:

RESUME TEXT:
${resumeText}

Please extract and structure the information as follows:
{
  "skills": [<array of technical and professional skills>],
  "experience": [<array of work experiences with brief descriptions>],
  "education": [<array of educational qualifications>],
  "summary": "<brief professional summary of the candidate>"
}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a resume parsing expert. Extract key information from resumes accurately and structure it properly."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.1,
    });

    const parsed = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      skills: Array.isArray(parsed.skills) ? parsed.skills : [],
      experience: Array.isArray(parsed.experience) ? parsed.experience : [],
      education: Array.isArray(parsed.education) ? parsed.education : [],
      summary: parsed.summary || "Summary not available",
    };
  } catch (error) {
    console.error("Error parsing resume:", error);
    return {
      skills: [],
      experience: [],
      education: [],
      summary: "Resume parsing failed",
    };
  }
}
