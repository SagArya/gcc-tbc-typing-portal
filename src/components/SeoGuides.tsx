// src/components/SeoGuides.tsx
import React from "react";

export function HomeSeoGuide() {
  return (
    <section className="max-w-5xl mx-auto w-full mt-12 px-4 sm:px-6">
      <article className="glass-panel p-6 sm:p-10 rounded-3xl space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
        <header className="border-b border-slate-200 dark:border-white/[0.08] pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Complete Examination Guide • MSCE Pune
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">
            GCC-TBC परीक्षा म्हणजे काय? पात्रता, अभ्यासक्रम, गुणांकन पद्धत आणि संपूर्ण तयारी
          </h2>
        </header>

        <div className="space-y-4 text-sm sm:text-base">
          <p>
            <strong>GCC-TBC (Government Commercial Certificate - Typing Basic Course)</strong> ही
            महाराष्ट्र राज्य परीक्षा परिषद, पुणे (MSCE Pune) मार्फत आयोजित केली जाणारी अधिकृत संगणक
            टायपिंग प्रमाणपत्र परीक्षा आहे. महाराष्ट्र शासनाच्या विविध विभागांमधील लिपिक-टंकलेखक
            (Clerk-Typist), कर सहाय्यक (Tax Assistant), तलाठी, न्यायालयीन लिपिक तसेच MPSC आणि
            सरळसेवा भरतीमधील पदांसाठी हे प्रमाणपत्र अनिवार्य असते.
          </p>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            १. परीक्षेचे मुख्य प्रकार आणि वेग (WPM Categories)
          </h3>
          <p>
            GCC-TBC परीक्षा मुख्यतः मराठी, इंग्रजी आणि हिंदी भाषांमध्ये घेतली जाते. उमेदवाराच्या
            निवडीनुसार खालील वेग श्रेणी उपलब्ध आहेत:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong>मराठी टायपिंग ३० WPM व ४० WPM:</strong> या परीक्षेसाठी प्रामुख्याने{" "}
              <strong>Remington Marathi (GAIL)</strong> किंवा ISM कीबोर्ड लेआउट वापरला जातो.
            </li>
            <li>
              <strong>इंग्रजी टायपिंग ३० WPM व ४० WPM:</strong> मानक QWERTY कीबोर्डवर किमान ३०
              किंवा ४० शब्द प्रति मिनिट वेग आवश्यक असतो.
            </li>
            <li>
              <strong>विशेष उच्च वेग (५० व ६० WPM):</strong> उच्च श्रेणी लघुलेखक आणि वरिष्ठ लिपिक
              पदांसाठी विशेष परीक्षा घेतल्या जातात.
            </li>
          </ul>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            २. GCC-TBC परीक्षेचा अभ्यासक्रम आणि गुणांकन पद्धत (१०० गुण)
          </h3>
          <p>
            संगणक आधारित GCC-TBC परीक्षा एकूण <strong>१०० गुणांची</strong> असते आणि ती तीन प्रमुख
            विभागांमध्ये विभागलेली असते. उत्तीर्ण होण्यासाठी उमेदवाराला प्रत्येक विभागात स्वतंत्रपणे
            किमान ४०% गुण मिळवणे बंधनकारक आहे:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-slate-200 dark:border-white/[0.1] text-xs sm:text-sm my-2">
              <thead>
                <tr className="bg-slate-100 dark:bg-white/[0.05] text-slate-900 dark:text-slate-100">
                  <th className="p-3 border border-slate-200 dark:border-white/[0.1]">परीक्षा विभाग</th>
                  <th className="p-3 border border-slate-200 dark:border-white/[0.1]">एकूण गुण</th>
                  <th className="p-3 border border-slate-200 dark:border-white/[0.1]">उत्तीर्ण गुण</th>
                  <th className="p-3 border border-slate-200 dark:border-white/[0.1]">वेळ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">
                    विभाग अ: वस्तुनिष्ठ प्रश्न (Objective MCQ)
                  </td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">२५ गुण</td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">१० गुण</td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">२५ मिनिटे</td>
                </tr>
                <tr>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">
                    विभाग ब: ई-मेल / पत्रलेखन व स्टेटमेंट (Letter & Statement)
                  </td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">३५ गुण</td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">१४ गुण</td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">४० मिनिटे</td>
                </tr>
                <tr>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">
                    विभाग क: गती चाचणी उतारा (Speed Passage Test)
                  </td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">४० गुण</td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">१६ गुण</td>
                  <td className="p-3 border border-slate-200 dark:border-white/[0.1]">०७ मिनिटे</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            ३. घरबसल्या अचूक सराव कसा करावा?
          </h3>
          <p>
            अनेक विद्यार्थी टायपिंगचा वेग वाढवतात, परंतु लहान-सहान चुकांमुळे (काना, मात्रा, वेलांटी,
            रफार किंवा पूर्णविराम) १६ पेक्षा कमी गुण मिळून अनुत्तीर्ण होतात.{" "}
            <strong>GCC-TBC Typing Portal</strong> वर तुम्हाला प्रत्यक्ष परीक्षेप्रमाणेच ७ मिनिटांचा
            काउंटडाउन टाइमर, जुन्या परीक्षांचे अधिकृत बॅच उतारे आणि प्रत्येक शब्दाच्या अचूकतेचे विश्लेषण
            मिळते. दररोज किमान ६० ते ९० मिनिटे कीबोर्डकडे न पाहता (Touch Typing) सराव केल्यास ३० ते
            ४५ दिवसांत परीक्षा सहज उत्तीर्ण होता येते.
          </p>
        </div>
      </article>
    </section>
  );
}

