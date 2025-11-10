import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { Language } from '../types';

const researchTeam = ["Chaitanya Pathak", "Lupesh Pawar", "Punit Patil", "Rudra Patil", "Souarav Pure"];

const fieldVisitSummary = {
  en: `Our team conducted extensive field visits in Gunjalwadi and Sangamner, engaging directly with the local farming community. The cornerstone of our fieldwork was a comprehensive awareness program held at the Gram Panchayat in Gunjalwadi. During this event, we distributed educational charts on organic practices and provided hands-on training for composting and vermiculture. We had the privilege of interviewing over ten experienced farmers, documenting their traditional and current crop practices, and understanding the primary barriers they face in adopting organic farming methods.`,
  mr: `आमच्या टीमने गुंजाळवाडी आणि संगमनेरमध्ये व्यापक क्षेत्र भेटी दिल्या, आणि स्थानिक शेतकरी समुदायाशी थेट संवाद साधला. आमच्या क्षेत्रीय कार्याचा आधारस्तंभ गुंजाळवाडी ग्रामपंचायतीमध्ये आयोजित केलेला एक व्यापक जागरूकता कार्यक्रम होता. या कार्यक्रमादरम्यान, आम्ही सेंद्रिय पद्धतींवरील शैक्षणिक तक्ते वितरित केले आणि कंपोस्टिंग आणि गांडूळ खत निर्मितीसाठी प्रत्यक्ष प्रशिक्षण दिले. आम्हाला दहाहून अधिक अनुभवी शेतकऱ्यांच्या मुलाखती घेण्याचा बहुमान मिळाला, त्यांच्या पारंपरिक आणि सध्याच्या पीक पद्धतींची नोंद केली, आणि सेंद्रिय शेती पद्धती स्वीकारण्यामध्ये त्यांना येणाऱ्या मुख्य अडथळ्यांबद्दल समजून घेतले.`,
  hi: `हमारी टीम ने गुंजालवाड़ी और संगमनेर में व्यापक क्षेत्र दौरे किए, और स्थानीय कृषक समुदाय के साथ सीधे संवाद किया। हमारे क्षेत्रीय कार्य का मुख्य आधार गुंजालवाड़ी ग्राम पंचायत में आयोजित एक व्यापक जागरूकता कार्यक्रम था। इस कार्यक्रम के दौरान, हमने जैविक प्रथाओं पर शैक्षिक चार्ट वितरित किए और कंपोस्टिंग और वर्मीकल्चर के लिए व्यावहारिक प्रशिक्षण प्रदान किया। हमें दस से अधिक अनुभवी किसानों का साक्षात्कार करने का सौभाग्य मिला, उनकी पारंपरिक और वर्तमान फसल प्रथाओं का दस्तावेजीकरण किया, और जैविक खेती के तरीकों को अपनाने में आने वाली प्रमुख बाधाओं को समझा।`,
};

