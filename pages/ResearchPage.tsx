import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { Language } from '../types';

const keyPoints = {
  en: [
    "Field visits to Gunjalwadi & Sangamner — interviewed more than 10 farmers to document crop practices and adoption barriers.",
    "Conducted an awareness program at Gram Panchayat Gunjalwadi — distributed educational charts and trained farmers on composting & vermiculture.",
    "Observed crops and compared yields between conventional and organic plots (Cabbage, Cauliflower, Beetroot).",
    "Created a crop-wise fertilizer guide, season recommendations, and linked vendors for purchase.",
    "Built a revenue estimator and a multilingual AI assistant (Rolex) to help farmers get practical guidance."
  ],
  mr: [
    "गुंजाळवाडी आणि संगमनेर येथे क्षेत्र भेटी — पीक पद्धती आणि अवलंबनातील अडथळे नोंदवण्यासाठी १० पेक्षा जास्त शेतकऱ्यांच्या मुलाखती घेतल्या.",
    "ग्रामपंचायत गुंजाळवाडी येथे जागरूकता कार्यक्रम आयोजित केला — शैक्षणिक तक्ते वितरित केले आणि कंपोस्टिंग व गांडूळ खतावर शेतकऱ्यांना प्रशिक्षण दिले.",
    "पिकांचे निरीक्षण केले आणि पारंपरिक व सेंद्रिय भूखंडांमधील उत्पन्नाची तुलना केली (कोबी, फुलकोबी, बीट).",
    "पीकनिहाय खत मार्गदर्शक, हंगामी शिफारसी तयार केल्या आणि खरेदीसाठी विक्रेत्यांना जोडले.",
    "शेतकऱ्यांना व्यावहारिक मार्गदर्शन मिळविण्यात मदत करण्यासाठी महसूल अंदाजक आणि बहुभाषिक एआय सहाय्यक (रोलेक्स) तयार केला."
  ],
  hi: [
    "गुंजालवाड़ी और संगमनेर का क्षेत्र दौरा — फसल प्रथाओं और अपनाने में बाधाओं का दस्तावेजीकरण करने के लिए १० से अधिक किसानों का साक्षात्कार लिया।",
    "ग्राम पंचायत गुंजालवाड़ी में एक जागरूकता कार्यक्रम आयोजित किया — शैक्षिक चार्ट वितरित किए और किसानों को कंपोस्टिंग और वर्मीकल्चर पर प्रशिक्षित किया।",
    "फसलों का अवलोकन किया और पारंपरिक और जैविक भूखंडों के बीच पैदावार की तुलना की (पत्ता गोभी, फूलगोभी, चुकंदर)।",
    "फसल-वार उर्वरक गाइड, मौसम की सिफारिशें बनाईं, और खरीद के लिए विक्रेताओं को जोड़ा।",
    "किसानों को व्यावहारिक मार्गदर्शन प्राप्त करने में मदद करने के लिए एक राजस्व अनुमानक और एक बहुभाषी एआई सहायक (रोलेक्स) का निर्माण किया।"
  ]
};

const economicAnalysis = {
    en: "The market for organic products in Maharashtra is expanding, driven by increasing consumer awareness about health and environmental sustainability. While initial transition costs can be a barrier, organic farming offers long-term economic benefits. These include lower input costs (by eliminating expensive chemical fertilizers and pesticides), improved soil health leading to sustainable yields, and access to premium markets where organic produce often fetches a 15-30% higher price. Our models show that for crops like beetroot and tomato, the break-even point can be reached within 2-3 seasons, making it a viable long-term strategy.",
    mr: "आरोग्य आणि पर्यावरणीय स्थिरतेबद्दल वाढत्या ग्राहक जागरूकतेमुळे महाराष्ट्रातील सेंद्रिय उत्पादनांची बाजारपेठ विस्तारत आहे. सुरुवातीचा संक्रमण खर्च एक अडथळा असू शकतो, परंतु सेंद्रिय शेती दीर्घकालीन आर्थिक फायदे देते. यामध्ये कमी खर्च (महाग रासायनिक खते आणि कीटकनाशके वगळून), सुधारित मातीचे आरोग्य ज्यामुळे स्थिर उत्पन्न मिळते, आणि प्रीमियम बाजारपेठांमध्ये प्रवेश जेथे सेंद्रिय उत्पादनांना अनेकदा १५-३०% जास्त किंमत मिळते. आमचे मॉडेल दर्शविते की बीट आणि टोमॅटो सारख्या पिकांसाठी, २-३ हंगामात नफा-तोटा बरोबरीचा बिंदू गाठला जाऊ शकतो, ज्यामुळे ही एक व्यवहार्य दीर्घकालीन रणनीती बनते.",
    hi: "महाराष्ट्र में जैविक उत्पादों का बाजार स्वास्थ्य और पर्यावरणीय स्थिरता के बारे में बढ़ती उपभोक्ता जागरूकता के कारण बढ़ रहा है। जबकि प्रारंभिक संक्रमण लागत एक बाधा हो सकती है, जैविक खेती दीर्घकालिक आर्थिक लाभ प्रदान करती है। इनमें कम लागत (महंगे रासायनिक उर्वरकों और कीटनाशकों को समाप्त करके), बेहतर मिट्टी का स्वास्थ्य जिससे स्थायी पैदावार होती है, और प्रीमियम बाजारों तक पहुंच जहां जैविक उपज अक्सर 15-30% अधिक कीमत प्राप्त करती है। हमारे मॉडल दिखाते हैं कि चुकंदर और टमाटर जैसी फसलों के लिए, 2-3 सीजन के भीतर ब्रेक-ईवन पॉइंट तक पहुंचा जा सकता है, जो इसे एक व्यवहार्य दीर्घकालिक रणनीति बनाता है।"
}