export function SpeedTestSeoGuide() {
  return (
    <section className="max-w-5xl mx-auto w-full mt-12 px-4 sm:px-6">
      <article className="glass-panel p-6 sm:p-10 rounded-3xl space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
        <header className="border-b border-slate-200 dark:border-white/[0.08] pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Speed Test Rules & Evaluation
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">
            ७ मिनिटांच्या स्पीड टेस्टमध्ये चुका कशा मोजल्या जातात? Backspace नियम आणि वेग वाढवण्याच्या टिप्स
          </h2>
        </header>

        <div className="space-y-4 text-sm sm:text-base">
          <p>
            GCC-TBC टायपिंग परीक्षेत <strong>७ मिनिटांचा स्पीड पॅसेज</strong> हा सर्वात निर्णायक टप्पा
            असतो. ३० WPM परीक्षेसाठी सुमारे २१० शब्द (सुमारे १०५० की-स्ट्रोक्स) आणि ४० WPM परीक्षेसाठी
            सुमारे २८० शब्द (सुमारे १४०० की-स्ट्रोक्स) ७ मिनिटांत अचूक टाईप करणे अपेक्षित असते.
          </p>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            १. गुण वजा होण्याचे नियम (Mistake Calculation Rules)
          </h3>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong>पूर्ण चूक (Full Mistake - १ गुण वजा):</strong> एखादा शब्द पूर्णपणे चुकणे, शब्द
              गाळला जाणे (Omission), उताऱ्यात नसलेला नवीन शब्द टाईप होणे किंवा दोन शब्द एकत्र जोडले
              जाणे याला १ पूर्ण चूक मानले जाते.
            </li>
            <li>
              <strong>अर्धी चूक (Half Mistake - ०.५ गुण वजा):</strong> इंग्रजीमध्ये कॅपिटल/स्मॉल
              अक्षरांची चूक, स्पेसिंगची चूक किंवा मराठीमध्ये किरकोळ विरामचिन्ह चुकल्यास अर्धा गुण कमी
              होतो.
            </li>
            <li>
              <strong>किमान १६ गुणांची अट:</strong> एकूण ४० गुणांमधून प्रत्येक चुकीचे गुण वजा करून
              किमान १६ गुण शिल्लक राहणे आवश्यक आहे. म्हणजेच, संपूर्ण उतारा वेळेत पूर्ण केल्यास
              कमाल २४ चुकांपर्यंत उमेदवार पास होऊ शकतो, परंतु उतारा अपूर्ण राहिल्यास शिल्लक शब्दांचे गुणही
              कमी होतात.
            </li>
          </ul>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            २. परीक्षेत Backspace की वापरता येते का?
          </h3>
          <p>
            होय, GCC-TBC परीक्षेत <strong>Backspace की सुरू असते</strong>. तुम्ही टाईप करत असलेल्या
            चालू शब्दातील चूक लगेच दुरुस्त करू शकता. मात्र, वारंवार Backspace दाबल्याने तुमचा वेग
            (Net Speed) ५ ते ८ WPM ने कमी होतो. त्यामुळे एका शब्दात चूक झाल्यास ती त्वरित दुरुस्त करा,
            परंतु दोन-तीन ओळी मागे जाऊन दुरुस्ती करण्यात वेळ वाया घालवू नका.
          </p>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            ३. टायपिंग वेग आणि अचूकता वाढवण्याच्या ५ प्रभावी टिप्स
          </h3>
          <ol className="list-decimal pl-6 space-y-1.5">
            <li>
              <strong>अचूकतेला प्राधान्य द्या:</strong> सुरुवातीला वेगापेक्षा ९५% पेक्षा जास्त
              अचूकता ठेवण्यावर भर द्या; वेग आपोआप वाढतो.
            </li>
            <li>
              <strong>मराठी जोडाक्षरांचा स्वतंत्र सराव:</strong> रफार (र्), पदेन (्र), वेलांटी आणि
              Shift की वापरून येणारी अक्षरे (क्ष, ज्ञ, श्र, द्य, द्व) यांचा रोज १० मिनिटे सराव करा.
            </li>
            <li>
              <strong>वेळेचे नियोजन:</strong> ६ मिनिटे ३० सेकंदांत उतारा पूर्ण करण्याचे ध्येय ठेवा,
              जेणेकरून शेवटच्या ३० सेकंदांत शांतपणे सबमिट करता येईल.
            </li>
            <li>
              <strong>योग्य बसण्याची पद्धत:</strong> पाठीचा कणा ताठ ठेवा, मनगट कीबोर्डवर न टेकवता
              थोडे वर ठेवा आणि नजर फक्त स्क्रीनवरील शब्दांवर ठेवा.
            </li>
            <li>
              <strong>जुन्या बॅच उताऱ्यांचा सराव:</strong> परीक्षेत विचारले जाणारे उतारे प्रशासकीय,
              सामाजिक आणि शैक्षणिक विषयांवर असतात—अशाच उताऱ्यांचा नियमित सराव करा.
            </li>
          </ol>
        </div>
      </article>
    </section>
  );
}