// Fix: Restructured farmerVoices to be an array of objects to avoid duplicate keys and represent a conversation.
const farmerVoices = {
  en: [
    { speaker: 'Balasaheb Raut', line: "I can't deny, the chemical fertilizers give a quick boost. The yield is good, and everyone knows what to expect." },
    { speaker: 'Tatyaram Gunjal', line: "True, Balasaheb. But at what cost? My land feels harder each year. It needs more and more chemicals just to produce the same. The expense keeps growing." },
    { speaker: 'Sushant Gunjal', line: "That is the exact reason I switched to organic two seasons ago. The first year was tough, I admit. But now, my soil is alive again, full of earthworms, and my costs for inputs have reduced drastically." },
    { speaker: 'Babasaheb Gunjal', line: "Exactly, Sushant! And the market is noticing. My organic vegetables get a better price in Sangamner. People say the taste is better. It feels good to grow food that is truly healthy for our land and our children." }
  ],
  mr: [
    { speaker: 'Balasaheb Raut', line: "मी नाकारू शकत नाही, रासायनिक खतांमुळे लवकर वाढ होते. उत्पन्न चांगले मिळते, आणि सर्वांना काय अपेक्षा करावी हे माहित असते." },
    { speaker: 'Tatyaram Gunjal', line: "खरं आहे, बाळासाहेब. पण कोणत्या किंमतीवर? माझी जमीन दरवर्षी कडक होत चालली आहे. तेवढेच उत्पादन घेण्यासाठी अधिकाधिक रसायने लागतात. खर्च वाढतच चालला आहे." },
    { speaker: 'Sushant Gunjal', line: "अगदी याच कारणामुळे मी दोन हंगामांपूर्वी सेंद्रिय शेतीकडे वळलो. पहिले वर्ष कठीण होते, मी कबूल करतो. पण आता, माझी जमीन पुन्हा जिवंत झाली आहे, गांडुळांनी भरलेली आहे, आणि माझा खतांवरील खर्च खूप कमी झाला आहे." },
    { speaker: 'Babasaheb Gunjal', line: "बरोबर, सुशांत! आणि बाजारपेठेतही याची दखल घेतली जात आहे. माझ्या सेंद्रिय भाज्यांना संगमनेरमध्ये चांगला भाव मिळतो. लोक म्हणतात चव चांगली आहे. आपल्या जमिनीसाठी आणि मुलांसाठी खरोखरच आरोग्यदायी अन्न पिकवताना छान वाटतं." }
  ],
  hi: [
    { speaker: 'Balasaheb Raut', line: "मैं इनकार नहीं कर सकता, रासायनिक उर्वरक तेजी से फसल बढ़ाते हैं। पैदावार अच्छी होती है, और सबको पता होता है कि क्या उम्मीद करनी है।" },
    { speaker: 'Tatyaram Gunjal', line: "सच है, बालासाहेब। लेकिन किस कीमत पर? मेरी ज़मीन हर साल और सख्त होती जा रही है। उतनी ही पैदावार के लिए ज़्यादा से ज़्यादा रसायनों की ज़रूरत पड़ती है। खर्चा बढ़ता ही जा रहा है।" },
    { speaker: 'Sushant Gunjal', line: "यही वजह है कि मैंने दो सीज़न पहले जैविक खेती शुरू की। पहला साल मुश्किल था, मैं मानता हूँ। लेकिन अब, मेरी मिट्टी फिर से जीवित हो गई है, केंचुओं से भरी है, और मेरी लागत बहुत कम हो गई है।" },
    { speaker: 'Babasaheb Gunjal', line: "बिल्कुल, सुशांत! और बाजार भी इस पर ध्यान दे रहा है। मेरी जैविक सब्जियों को संगमनेर में बेहतर कीमत मिलती है। लोग कहते हैं कि स्वाद बेहतर है। अपनी ज़मीन और अपने बच्चों के लिए वास्तव में स्वस्थ भोजन उगाना अच्छा लगता है।" }
  ]
};


const AboutPage: React.FC = () => {
  const { t, language } = useLocalization();

  return (
    <div className="py-16 bg-green-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-green-900">{t('about_title')}</h1>

        {/* Our Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-green-800">{t('about_team_title')}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {researchTeam.map(name => (
              <div key={name} className="bg-white shadow-md rounded-full py-2 px-6 text-green-800 font-medium">
                {name}
              </div>
            ))}
          </div>
        </section>

        {/* Field Visit Summary */}
        <section className="mb-16 bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-green-800">{t('about_field_summary_title')}</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            {fieldVisitSummary[language]}
          </p>
        </section>

        {/* Farmer Voices */}
        <section className="relative bg-cover bg-center py-20 px-4 rounded-lg shadow-xl" style={{ backgroundImage: "url('https://picsum.photos/1200/600?image=838')" }}>
          <div className="absolute inset-0 bg-green-900/70 rounded-lg"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">{t('about_farmer_voices_title')}</h2>
            {/* Fix: Updated rendering logic to iterate over the new array structure for farmer voices. */}
            <div className="bg-white/20 backdrop-blur-md p-6 rounded-lg text-white">
              {farmerVoices[language].map((turn, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <div className="border-t border-white/30 my-4"></div>}
                  <div>
                    <p className="font-bold text-yellow-300">{turn.speaker}:</p>
                    <p className="italic">"{turn.line}"</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;