const harmfulEffects = {
    en: "The overuse of inorganic chemical fertilizers and pesticides in Maharashtra has led to significant environmental and health issues. Key problems include soil degradation, where the soil loses its natural fertility and structure; water contamination, as chemical runoff pollutes rivers and groundwater, making it unsafe for consumption; and loss of biodiversity, affecting beneficial insects and microorganisms. From a health perspective, pesticide residues on food products have been linked to various chronic illnesses. Our research emphasizes that a shift to organic farming is not just an agricultural choice but a crucial step towards public health and ecological restoration.",
    mr: "महाराष्ट्रात अजैविक रासायनिक खते आणि कीटकनाशकांच्या अतिवापरामुळे महत्त्वपूर्ण पर्यावरणीय आणि आरोग्यविषयक समस्या निर्माण झाल्या आहेत. मुख्य समस्यांमध्ये जमिनीचा ऱ्हास, जिथे जमीन आपली नैसर्गिक सुपीकता आणि रचना गमावते; जल प्रदूषण, कारण रासायनिक घटक नद्या आणि भूजलात मिसळून ते पिण्यासाठी असुरक्षित बनवतात; आणि जैवविविधतेचे नुकसान, ज्यामुळे फायदेशीर कीटक आणि सूक्ष्मजीवांवर परिणाम होतो. आरोग्याच्या दृष्टिकोनातून, अन्न उत्पादनांवरील कीटकनाशकांचे अवशेष विविध दीर्घकालीन आजारांशी जोडले गेले आहेत. आमचे संशोधन यावर जोर देते की सेंद्रिय शेतीकडे वळणे हे केवळ एक कृषी निवड नसून सार्वजनिक आरोग्य आणि पर्यावरणीय पुनर्संचयनाच्या दिशेने एक महत्त्वाचे पाऊल आहे.",
    hi: "महाराष्ट्र में अकार्बनिक रासायनिक उर्वरकों और कीटनाशकों के अत्यधिक उपयोग से महत्वपूर्ण पर्यावरणीय और स्वास्थ्य संबंधी समस्याएं उत्पन्न हुई हैं। मुख्य समस्याओं में मिट्टी का क्षरण, जहां मिट्टी अपनी प्राकृतिक उर्वरता और संरचना खो देती है; जल प्रदूषण, क्योंकि रासायनिक अपवाह नदियों और भूजल को प्रदूषित करता है, जिससे यह उपभोग के लिए असुरक्षित हो जाता है; और जैव विविधता का नुकसान, जो लाभकारी कीड़ों और सूक्ष्मजीवों को प्रभावित करता है। स्वास्थ्य के दृष्टिकोण से, खाद्य उत्पादों पर कीटनाशकों के अवशेषों को विभिन्न पुरानी बीमारियों से जोड़ा गया है। हमारा शोध इस बात पर जोर देता है कि जैविक खेती की ओर बदलाव केवल एक कृषि विकल्प नहीं है, बल्कि सार्वजनिक स्वास्थ्य और पारिस्थितिक बहाली की दिशा में एक महत्वपूर्ण कदम है।"
}

const ResearchPage: React.FC = () => {
    const { t, language } = useLocalization();

    return (
        <div className="py-16 bg-[#FDFBF5]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 text-green-900">{t('research_title')}</h1>

                <section className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl mb-16">
                    <h2 className="text-3xl font-bold mb-6 text-green-800 text-center">{t('research_key_points_title')}</h2>
                    <ul className="space-y-4">
                        {keyPoints[language].map((point, index) => (
                            <li key={index} className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-green-600 mr-3 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-lg text-gray-700">{point}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <div className="grid md:grid-cols-2 gap-12">
                    <section className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-4 text-green-800">Economic Analysis</h2>
                         <p className="text-gray-700 leading-relaxed">{economicAnalysis[language]}</p>
                    </section>

                    <section className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-4 text-red-800">Harmful Effects of Inorganic Farming</h2>
                        <p className="text-gray-700 leading-relaxed">{harmfulEffects[language]}</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ResearchPage;