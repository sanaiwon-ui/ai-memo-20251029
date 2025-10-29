import { GoogleGenAI } from '@google/genai'

// Gemini API 클라이언트 초기화
const getGeminiClient = () => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY
  
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_GEMINI_API_KEY 환경 변수가 설정되지 않았습니다.')
  }
  
  return new GoogleGenAI({ apiKey })
}

/**
 * 메모 내용을 요약합니다.
 * @param title 메모 제목
 * @param content 메모 내용
 * @returns 요약된 텍스트
 */
export async function summarizeMemo(
  title: string,
  content: string
): Promise<string> {
  try {
    const ai = getGeminiClient()
    
    const prompt = `다음 메모를 3-5문장으로 간결하게 요약해주세요. 핵심 내용을 중심으로 요약하되, 자연스러운 한국어로 작성해주세요.

제목: ${title}

내용:
${content}

요약:`

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-001',
      contents: prompt,
      config: {
        maxOutputTokens: 500,
        temperature: 0.7,
        topP: 0.9,
        topK: 40,
      },
    })

    if (!response.text) {
      throw new Error('요약 결과를 생성할 수 없습니다.')
    }

    return response.text.trim()
  } catch (error) {
    console.error('메모 요약 중 오류 발생:', error)
    
    if (error instanceof Error) {
      throw new Error(`메모 요약 실패: ${error.message}`)
    }
    
    throw new Error('메모 요약 중 알 수 없는 오류가 발생했습니다.')
  }
}

