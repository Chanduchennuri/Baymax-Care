import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { count = 6, categories = ['emergency', 'chronic', 'preventive', 'ayurvedic'] } = await request.json()
    
    // Get Gemini API key from environment variables
    const geminiApiKey = process.env.GEMINI_API_KEY
    
    if (!geminiApiKey) {
      // Return sample cases if no API key
      return NextResponse.json({
        cases: [
          {
            id: '1',
            title: 'Acute Chest Pain Emergency',
            description: 'Patient presented with severe chest pain and shortness of breath',
            symptoms: ['Chest pain', 'Shortness of breath', 'Sweating', 'Nausea'],
            diagnosis: 'Suspected Myocardial Infarction',
            treatment: 'Immediate emergency response, ECG, cardiac enzymes',
            outcome: 'Patient stabilized, referred to cardiology',
            confidence: 95,
            category: 'emergency',
            timestamp: new Date().toISOString()
          },
          {
            id: '2',
            title: 'Chronic Diabetes Management',
            description: 'Long-term diabetes management with Ayurvedic approach',
            symptoms: ['High blood sugar', 'Fatigue', 'Frequent urination', 'Weight loss'],
            diagnosis: 'Type 2 Diabetes Mellitus',
            treatment: 'Ayurvedic herbs: Bitter melon, Fenugreek, Cinnamon',
            outcome: 'Blood sugar levels improved by 15% in 3 months',
            confidence: 88,
            category: 'ayurvedic',
            timestamp: new Date().toISOString()
          },
          {
            id: '3',
            title: 'Hypertension Prevention',
            description: 'Preventive care for high blood pressure management',
            symptoms: ['High blood pressure', 'Headaches', 'Dizziness'],
            diagnosis: 'Stage 1 Hypertension',
            treatment: 'Lifestyle modifications, stress management, regular monitoring',
            outcome: 'Blood pressure normalized within 6 weeks',
            confidence: 82,
            category: 'preventive',
            timestamp: new Date().toISOString()
          }
        ]
      })
    }

    const systemPrompt = `You are a medical AI assistant generating realistic case studies for a healthcare documentation system. 

Generate ${count} diverse medical case studies covering these categories: ${categories.join(', ')}.

For each case study, provide:
- Realistic patient scenarios
- Accurate medical symptoms
- Appropriate diagnoses
- Evidence-based treatments
- Realistic outcomes
- Confidence scores (70-95%)

Format as JSON array with these fields:
- id: unique identifier
- title: descriptive case title
- description: brief case overview
- symptoms: array of symptoms
- diagnosis: medical diagnosis
- treatment: treatment approach
- outcome: patient outcome
- confidence: confidence score (70-95)
- category: one of the specified categories
- timestamp: current timestamp

Make cases realistic, educational, and appropriate for medical documentation.`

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
              { text: `${systemPrompt}\n\nGenerate ${count} medical case studies covering: ${categories.join(', ')}` }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2000
        }
      })
    })

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`)
    }

    const data = await response.json()
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || ''

    try {
      const parsedCases = JSON.parse(aiResponse)
      return NextResponse.json({ cases: parsedCases })
    } catch (parseError) {
      // Fallback to sample cases if parsing fails
      return NextResponse.json({
        cases: [
          {
            id: '1',
            title: 'AI-Generated Case Study',
            description: 'AI-generated medical case study',
            symptoms: ['Symptom 1', 'Symptom 2'],
            diagnosis: 'AI Diagnosis',
            treatment: 'AI Treatment Plan',
            outcome: 'Positive outcome',
            confidence: 85,
            category: 'preventive',
            timestamp: new Date().toISOString()
          }
        ]
      })
    }

  } catch (error) {
    console.error('Case Generation API Error:', error)
    return NextResponse.json(
      { error: 'Failed to generate case studies' },
      { status: 500 }
    )
  }
}
