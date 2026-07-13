import axios from 'axios';

export interface AIRequestOptions {
  prompt: string;
  systemPrompt?: string;
  temperature?: number;
}

export interface AIResponse {
  text: string;
  providerUsed: 'Mistral' | 'Qwen' | 'DeepSeek' | 'MockFallback';
}

const callMockAI = async (provider: string, prompt: string, systemPrompt?: string): Promise<string> => {
  return `[Réponse simulée de ${provider}] basé sur le prompt : "${prompt}".\n\nEn tant qu'assistant pédagogique My.Perfect|Academia, je vous recommande de structurer votre code proprement, d'utiliser des variables explicites et de tester chaque fonction unitairement.`;
};

const callMistral = async (options: AIRequestOptions): Promise<string> => {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey || apiKey === 'placeholder') {
    throw new Error('Mistral API key non configurée ou placeholder');
  }

  const response = await axios.post(
    'https://api.mistral.ai/v1/chat/completions',
    {
      model: 'mistral-tiny',
      messages: [
        { role: 'system', content: options.systemPrompt || 'Tu es un tuteur en programmation web bienveillant.' },
        { role: 'user', content: options.prompt }
      ],
      temperature: options.temperature ?? 0.7
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      timeout: 8000
    }
  );

  return response.data?.choices?.[0]?.message?.content || '';
};

const callQwen = async (options: AIRequestOptions): Promise<string> => {
  const apiKey = process.env.QWEN_API_KEY;
  if (!apiKey || apiKey === 'placeholder') {
    throw new Error('Qwen API key non configurée ou placeholder');
  }

  const response = await axios.post(
    'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    {
      model: 'qwen-turbo',
      messages: [
        { role: 'system', content: options.systemPrompt || 'Tu es un tuteur en programmation web bienveillant.' },
        { role: 'user', content: options.prompt }
      ],
      temperature: options.temperature ?? 0.7
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      timeout: 8000
    }
  );

  return response.data?.choices?.[0]?.message?.content || '';
};

const callDeepSeek = async (options: AIRequestOptions): Promise<string> => {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey || apiKey === 'placeholder') {
    throw new Error('DeepSeek API key non configurée ou placeholder');
  }

  const response = await axios.post(
    'https://api.deepseek.com/v1/chat/completions',
    {
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: options.systemPrompt || 'Tu es un tuteur en programmation web bienveillant.' },
        { role: 'user', content: options.prompt }
      ],
      temperature: options.temperature ?? 0.7
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      timeout: 8000
    }
  );

  return response.data?.choices?.[0]?.message?.content || '';
};

export const getAICompletion = async (options: AIRequestOptions): Promise<AIResponse> => {
  try {
    console.log('[AI Fallback System] Tentative avec Mistral...');
    const text = await callMistral(options);
    return { text, providerUsed: 'Mistral' };
  } catch (err: any) {
    console.warn(`[AI Fallback System] Échec Mistral: ${err.message}. Basculement vers Qwen...`);
    
    try {
      const text = await callQwen(options);
      return { text, providerUsed: 'Qwen' };
    } catch (errQwen: any) {
      console.warn(`[AI Fallback System] Échec Qwen: ${errQwen.message}. Basculement vers DeepSeek...`);
      
      try {
        const text = await callDeepSeek(options);
        return { text, providerUsed: 'DeepSeek' };
      } catch (errDeepSeek: any) {
        console.warn(`[AI Fallback System] Échec de tous les providers. Utilisation du Mock de Secours.`);
        const text = await callMockAI('Mock de Secours Perfect|Academia', options.prompt, options.systemPrompt);
        return { text, providerUsed: 'MockFallback' };
      }
    }
  }
};