export function LessonsSeoGuide() {
  return (
    <section className="max-w-5xl mx-auto w-full mt-12 px-4 sm:px-6">
      <article className="glass-panel p-6 sm:p-10 rounded-3xl space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
        <header className="border-b border-slate-200 dark:border-white/[0.08] pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Touch Typing Curriculum
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">
            टच टायपिंग (Touch Typing) कसे शिकावे? होम रो आणि Remington GAIL लेआउट मार्गदर्शक
          </h2>
        </header>

        <div className="space-y-4 text-sm sm:text-base">
          <p>
            कीबोर्डकडे न पाहता बोटांच्या स्मरणशक्तीच्या (Muscle Memory) आधारे जलद टायपिंग करण्याच्या
            पद्धतीला <strong>Touch Typing</strong> म्हणतात. कोणत्याही टायपिंग परीक्षेत ३० किंवा ४०
            WPM वेग गाठण्यासाठी बोटांची योग्य मांडणी शिकणे हा पाया आहे.
          </p>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            १. होम रो (Home Row) वर बोटे कशी ठेवावीत?
          </h3>
          <p>
            कीबोर्डवरील मधल्या ओळीला <strong>Home Row</strong> म्हणतात. दोन्ही हातांची बोटे नेहमी या
            ठराविक कीजवर असावीत:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong>डावा हात (Left Hand):</strong> करंगळी <code>A</code> वर, अनामिका{" "}
              <code>S</code> वर, मधले बोट <code>D</code> वर आणि तर्जनी <code>F</code> कीवर ठेवा.
            </li>
            <li>
              <strong>उजवा हात (Right Hand):</strong> करंगळी <code>;</code> वर, अनामिका{" "}
              <code>L</code> वर, मधले बोट <code>K</code> वर आणि तर्जनी <code>J</code> कीवर ठेवा.
            </li>
            <li>
              <strong>अंगठा (Thumbs):</strong> दोन्ही हातांचे अंगठे <code>Spacebar</code> वर हवेत
              ठेवा आणि उजव्या हाताच्या अंगठ्याने स्पेस द्या.
            </li>
          </ul>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
            २. ४ टप्प्यांत टायपिंग पूर्ण करण्याचे वेळापत्रक
          </h3>
          <p>
            आमच्या अभ्यासक्रमातील चार टप्पे (Tiers) खालीलप्रमाणे पूर्ण केल्यास तुम्ही शून्यातून परिपूर्ण
            टायपिस्ट बनू शकता:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong>पहिला आठवडा (Tier 1 - Row Foundation):</strong> Home Row, Top Row आणि Bottom
              Row मधील प्रत्येक अक्षराची जागा बोटांना सवय लावून द्या.
            </li>
            <li>
              <strong>दुसरा आठवडा (Tier 2 - Common Words):</strong> दैनंदिन व्यवहारात व प्रशासकीय
              कामात वारंवार येणारे लहान-मोठे शब्द न थांबता टाईप करण्याचा सराव करा.
            </li>
            <li>
              <strong>तिसरा आठवडा (Tier 3 - Shift Keys & Diacritics):</strong> मराठीतील काना,
              मात्रा, उकार, जोडाक्षरे आणि Shift की वापरून येणारी अक्षरे यांचा सराव करा.
            </li>
            <li>
              <strong>चौथा आठवडा (Tier 4 - Full Paragraphs):</strong> पूर्ण उतारे टायमर लावून टाईप
              करा आणि प्रत्येक चाचणीनंतर आपल्या चुकांचे निरीक्षण करा.
            </li>
          </ul>
        </div>
      </article>
    </section>
  );
}