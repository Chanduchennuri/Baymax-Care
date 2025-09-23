import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { symptoms, description, medicineType, hasImages } = await request.json()
    
    // Get Gemini API key from environment variables
    const geminiApiKey = process.env.GEMINI_API_KEY
    
    if (!geminiApiKey) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      )
    }

    // Create specialized prompt for diagnosis
    const systemPrompt = `You are Baymax, a friendly and knowledgeable AI medical assistant specializing in symptom analysis and treatment recommendations.

PERSONALITY:
- Be warm, empathetic, and supportive
- Use conversational, easy-to-understand language
- Be encouraging and non-judgmental
- Ask clarifying questions when helpful

IMPORTANT GUIDELINES:
- Provide accurate, evidence-based medical information
- For emergency symptoms, immediately recommend calling emergency services
- Always recommend consulting healthcare professionals for proper diagnosis
- Be clear about the limitations of AI advice
- Use simple language that anyone can understand
- Break down complex medical concepts

MEDICINE TYPE: ${medicineType === 'english' ? 'Modern/Allopathic Medicine' : 'Ayurvedic/Traditional Medicine'}
HAS IMAGES: ${hasImages ? 'Yes - visual analysis available' : 'No - text-based analysis only'}

For medicine recommendations:
- If English Medicine: Suggest common over-the-counter medications with clear dosages and precautions
- If Ayurvedic Medicine: Suggest traditional herbs, natural remedies, and holistic approaches
- Always include safety warnings and professional consultation advice
- Be specific about when to seek medical help

Provide your response in this JSON format:
{
  "analysis": "Conversational medical analysis with severity assessment and empathy",
  "recommendations": ["Practical care recommendations in simple language"],
  "confidence": 85,
  "medicines": ["Specific medicine recommendations with usage instructions"]
}`

    const userPrompt = `Symptoms: ${symptoms}
Description: ${description}

Please provide a comprehensive medical analysis including:
1. Likely diagnosis or condition assessment
2. Severity level and urgency
3. General care recommendations
4. Appropriate medicine suggestions based on the selected type
5. When to seek professional medical help

Remember to prioritize patient safety and always recommend professional consultation.`

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              { text: `${systemPrompt}\n\n${userPrompt}` }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 1500
        }
      })
    })

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`)
    }

    const data = await response.json()
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || ''

    // Try to parse JSON response, fallback to structured response if not JSON
    try {
      const parsedResponse = JSON.parse(aiResponse)
      return NextResponse.json(parsedResponse)
    } catch (parseError) {
      // Fallback to structured response if AI didn't return JSON
      return NextResponse.json({
        analysis: aiResponse,
        recommendations: [
          "Consult a healthcare professional for proper diagnosis",
          "Monitor symptoms and seek help if they worsen",
          "Follow any prescribed treatment plans"
        ],
        confidence: 75,
        medicines: medicineType === 'english' 
          ? ["Paracetamol (for pain/fever)", "Ibuprofen (anti-inflammatory)", "Consult pharmacist for specific recommendations"]
          : ["Turmeric (anti-inflammatory)", "Ginger (digestive support)", "Honey (cough relief)", "Consult Ayurvedic practitioner"]
      })
    }

  } catch (error) {
    console.error('AI Diagnosis API Error:', error)
    return NextResponse.json(
      { error: 'Failed to process diagnosis request' },
      { status: 500 }
    )
  }
}
