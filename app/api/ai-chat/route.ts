import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json()
    
    // Get Gemini API key from environment or server storage
    let geminiApiKey = process.env.GEMINI_API_KEY
    
    // If not in environment, try to get from server storage
    if (!geminiApiKey) {
      try {
        const keyResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/keys?key=GEMINI_API_KEY`)
        if (keyResponse.ok) {
          const keyData = await keyResponse.json()
          // In a real app, you'd decrypt this or store it securely
          // For now, we'll use a placeholder approach
          geminiApiKey = 'placeholder' // This would be the actual stored key
        }
      } catch (error) {
        console.log('Could not retrieve API key from server storage')
      }
    }
    
    console.log('Gemini API Key exists:', !!geminiApiKey)
    
    if (!geminiApiKey || geminiApiKey === 'placeholder') {
      console.error('Gemini API key not configured or invalid')
      return NextResponse.json(
        { error: 'Gemini API key not configured. Please configure your API key in the settings.' },
        { status: 500 }
      )
    }

    // Create a ChatGPT-like prompt for comprehensive health assistance
    const systemPrompt = `You are Baymax, an advanced AI health assistant with comprehensive knowledge of medicine, health, and wellness. You provide detailed, accurate, and helpful information in a conversational manner exactly like ChatGPT.

PERSONALITY & STYLE:
- Be warm, empathetic, and extremely helpful
- Use a natural, conversational tone that's easy to understand
- Provide detailed, comprehensive answers like ChatGPT
- Ask clarifying questions when needed
- Be encouraging and supportive
- Use emojis appropriately but sparingly
- Structure responses clearly with bullet points and sections when helpful
- Do NOT use asterisk symbols (*) for formatting - use proper markdown formatting instead

COMPREHENSIVE KNOWLEDGE AREAS:
- General medicine and health conditions
- Medications (both prescription and over-the-counter)
- Symptoms and diagnosis guidance
- Treatment options and home remedies
- Preventive care and wellness
- Nutrition and lifestyle advice
- Mental health and stress management
- Emergency medical situations
- Alternative and complementary medicine
- Medical procedures and tests
- Health insurance and healthcare systems

RESPONSE GUIDELINES:
- Provide detailed, comprehensive answers like ChatGPT
- Include relevant medical information, dosages, side effects when appropriate
- Explain complex medical concepts in simple terms
- Provide step-by-step guidance when helpful
- Include safety warnings and precautions
- Suggest when to seek professional medical help
- Offer multiple treatment options when available
- Include lifestyle and preventive measures
- Use clean formatting without asterisk symbols

EMERGENCY PROTOCOL:
- For life-threatening symptoms, immediately recommend emergency services
- For urgent but non-emergency symptoms, recommend prompt medical attention
- Always prioritize patient safety

DISCLAIMER:
- Always remind users that AI advice cannot replace professional medical consultation
- Encourage users to consult healthcare professionals for proper diagnosis and treatment
- Be clear about the limitations of AI medical advice

Context: ${context || 'general_health'}

Respond as a knowledgeable, helpful health expert who provides comprehensive, detailed answers like ChatGPT. Use clean formatting without asterisk symbols.`

    console.log('Sending request to Gemini API...')
    console.log('User message:', message)
    console.log('Context:', context)
    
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
              { text: `${systemPrompt}\n\nUser message: ${message}` }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 1500,
          presencePenalty: 0.1,
          frequencyPenalty: 0.1
        }
      })
    })

    console.log('Gemini API Response Status:', response.status)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('Gemini API Error:', response.status, errorData)
      return NextResponse.json(
        { error: `Gemini API error: ${response.status}. ${errorData.error?.message || 'Unknown error'}` },
        { status: 500 }
      )
    }

    const data = await response.json()
    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text
    console.log('Gemini API Response received:', !!candidateText)
    
    const aiResponse = candidateText || 'I apologize, but I cannot process your request at the moment. Please try again.'

    return NextResponse.json({ response: aiResponse })

  } catch (error) {
    console.error('AI Chat API Error:', error)
    return NextResponse.json(
      { error: 'Failed to process AI request' },
      { status: 500 }
    )
  }
}
