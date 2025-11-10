
import React, { useState, useRef, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { askRolex, isApiKeySet } from '../services/geminiService';
import type { RolexMessage, Language } from '../types';

// Fix: Resolved TypeScript errors by explicitly typing the responses object and using Object.keys for safer iteration.
const getCannedResponse = (query: string, lang: Language): string | null => {
    const q = query.toLowerCase();
    const responses: Record<Language, Record<string, string>> = {
        en: {
            cotton: "Organic cotton farming focuses on building soil health using compost and crop rotation. It avoids synthetic pesticides, which is better for the environment and farmers' health. In our Gunjalwadi study, farmers noted improved soil texture after switching.",
            sugarcane: "For organic sugarcane, we recommend using filter press mud, a byproduct of sugar mills, as a primary fertilizer. This recycles waste and provides essential nutrients. Ratoon management is key for multi-year yields.",
            soybean: "Organic soybean cultivation relies heavily on biofertilizers like Rhizobium to fix nitrogen. This reduces the need for external fertilizers and improves soil fertility naturally. We observed a strong market demand for organic soybeans.",
            'harmful effects': "Inorganic farming leads to soil degradation, water pollution from chemical runoff, and loss of biodiversity. Pesticide residues in food are also a major health concern. Our project aims to provide a healthier, sustainable alternative."
        },
        mr: {
            cotton: "सेंद्रिय कापूस शेती कंपोस्ट आणि पीक फेरपालट वापरून जमिनीचे आरोग्य सुधारण्यावर लक्ष केंद्रित करते. यात कृत्रिम कीटकनाशके टाळली जातात, जे पर्यावरण आणि शेतकऱ्यांच्या आरोग्यासाठी चांगले आहे. आमच्या गुंजाळवाडी अभ्यासात, शेतकऱ्यांनी बदल केल्यानंतर जमिनीच्या पोतामध्ये सुधारणा झाल्याचे नमूद केले.",
            sugarcane: "सेंद्रिय उसासाठी, आम्ही प्राथमिक खत म्हणून साखर कारखान्यांचे उप-उत्पादन असलेले फिल्टर प्रेस मड वापरण्याची शिफारस करतो. यामुळे कचऱ्याचा पुनर्वापर होतो आणि आवश्यक पोषक तत्वे मिळतात. बहु-वर्षीय उत्पादनासाठी खोडवा व्यवस्थापन महत्त्वाचे आहे.",
            soybean: "सेंद्रिय सोयाबीन लागवड नायट्रोजन स्थिर करण्यासाठी रायझोबियमसारख्या जैव खतांवर मोठ्या प्रमाणावर अवलंबून असते. यामुळे बाह्य खतांची गरज कमी होते आणि जमिनीची सुपीकता नैसर्गिकरित्या सुधारते. आम्हाला सेंद्रिय सोयाबीनसाठी बाजारात मोठी मागणी असल्याचे दिसून आले.",
            'harmful effects': "अजैविक शेतीमुळे जमिनीचा ऱ्हास, रासायनिक प्रवाहामुळे होणारे जलप्रदूषण आणि जैवविवधतेचे नुकसान होते. अन्नातील कीटकनाशकांचे अवशेष देखील एक मोठी आरोग्य चिंता आहे. आमचा प्रकल्प एक आरोग्यदायी, शाश्वत पर्याय प्रदान करण्याचा उद्देश आहे."
        },
        hi: {
            cotton: "जैविक कपास की खेती खाद और फसल चक्र का उपयोग करके मिट्टी के स्वास्थ्य के निर्माण पर ध्यान केंद्रित करती है। यह सिंथेटिक कीटनाशकों से बचती है, जो पर्यावरण और किसानों के स्वास्थ्य के लिए बेहतर है। हमारे गुंजालवाड़ी अध्ययन में, किसानों ने स्विच करने के बाद मिट्टी की बनावट में सुधार देखा।",
            sugarcane: "जैविक गन्ने के लिए, हम प्राथमिक उर्वरक के रूप में चीनी मिलों के एक उप-उत्पाद, फिल्टर प्रेस मड का उपयोग करने की सलाह देते हैं। यह कचरे का पुनर्चक्रण करता है और आवश्यक पोषक तत्व प्रदान करता है। बहु-वर्षीय पैदावार के लिए पेड़ी प्रबंधन महत्वपूर्ण है।",
            soybean: "जैविक सोयाबीन की खेती नाइट्रोजन स्थिरीकरण के लिए राइजोबियम जैसे जैव उर्वरकों पर बहुत अधिक निर्भर करती है। यह बाहरी उर्वरकों की आवश्यकता को कम करता है और स्वाभाविक रूप से मिट्टी की उर्वरता में सुधार करता है। हमने जैविक सोयाबीन के लिए एक मजबूत बाजार की मांग देखी।",
            'harmful effects': "अकार्बनिक खेती से मिट्टी का क्षरण, रासायनिक अपवाह से जल प्रदूषण और जैव विविधता का नुकसान होता है। भोजन में कीटनाशकों के अवशेष भी एक प्रमुख स्वास्थ्य चिंता का विषय हैं। हमारी परियोजना का उद्देश्य एक स्वस्थ, टिकाऊ विकल्प प्रदान करना है।"
        }
    };
    
    const langResponses = responses[lang];
    for (const key of Object.keys(langResponses)) {
        if (q.includes(key)) {
            return langResponses[key];
        }
    }
    return null;
}


const AskRolexPage: React.FC = () => {
  const { t, language } = useLocalization();
  const [messages, setMessages] = useState<RolexMessage[]>([
    { id: 'initial', text: t('rolex_welcome'), sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasApiKey = isApiKeySet();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async () => {
    if (inputValue.trim() === '' || isLoading) return;

    const userMessage: RolexMessage = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Rule-based fallback check
    const cannedResponse = getCannedResponse(inputValue, language);
    let botResponseText: string;

    if (cannedResponse) {
        botResponseText = cannedResponse;
    } else if (!hasApiKey) {
        botResponseText = t('rolex_error');
    } else {
        botResponseText = await askRolex(inputValue, language);
    }
    
    const botMessage: RolexMessage = {
      id: (Date.now() + 1).toString(),
      text: botResponseText,
      sender: 'bot',
    };
    
    setTimeout(() => {
        setMessages(prev => [...prev, botMessage]);
        setIsLoading(false);
    }, 500); // Simulate typing delay
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] bg-gray-100 p-4">
      <div className="flex-1 overflow-y-auto bg-white rounded-lg shadow-inner p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-2xl p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-green-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-xs p-3 rounded-2xl bg-gray-200 text-gray-800 rounded-bl-none">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
                </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4">
        {!hasApiKey && <p className="text-center text-red-600 text-sm mb-2">{t('rolex_error')}</p>}
        <div className="flex items-center bg-white rounded-lg shadow-md p-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={t('rolex_placeholder')}
            className="flex-1 bg-transparent border-none focus:ring-0 p-2 text-gray-800"
            disabled={isLoading || !hasApiKey}
          />
          <button 
            onClick={handleSendMessage} 
            disabled={isLoading || !hasApiKey}
            className="bg-green-600 text-white rounded-lg px-6 py-2 font-semibold hover:bg-green-700 disabled:bg-gray-400 transition-colors"
          >
            {t('rolex_send')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AskRolexPage;
