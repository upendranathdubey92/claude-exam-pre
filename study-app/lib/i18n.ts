// Hindi and Hinglish renderings of the study content.
// Rule: every term of art stays in English, because the exam is written in English.
// Translating "prompt caching" costs you the recognition you need under time pressure.

export type Lang = "en" | "hi" | "hinglish";

export type L = { hi: string; hg: string };

export const LANGS: { key: Lang; label: string; hint: string }[] = [
  { key: "en", label: "English", hint: "Exam language — read this one last before the exam" },
  { key: "hi", label: "हिंदी", hint: "समझने के लिए — technical शब्द अंग्रेज़ी में ही रहेंगे" },
  { key: "hinglish", label: "Hinglish", hint: "Roman script, bolchal ki bhasha" },
];

export function pick(l: Lang, en: string, t?: L): string {
  if (l === "en" || !t) return en;
  return l === "hi" ? t.hi : t.hg;
}

export const UI: Record<string, L> = {
  "CCDV-F Prep": { hi: "CCDV-F तैयारी", hg: "CCDV-F Prep" },
  Domains: { hi: "डोमेन", hg: "Domains" },
  "Simple language": { hi: "आसान भाषा", hg: "Aasan bhasha" },
  "Full notes": { hi: "पूरे नोट्स", hg: "Poore notes" },
  "7-day plan": { hi: "7-दिन की योजना", hg: "7-din ka plan" },
  Traps: { hi: "जाल", hg: "Traps" },
  Domain: { hi: "डोमेन", hg: "Domain" },
  "of 53 items": { hi: "/ 53 प्रश्न", hg: "/ 53 items me se" },
  "position": { hi: "क्रम", hg: "position" },
  "of 8": { hi: "/ 8", hg: "/ 8" },
  "Skills, and what each is worth": {
    hi: "स्किल्स, और हर एक का वज़न",
    hg: "Skills, aur har ek ka weight",
  },
  "skills intro": {
    hi: "आधिकारिक blueprint की भाषा, और हर skill का पूरे exam में हिस्सा। प्रश्न इन्हीं descriptions से बनते हैं, इसलिए इनकी शब्दावली ध्यान से पढ़ें। यह हिस्सा जानबूझकर अंग्रेज़ी में रखा गया है — यही शब्द exam में दिखेंगे।",
    hg: "Official blueprint ki wording, aur har skill ka pure exam me hissa. Questions inhi descriptions se bante hain, isliye inki bhasha dhyan se padhiye. Ye hissa jaan-boojh kar English me rakha hai — yahi shabd exam me dikhenge.",
  },
  "The mechanism": { hi: "यह काम कैसे करता है", hg: "Ye kaam kaise karta hai" },
  "The five workflow patterns": { hi: "पाँच workflow patterns", hg: "Paanch workflow patterns" },
  "patterns intro": {
    hi: "हर scenario से pattern का नाम पहचानिए। हर diagram के नीचे का tag बताता है कि structure कौन चुनता है — वही tag दो मिलते-जुलते patterns को अलग करता है।",
    hg: "Har scenario se pattern ka naam pehchaniye. Har diagram ke neeche ka tag batata hai ki structure kaun chunta hai — wahi tag do milte-julte patterns ko alag karta hai.",
  },
  "What you have to know cold": { hi: "जो रटा हुआ होना चाहिए", hg: "Jo ratta hua hona chahiye" },
  "Drill it": { hi: "अभ्यास कीजिए", hg: "Practice kijiye" },
  "Build it, don't just read it": {
    hi: "सिर्फ़ पढ़िए मत — बनाइए",
    hg: "Sirf padhiye mat — banaiye",
  },
  "Where this sits": { hi: "यह कहाँ आता है", hg: "Ye kahan aata hai" },
  "The 7-day plan": { hi: "7-दिन की योजना", hg: "7-din ka plan" },
  "Reading language": { hi: "पढ़ने की भाषा", hg: "Padhne ki bhasha" },
  "terms note": {
    hi: "Technical शब्द हर भाषा में अंग्रेज़ी में ही रहते हैं — exam अंग्रेज़ी में है।",
    hg: "Technical shabd har bhasha me English me hi rehte hain — exam English me hai.",
  },
  false: { hi: "ग़लत", hg: "galat" },
  true: { hi: "सही", hg: "sahi" },
  careful: { hi: "सावधान", hg: "dhyan se" },
};

export function ui(l: Lang, key: string): string {
  return pick(l, key, UI[key]);
}

type DomainTr = {
  oneLiner: L;
  startWhy: L;
  mustKnow: L[];
  traps: { claim: L; truth: L }[];
  drills: { q: L; a: L }[];
  build: L[];
};

export const DOMAIN_TR: Record<string, DomainTr> = {
  // ------------------------------------------------------------------ 1
  "agents-and-workflows": {
    oneLiner: {
      hi: "control flow किसके पास है: आपके code के, या model के? इस domain की बाक़ी हर बात इसी का नतीजा है।",
      hg: "Control flow kiske paas hai: aapke code ke, ya model ke? Is domain ki baaki har baat isi ka nateeja hai.",
    },
    startWhy: {
      hi: "आकार के हिसाब से भारी है और pattern पहचानने पर टिका है — लेकिन context engineering पर निर्भर है, इसलिए domain 6 के बाद लीजिए।",
      hg: "Size ke hisaab se bhaari hai aur pattern pehchanne par tika hai — lekin context engineering par depend karta hai, isliye domain 6 ke baad lijiye.",
    },
    mustKnow: [
      {
        hi: "Workflow = model और tool calls का क्रम आपका code पहले से तय करता है। Agent = model runtime पर अगला क़दम चुनता है, और turns की गिनती तब तक पता नहीं चलती जब तक वह tools माँगना बंद न कर दे।",
        hg: "Workflow = model aur tool calls ka sequence aapka code pehle se tay karta hai. Agent = model runtime par agla step chunta hai, aur turns ki ginti tab tak pata nahi chalti jab tak wo tools maangna band na kar de.",
      },
      {
        hi: "एक classifier जो label देता है और वह label एक Python if-statement में जाता है — वह अब भी WORKFLOW है। Model ने label चुना; रास्ता आपके code ने चुना।",
        hg: "Ek classifier jo label deta hai aur wo label ek Python if-statement me jaata hai — wo ab bhi WORKFLOW hai. Model ne label chuna; raasta aapke code ne chuna.",
      },
      {
        hi: "पाँच workflow patterns: prompt chaining, routing, parallelization (sectioning या voting), orchestrator-workers, evaluator-optimizer.",
        hg: "Paanch workflow patterns: prompt chaining, routing, parallelization (sectioning ya voting), orchestrator-workers, evaluator-optimizer.",
      },
      {
        hi: "Autonomy की सीढ़ी: single call → fixed workflow → orchestrator-workers → autonomous agent. सबसे नीचे की उस पायदान से शुरू कीजिए जो ज़रूरत पूरी कर दे।",
        hg: "Autonomy ki seedhi: single call → fixed workflow → orchestrator-workers → autonomous agent. Sabse neeche wali us seedhi se shuru kijiye jo zaroorat poori kar de.",
      },
      {
        hi: "हर subagent अपनी अलग conversation में चलता है, अपने isolated context के साथ। सिर्फ़ उसका आख़िरी message parent तक लौटता है — बीच के tool calls और raw results lead तक कभी नहीं पहुँचते।",
        hg: "Har subagent apni alag conversation me chalta hai, apne isolated context ke saath. Sirf uska aakhiri message parent tak lautta hai — beech ke tool calls aur raw results lead tak kabhi nahi pahunchte.",
      },
      {
        hi: "Subagents तीन वजहों से जीतते हैं: context pollution, parallel breadth, और tool specialisation. Speed वजह नहीं है।",
        hg: "Subagents teen wajah se jeette hain: context pollution, parallel breadth, aur tool specialisation. Speed wajah nahi hai.",
      },
      {
        hi: "Multi-agent systems उसी काम के लिए single agent से 3–10 गुना ज़्यादा tokens जलाते हैं।",
        hg: "Multi-agent systems usi kaam ke liye single agent se 3–10 guna zyada tokens jalate hain.",
      },
      {
        hi: "Subagents कहाँ ठीक नहीं: जहाँ सब agents को एक ही context चाहिए, जहाँ आपस में भारी निर्भरता हो, और ज़्यादातर coding के काम में।",
        hg: "Subagents kahan theek nahi: jahan sab agents ko ek hi context chahiye, jahan aapas me bhaari dependency ho, aur zyadatar coding ke kaam me.",
      },
      {
        hi: "Agent SDK के subagents उनके tools field से सीमित होते हैं — tools: [\"Read\", \"Grep\", \"Glob\"] यानी read-only subagent.",
        hg: "Agent SDK ke subagents unke tools field se seemit hote hain — tools: [\"Read\", \"Grep\", \"Glob\"] matlab read-only subagent.",
      },
      {
        hi: "Agent बनाने से पहले चार सवाल: क्या काम सचमुच specify करना मुश्किल है, क्या नतीजा लागत के लायक़ है, क्या Claude यहाँ सक्षम है, और क्या ग़लतियाँ पकड़ी और वापस की जा सकती हैं?",
        hg: "Agent banane se pehle chaar sawaal: kya kaam sach me specify karna mushkil hai, kya nateeja cost ke layak hai, kya Claude yahan capable hai, aur kya galtiyan pakdi aur rollback ki ja sakti hain?",
      },
    ],
    traps: [
      {
        claim: {
          hi: "Orchestrator-workers और parallelization एक ही shape हैं।",
          hg: "Orchestrator-workers aur parallelization ek hi shape hain.",
        },
        truth: {
          hi: "Orchestrator-workers में subtasks model runtime पर तय करता है। Parallelization वे subtasks चलाता है जो आपने code में fix कर दिए।",
          hg: "Orchestrator-workers me subtasks model runtime par tay karta hai. Parallelization wo subtasks chalata hai jo aapne code me fix kar diye.",
        },
      },
      {
        claim: { hi: "Subagents से system तेज़ हो जाता है।", hg: "Subagents se system tez ho jaata hai." },
        truth: {
          hi: "Parallelism से गहराई बढ़ती है। कुल computation बढ़ता है, इसलिए wall-clock time अक्सर बढ़ जाता है।",
          hg: "Parallelism se gehrai badhti hai. Total computation badhta hai, isliye wall-clock time aksar badh jaata hai.",
        },
      },
      {
        claim: {
          hi: "Orchestrator देख सकता है कि उसके subagents ने क्या-क्या किया।",
          hg: "Orchestrator dekh sakta hai ki uske subagents ne kya-kya kiya.",
        },
        truth: {
          hi: "सिर्फ़ final messages लौटते हैं। बीच के tool calls subagent के अंदर ही अलग-थलग रह जाते हैं।",
          hg: "Sirf final messages lautte hain. Beech ke tool calls subagent ke andar hi alag-thalag reh jaate hain.",
        },
      },
      {
        claim: {
          hi: "अगर ख़र्च उठा सकते हैं तो agent हमेशा workflow से बेहतर करेगा।",
          hg: "Agar kharcha utha sakte hain to agent hamesha workflow se behtar karega.",
        },
        truth: {
          hi: "किसी well-defined काम में चलती हुई pipeline को agent से बदलना, predictability बेचकर वह latency और cost ख़रीदना है जिसकी काम को ज़रूरत ही नहीं।",
          hg: "Kisi well-defined kaam me chalti hui pipeline ko agent se badalna, predictability bech kar wo latency aur cost kharidna hai jiski kaam ko zaroorat hi nahi.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "तीन अलग prompts एक ही diff को अलग-अलग vulnerability classes के लिए जाँचते हैं और नतीजे जोड़ दिए जाते हैं। कौन सा pattern?",
          hg: "Teen alag prompts ek hi diff ko alag-alag vulnerability classes ke liye check karte hain aur results jod diye jaate hain. Kaunsa pattern?",
        },
        a: {
          hi: "Parallelization — sectioning. Subtasks code में fix हैं।",
          hg: "Parallelization — sectioning. Subtasks code me fix hain.",
        },
      },
      {
        q: {
          hi: "पहले copy लिखिए, फिर compliance check, फिर translate। कौन सा pattern?",
          hg: "Pehle copy likhiye, phir compliance check, phir translate. Kaunsa pattern?",
        },
        a: {
          hi: "Prompt chaining. तीन तय क्रम वाले steps, हर एक पिछले का output लेता है।",
          hg: "Prompt chaining. Teen tay kram wale steps, har ek pichhle ka output leta hai.",
        },
      },
      {
        q: {
          hi: "एक lead model खुला research सवाल पढ़ता है और तय करता है कि कितने investigators बनाने हैं और हर एक क्या देखेगा। कौन सा pattern?",
          hg: "Ek lead model khula research sawaal padhta hai aur tay karta hai ki kitne investigators banane hain aur har ek kya dekhega. Kaunsa pattern?",
        },
        a: {
          hi: "Orchestrator-workers. बँटवारा runtime पर चुना गया, code में नहीं।",
          hg: "Orchestrator-workers. Batwara runtime par chuna gaya, code me nahi.",
        },
      },
      {
        q: {
          hi: "एक मौजूदा draft → check → write pipeline पहले से quality bar पूरी कर रही है। क्या इसे agent बना देना चाहिए?",
          hg: "Ek maujooda draft → check → write pipeline pehle se quality bar poori kar rahi hai. Kya ise agent bana dena chahiye?",
        },
        a: {
          hi: "नहीं। यह predictability छोड़कर वह latency और cost लेगा जिसकी requirement माँग ही नहीं कर रही।",
          hg: "Nahi. Ye predictability chhod kar wo latency aur cost lega jiski requirement maang hi nahi kar rahi.",
        },
      },
    ],
    build: [
      {
        hi: "एक ही काम दो बार लिखिए: एक बार routing workflow की तरह, एक बार tool-use agent loop की तरह। turns, tokens और variance की तुलना कीजिए।",
        hg: "Ek hi kaam do baar likhiye: ek baar routing workflow ki tarah, ek baar tool-use agent loop ki tarah. Turns, tokens aur variance compare kijiye.",
      },
      {
        hi: "सीमित tool list वाला एक subagent जोड़िए और log कीजिए कि parent तक वापस ठीक-ठीक क्या जाता है।",
        hg: "Seemit tool list wala ek subagent jodiye aur log kijiye ki parent tak wapas theek-theek kya jaata hai.",
      },
    ],
  },

  // ------------------------------------------------------------------ 2
  "applications-and-integration": {
    oneLiner: {
      hi: "कुल scored items का एक-तिहाई। API mechanics, आम software engineering, Claude हर interface पर instructions कैसे पढ़ता है, और configuration।",
      hg: "Kul scored items ka ek-tihai. API mechanics, aam software engineering, Claude har interface par instructions kaise padhta hai, aur configuration.",
    },
    startWhy: {
      hi: "पूरे exam का एक-तिहाई। इसे दूसरे दिन शुरू कीजिए, जैसे ही token और model की बुनियाद बैठ जाए, और किसी भी domain से ज़्यादा घंटे इसी को दीजिए।",
      hg: "Pure exam ka ek-tihai. Ise doosre din shuru kijiye, jaise hi token aur model ki buniyaad baith jaye, aur kisi bhi domain se zyada ghante isi ko dijiye.",
    },
    mustKnow: [
      {
        hi: "सब कुछ POST /v1/messages से होकर जाता है। Tools, streaming, vision, thinking और structured outputs उसी एक endpoint की सुविधाएँ हैं, अलग APIs नहीं।",
        hg: "Sab kuch POST /v1/messages se hokar jaata hai. Tools, streaming, vision, thinking aur structured outputs usi ek endpoint ki features hain, alag APIs nahi.",
      },
      {
        hi: "Batch बनाम realtime यहाँ का सबसे ज़्यादा पूछा जाने वाला tradeoff है: Message Batches API बड़े asynchronous workloads को 24 घंटे की window में लगभग आधी per-token cost पर करता है। जब काम high-volume हो और latency से फ़र्क़ न पड़ता हो, यही चुनिए।",
        hg: "Batch vs realtime yahan ka sabse zyada poochha jaane wala tradeoff hai: Message Batches API bade asynchronous workloads ko 24 ghante ki window me takreeban aadhi per-token cost par karta hai. Jab kaam high-volume ho aur latency se farak na padta ho, yahi chuniye.",
      },
      {
        hi: "Batch के results किसी भी क्रम में आते हैं — उन्हें custom_id से मिलाइए, position से कभी नहीं।",
        hg: "Batch ke results kisi bhi kram me aate hain — unhe custom_id se milaiye, position se kabhi nahi.",
      },
      {
        hi: "लंबा input, लंबा output या ऊँचा max_tokens — किसी भी request को stream कीजिए; यह HTTP timeouts से बचने का तरीक़ा है, सिर्फ़ UX की पसंद नहीं।",
        hg: "Lamba input, lamba output ya uncha max_tokens — kisi bhi request ko stream kijiye; ye HTTP timeouts se bachne ka tareeka hai, sirf UX ki pasand nahi.",
      },
      {
        hi: "Error handling एक chain है, एक catch नहीं: 400 और 404 आपकी ग़लती हैं और retry नहीं होने चाहिए; 408, 409, 429 और 5xx तथा connection errors backoff के साथ retry होने चाहिए।",
        hg: "Error handling ek chain hai, ek catch nahi: 400 aur 404 aapki galti hain aur retry nahi hone chahiye; 408, 409, 429 aur 5xx tatha connection errors backoff ke saath retry hone chahiye.",
      },
      {
        hi: "Vision और documents: PDFs और images content blocks के रूप में जाते हैं; Files API से एक बार upload करके file_id से कई requests में इस्तेमाल कर सकते हैं। Citations हर document block पर अलग से चालू होती हैं।",
        hg: "Vision aur documents: PDFs aur images content blocks ke roop me jaate hain; Files API se ek baar upload karke file_id se kai requests me istemaal kar sakte hain. Citations har document block par alag se chalu hoti hain.",
      },
      {
        hi: "Structured output की जगह output_config.format है; किसी tool definition पर strict: true इस बात की गारंटी देता है कि tool input आपके schema से validate होगा।",
        hg: "Structured output ki jagah output_config.format hai; kisi tool definition par strict: true is baat ki guarantee deta hai ki tool input aapke schema se validate hoga.",
      },
      {
        hi: "Assistant prefill मौजूदा models पर हटा दिया गया है — output को structured outputs या system instructions से बाँधिए।",
        hg: "Assistant prefill maujooda models par hata diya gaya hai — output ko structured outputs ya system instructions se bandhiye.",
      },
      {
        hi: "Configuration: floating alias की जगह exact model id pin कीजिए, prompts को code के साथ version कीजिए, और जानिए कि CLAUDE.md तथा settings.json की कौन सी layer टकराव में जीतती है।",
        hg: "Configuration: floating alias ki jagah exact model id pin kijiye, prompts ko code ke saath version kijiye, aur janiye ki CLAUDE.md tatha settings.json ki kaunsi layer takraav me jeetti hai.",
      },
      {
        hi: "वही instruction Claude Code, Desktop app, claude.ai और raw API call में अलग बर्ताव करता है। जानिए कौन सा surface आपके लिए system prompts, tools और memory सँभालता है, और कौन सा यह काम आपके code पर छोड़ देता है।",
        hg: "Wahi instruction Claude Code, Desktop app, claude.ai aur raw API call me alag behave karta hai. Janiye kaunsa surface aapke liye system prompts, tools aur memory sambhalta hai, aur kaunsa ye kaam aapke code par chhod deta hai.",
      },
    ],
    traps: [
      {
        claim: {
          hi: "रात भर चलने वाले 10,000-document job की लागत घटाने के लिए सब कुछ synchronously parallel में भेज दीजिए।",
          hg: "Raat bhar chalne wale 10,000-document job ki cost ghatane ke liye sab kuch synchronously parallel me bhej dijiye.",
        },
        truth: {
          hi: "Parallel synchronous calls से per-token cost नहीं बदलती। Batches API से बदलती है, और यह काम latency-tolerant है।",
          hg: "Parallel synchronous calls se per-token cost nahi badalti. Batches API se badalti hai, aur ye kaam latency-tolerant hai.",
        },
      },
      {
        claim: {
          hi: "max_tokens घटाना एक cost strategy है।",
          hg: "max_tokens ghatana ek cost strategy hai.",
        },
        truth: {
          hi: "यह output की सीमा बाँधता है, पर बीच में काट देता है और दोबारा request करनी पड़ती है। जो batch-बनाम-realtime सवाल exam असल में पूछ रहा होता है, उसका जवाब यह नहीं है।",
          hg: "Ye output ki seema bandhta hai, par beech me kaat deta hai aur dobara request karni padti hai. Jo batch-vs-realtime sawaal exam asal me pooch raha hota hai, uska jawab ye nahi hai.",
        },
      },
      {
        claim: {
          hi: "429 और 400 दोनों backoff के साथ retry होने चाहिए।",
          hg: "429 aur 400 dono backoff ke saath retry hone chahiye.",
        },
        truth: {
          hi: "429 retry होने लायक़ है। 400 एक malformed request है — उसे retry करना सिर्फ़ rate limit जलाता है।",
          hg: "429 retry hone layak hai. 400 ek malformed request hai — use retry karna sirf rate limit jalata hai.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "10,000 documents, नतीजे सुबह तक चाहिए, लागत सबसे बड़ी चिंता है। क्या इस्तेमाल करेंगे?",
          hg: "10,000 documents, results subah tak chahiye, cost sabse badi chinta hai. Kya istemaal karenge?",
        },
        a: {
          hi: "Message Batches API — asynchronous, 24 घंटे की window, कम लागत। यह आधिकारिक guide का sample question 1 है।",
          hg: "Message Batches API — asynchronous, 24 ghante ki window, kam cost. Ye official guide ka sample question 1 hai.",
        },
      },
      {
        q: {
          hi: "आपका app एक लंबी report stream करता है और HTTP layer पर बार-बार timeout हो रहा है। पहला सुधार?",
          hg: "Aapka app ek lambi report stream karta hai aur HTTP layer par baar-baar timeout ho raha hai. Pehla sudhaar?",
        },
        a: {
          hi: "एक non-streaming request की जगह ऊँचे max_tokens के साथ streaming इस्तेमाल कीजिए।",
          hg: "Ek non-streaming request ki jagah unche max_tokens ke saath streaming istemaal kijiye.",
        },
      },
      {
        q: {
          hi: "Batch results को custom_id से क्यों मिलाना चाहिए?",
          hg: "Batch results ko custom_id se kyun milana chahiye?",
        },
        a: {
          hi: "नतीजे मनमाने क्रम में लौटते हैं; position से मिलाने पर जवाब चुपचाप ग़लत request से जुड़ जाते हैं।",
          hg: "Results manmane kram me lautte hain; position se milane par jawab chupchap galat request se jud jaate hain.",
        },
      },
    ],
    build: [
      {
        hi: "एक CLI जो Messages API को streaming, असली tool loop और 429 तथा 5xx के typed error handling के साथ call करे।",
        hg: "Ek CLI jo Messages API ko streaming, asli tool loop aur 429 tatha 5xx ke typed error handling ke saath call kare.",
      },
      {
        hi: "वही workload Batches API से भेजिए, और results को custom_id से मिलाइए।",
        hg: "Wahi workload Batches API se bhejiye, aur results ko custom_id se milaiye.",
      },
      {
        hi: "Files API से एक file upload करके उसे दो requests में दोबारा इस्तेमाल कीजिए।",
        hg: "Files API se ek file upload karke use do requests me dobara istemaal kijiye.",
      },
    ],
  },

  // ------------------------------------------------------------------ 3
  "claude-code": {
    oneLiner: {
      hi: "दो प्रश्न। components, CLAUDE.md की hierarchy और non-interactive modes जान लीजिए।",
      hg: "Do questions. Components, CLAUDE.md ki hierarchy aur non-interactive modes jaan lijiye.",
    },
    startWhy: {
      hi: "दो प्रश्न। हफ़्ते के आख़िर में एक focused skim काफ़ी है, ख़ासकर अगर आप इसे रोज़ इस्तेमाल करते हैं।",
      hg: "Do questions. Hafte ke aakhir me ek focused skim kaafi hai, khaaskar agar aap ise roz istemaal karte hain.",
    },
    mustKnow: [
      {
        hi: "देखते ही नाम लेने लायक़ पाँच components: Rules, Skills, Commands, Agents, Agent Memory.",
        hg: "Dekhte hi naam lene layak paanch components: Rules, Skills, Commands, Agents, Agent Memory.",
      },
      {
        hi: "CLAUDE.md के चार scopes, lesson की अपनी भाषा में: managed policy, user (~/.claude/CLAUDE.md), project (./CLAUDE.md या ./.claude/CLAUDE.md), और local (./CLAUDE.local.md, gitignore में)। चारों मिलकर बनते हैं; conflict में ज़्यादा specific वाला जीतता है।",
        hg: "CLAUDE.md ke chaar scopes, lesson ki apni bhasha me: managed policy, user (~/.claude/CLAUDE.md), project (./CLAUDE.md ya ./.claude/CLAUDE.md), aur local (./CLAUDE.local.md, gitignore me). Chaaron milkar bante hain; conflict me zyada specific wala jeetta hai.",
      },
      {
        hi: "@imports से context नहीं बचता — imported फ़ाइलें भी launch पर ही load होती हैं। Context बचाने का तरीक़ा है .claude/rules/ में `paths` glob वाले path-scoped rules।",
        hg: "@imports se context nahi bachta — imported files bhi launch par hi load hoti hain. Context bachane ka tareeka hai .claude/rules/ me `paths` glob wale path-scoped rules.",
      },
      {
        hi: "Auto memory Claude लिखता है, आप नहीं। Session शुरू होते समय MEMORY.md की सिर्फ़ पहली 200 lines या 25KB load होती हैं; topic files ज़रूरत पड़ने पर। Types: user, feedback, project, reference.",
        hg: "Auto memory Claude likhta hai, aap nahi. Session shuru hote waqt MEMORY.md ki sirf pehli 200 lines ya 25KB load hoti hain; topic files zaroorat padne par. Types: user, feedback, project, reference.",
      },
      {
        hi: "settings.json की precedence, सबसे ऊपर से: managed settings → --settings → .claude/settings.local.json → .claude/settings.json → ~/.claude/settings.json। Managed key को कुछ भी नहीं हरा सकता।",
        hg: "settings.json ki precedence, sabse upar se: managed settings → --settings → .claude/settings.local.json → .claude/settings.json → ~/.claude/settings.json. Managed key ko kuch bhi nahi haraa sakta.",
      },
      {
        hi: "permissions.deny auto-mode classifier से पहले जाँचा जाता है और classifier उसे पलट नहीं सकता; permissions.ask हमेशा पूछता है। Project settings किसी terminal session को auto या bypassPermissions में शुरू नहीं कर सकतीं।",
        hg: "permissions.deny auto-mode classifier se pehle check hota hai aur classifier use palat nahi sakta; permissions.ask hamesha poochta hai. Project settings kisi terminal session ko auto ya bypassPermissions me shuru nahi kar sakti.",
      },
      {
        hi: "settings.json में permissions, environment variables, hooks और status line होते हैं; यह भी user बनाम project layer में बँटता है।",
        hg: "settings.json me permissions, environment variables, hooks aur status line hote hain; ye bhi user vs project layer me bantta hai.",
      },
      {
        hi: "Headless mode (claude -p) CI और scripting के लिए है; streaming mode एक final blob की जगह events भेजता है।",
        hg: "Headless mode (claude -p) CI aur scripting ke liye hai; streaming mode ek final blob ki jagah events bhejta hai.",
      },
      {
        hi: "Custom slash commands markdown फ़ाइलें हैं; Skills पैक किए हुए instruction sets हैं जिन्हें model ज़रूरत पड़ने पर load करता है।",
        hg: "Custom slash commands markdown files hain; Skills pack kiye hue instruction sets hain jinhe model zaroorat padne par load karta hai.",
      },
      {
        hi: "Repository initialization (/init) एक CLAUDE.md लिखता है जो codebase का वर्णन करता है — वह configuration है, इंसानों के लिए documentation नहीं।",
        hg: "Repository initialization (/init) ek CLAUDE.md likhta hai jo codebase ka varnan karta hai — wo configuration hai, insaano ke liye documentation nahi.",
      },
      {
        hi: "Subagents अपनी tool list और system prompt के साथ परिभाषित होते हैं — यहीं यह domain, domain 1 से जुड़ता है।",
        hg: "Subagents apni tool list aur system prompt ke saath define hote hain — yahin ye domain, domain 1 se judta hai.",
      },
    ],
    traps: [
      {
        claim: {
          hi: "CLAUDE.md और settings.json एक ही काम करते हैं।",
          hg: "CLAUDE.md aur settings.json ek hi kaam karte hain.",
        },
        truth: {
          hi: "CLAUDE.md model के लिए instruction context है। settings.json harness की configuration है — permissions, hooks, env. अपने आप होने वाला व्यवहार hooks में जाता है, गद्य में नहीं।",
          hg: "CLAUDE.md model ke liye instruction context hai. settings.json harness ki configuration hai — permissions, hooks, env. Apne aap hone wala behaviour hooks me jaata hai, likhe hue text me nahi.",
        },
      },
      {
        claim: {
          hi: "Project का CLAUDE.md, user वाले को बदल देता है।",
          hg: "Project ka CLAUDE.md, user wale ko badal deta hai.",
        },
        truth: {
          hi: "वे जुड़ते हैं। टकराव में ज़्यादा specific फ़ाइल जीतती है; बाक़ी मिटती नहीं।",
          hg: "Wo judte hain. Takraav me zyada specific file jeetti hai; baaki mitti nahi.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "आप चाहते हैं कि हर Bash call से पहले एक जाँच अपने आप चले। वह कहाँ जाएगी?",
          hg: "Aap chahte hain ki har Bash call se pehle ek check apne aap chale. Wo kahan jayegi?",
        },
        a: {
          hi: "settings.json में एक PreToolUse hook. Hooks harness चलाता है; CLAUDE.md में लिखा गद्य सिर्फ़ सलाह है।",
          hg: "settings.json me ek PreToolUse hook. Hooks harness chalata hai; CLAUDE.md me likha text sirf salaah hai.",
        },
      },
      {
        q: {
          hi: "CI के अंदर Claude Code चलाने के लिए कौन सा mode इस्तेमाल करेंगे?",
          hg: "CI ke andar Claude Code chalane ke liye kaunsa mode istemaal karenge?",
        },
        a: {
          hi: "Headless mode, parseable stream में output के साथ।",
          hg: "Headless mode, parseable stream me output ke saath.",
        },
      },
    ],
    build: [
      {
        hi: "एक throwaway repo में एक custom slash command और एक hook लिखिए, और hook को चलते हुए देखिए।",
        hg: "Ek throwaway repo me ek custom slash command aur ek hook likhiye, aur hook ko chalte hue dekhiye.",
      },
    ],
  },

  // ------------------------------------------------------------------ 4
  "eval-testing-and-debugging": {
    oneLiner: {
      hi: "एक प्रश्न। पूरा domain इसी पर सिमट जाता है: यह ख़राबी integration layer में है या model के output में?",
      hg: "Ek question. Pura domain isi par simat jaata hai: ye kharabi integration layer me hai ya model ke output me?",
    },
    startWhy: {
      hi: "एक प्रश्न। सबसे आख़िर में। isolation वाला सवाल सीखिए और आगे बढ़ जाइए।",
      hg: "Ek question. Sabse aakhir me. Isolation wala sawaal seekhiye aur aage badh jaiye.",
    },
    mustKnow: [
      {
        hi: "पहले अलग कीजिए: HTTP status, malformed request या parsing exception — ये integration-layer की ख़राबी हैं। सही बना हुआ response पर ग़लत content — यह model-output की ख़राबी है। दोनों के इलाज बिलकुल अलग हैं।",
        hg: "Pehle alag kijiye: HTTP status, malformed request ya parsing exception — ye integration-layer ki kharabi hain. Sahi bana hua response par galat content — ye model-output ki kharabi hai. Dono ke ilaaj bilkul alag hain.",
      },
      {
        hi: "Recovery strategy को error class से मिलाइए: 429 और 5xx के लिए backoff के साथ retry, 400 के लिए ठीक करके दोबारा भेजना, 401/403 पर साफ़ fail करना, लगातार overload पर fallback या degrade।",
        hg: "Recovery strategy ko error class se milaiye: 429 aur 5xx ke liye backoff ke saath retry, 400 ke liye theek karke dobara bhejna, 401/403 par saaf fail karna, lagatar overload par fallback ya degrade.",
      },
      {
        hi: "Trace analysis का मतलब है पूरा turn sequence पढ़ना — कौन सा tool किस input से call हुआ, क्या वापस आया, model ने आगे क्या किया — सिर्फ़ आख़िरी जवाब नहीं।",
        hg: "Trace analysis ka matlab hai pura turn sequence padhna — kaunsa tool kis input se call hua, kya wapas aaya, model ne aage kya kiya — sirf aakhiri jawab nahi.",
      },
      {
        hi: "Eval यानी तय inputs का एक set जिनके expected outputs पता हों, जिसे बदलाव से पहले और बाद में चलाया जाए। इसके बिना prompt में किया गया कोई भी बदलाव अंदाज़ा है।",
        hg: "Eval matlab tay inputs ka ek set jinke expected outputs pata hon, jise badlav se pehle aur baad me chalaya jaye. Iske bina prompt me kiya gaya koi bhi badlav andaza hai.",
      },
      {
        hi: "Structured output को बचाव के साथ validate कीजिए; आत्मविश्वास से भरा, सही बना हुआ जवाब भी ग़लत हो सकता है।",
        hg: "Structured output ko bachaav ke saath validate kijiye; confidence se bhara, sahi bana hua jawab bhi galat ho sakta hai.",
      },
    ],
    traps: [
      {
        claim: {
          hi: "Model ने ख़राब जवाब दिया, तो इलाज है बेहतर model।",
          hg: "Model ne kharab jawab diya, to ilaaj hai behtar model.",
        },
        truth: {
          hi: "पहले अलग कीजिए। ज़्यादातर ख़राब जवाब किसी malformed tool result, कटे हुए context, या ऐसे instruction तक जाते हैं जो integration layer ने असल में भेजा ही नहीं।",
          hg: "Pehle alag kijiye. Zyadatar kharab jawab kisi malformed tool result, kate hue context, ya aise instruction tak jaate hain jo integration layer ne asal me bheja hi nahi.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "आपका agent भरोसेमंद दिखने वाले पर ग़लत आँकड़े लौटाता है। Tool ने HTTP 200 दिया था। पहले कहाँ देखेंगे?",
          hg: "Aapka agent bharosemand dikhne wale par galat aankde lautata hai. Tool ne HTTP 200 diya tha. Pehle kahan dekhenge?",
        },
        a: {
          hi: "Trace में — ख़ासकर यह कि tool ने असल में क्या लौटाया और वह model तक सही-सलामत पहुँचा या नहीं। Model से पहले integration।",
          hg: "Trace me — khaaskar ye ki tool ne asal me kya lautaya aur wo model tak sahi-salaamat pahuncha ya nahi. Model se pehle integration.",
        },
      },
    ],
    build: [
      {
        hi: "दस eval cases expected outputs के साथ, एक prompt बदलाव से पहले और बाद में चलाइए।",
        hg: "Das eval cases expected outputs ke saath, ek prompt badlav se pehle aur baad me chalaiye.",
      },
    ],
  },

  // ------------------------------------------------------------------ 5
  "model-selection-and-optimization": {
    oneLiner: {
      hi: "वज़न में दूसरा सबसे भारी domain, और सबसे बुनियादी: tokens, context, tiers, thinking, caching, cost.",
      hg: "Weight me doosra sabse bhaari domain, aur sabse buniyadi: tokens, context, tiers, thinking, caching, cost.",
    },
    startWhy: {
      hi: "यहीं से शुरू कीजिए। LLM Fundamentals और Technical Fundamentals (दोनों मिलाकर 11.3%) वह शब्दावली हैं जिनमें बाक़ी हर domain के प्रश्न लिखे गए हैं।",
      hg: "Yahin se shuru kijiye. LLM Fundamentals aur Technical Fundamentals (dono milakar 11.3%) wo shabdawali hain jinme baaki har domain ke questions likhe gaye hain.",
    },
    mustKnow: [
      {
        hi: "तीन tiers, एक फ़ैसला: सबसे कठिन reasoning और लंबे agentic काम के लिए Opus, संतुलित default के लिए Sonnet, ज़्यादा volume वाले, latency-sensitive या आसान काम के लिए Haiku. क्षमता के साथ क़ीमत बढ़ती है; latency भी।",
        hg: "Teen tiers, ek faisla: sabse kathin reasoning aur lambe agentic kaam ke liye Opus, santulit default ke liye Sonnet, zyada volume wale, latency-sensitive ya aasaan kaam ke liye Haiku. Capability ke saath keemat badhti hai; latency bhi.",
      },
      {
        hi: "हर tier पर output tokens, input tokens से कई गुना महँगे होते हैं। बिल आमतौर पर लंबे outputs से बिगड़ता है, लंबे prompts से नहीं।",
        hg: "Har tier par output tokens, input tokens se kai guna mehenge hote hain. Bill aam taur par lambe outputs se bigadta hai, lambe prompts se nahi.",
      },
      {
        hi: "Adaptive thinking (thinking: {type: \"adaptive\"}) मौजूदा models पर पुराने fixed budget_tokens की जगह ले चुका है; गहराई अब token budget के बजाय output_config.effort से तय होती है।",
        hg: "Adaptive thinking (thinking: {type: \"adaptive\"}) maujooda models par purane fixed budget_tokens ki jagah le chuka hai; gehrai ab token budget ke bajaye output_config.effort se tay hoti hai.",
      },
      {
        hi: "Effort levels एक ही model के भीतर गहराई और ख़र्च का सौदा करते हैं। Tier गिराने से पहले सक्षम model को कम effort पर आज़माइए — और याद रखिए caches model-scoped होते हैं, इसलिए कई models का cascade cache का फ़ायदा गँवा देता है।",
        hg: "Effort levels ek hi model ke andar gehrai aur kharche ka sauda karte hain. Tier girane se pehle capable model ko kam effort par aazmaiye — aur yaad rakhiye caches model-scoped hote hain, isliye kai models ka cascade cache ka fayda ganwa deta hai.",
      },
      {
        hi: "Prompt caching एक prefix match है। Render का क्रम है tools → system → messages; एक byte भी बदला तो उसके बाद का सब कुछ invalid हो जाता है। स्थिर सामग्री पहले रखिए और बदलने वाली (timestamps, per-request ids) आख़िर में।",
        hg: "Prompt caching ek prefix match hai. Render ka kram hai tools → system → messages; ek byte bhi badla to uske baad ka sab kuch invalid ho jaata hai. Sthir content pehle rakhiye aur badalne wala (timestamps, per-request ids) aakhir me.",
      },
      {
        hi: "Caching की पुष्टि usage.cache_read_input_tokens से कीजिए। अगर बार-बार की requests पर यह शून्य है, तो prefix में कुछ बदल रहा है — कोई now() call, बिना sort किया JSON, या बदलती tool list.",
        hg: "Caching ki pushti usage.cache_read_input_tokens se kijiye. Agar baar-baar ki requests par ye zero hai, to prefix me kuch badal raha hai — koi now() call, bina sort kiya JSON, ya badalti tool list.",
      },
      {
        hi: "Non-determinism default है: वही prompt अलग output दे सकता है। आगे की हर चीज़ को यह सहना होगा — इसीलिए defensive parsing domain 6 में है।",
        hg: "Non-determinism default hai: wahi prompt alag output de sakta hai. Aage ki har cheez ko ye sehna hoga — isiliye defensive parsing domain 6 me hai.",
      },
      {
        hi: "Exact model ids pin कीजिए। नए model releases व्यवहार बदल देते हैं, और floating alias चुपचाप आपके app को उन पर खिसका देता है।",
        hg: "Exact model ids pin kijiye. Naye model releases behaviour badal dete hain, aur floating alias chupchap aapke app ko un par khiska deta hai.",
      },
    ],
    traps: [
      {
        claim: {
          hi: "लागत घटाने के लिए सबसे छोटे model पर चले जाइए।",
          hg: "Cost ghatane ke liye sabse chhote model par chale jaiye.",
        },
        truth: {
          hi: "सिर्फ़ मुफ़्त वाली जीतों के बाद। पहले caching, prompt की सफ़ाई, छोटे outputs और batch आते हैं; ऐसा downgrade जिसे काम पूरा करने के लिए ज़्यादा retries चाहिए, सस्ता नहीं है।",
          hg: "Sirf muft wali jeeton ke baad. Pehle caching, prompt ki safai, chhote outputs aur batch aate hain; aisa downgrade jise kaam pura karne ke liye zyada retries chahiye, sasta nahi hai.",
        },
      },
      {
        claim: {
          hi: "Caching चालू है, इसलिए बार-बार की calls सस्ती हैं।",
          hg: "Caching chalu hai, isliye baar-baar ki calls sasti hain.",
        },
        truth: {
          hi: "सिर्फ़ तभी जब prefix byte-दर-byte एक जैसा हो। System prompt में एक timestamp चुपचाप पूरे cache को बंद कर देता है।",
          hg: "Sirf tabhi jab prefix byte-dar-byte ek jaisa ho. System prompt me ek timestamp chupchap pure cache ko band kar deta hai.",
        },
      },
      {
        claim: {
          hi: "ऊँचा temperature model को ज़्यादा सुरक्षित या उपयोगी रूप से कम अनुमानित बनाता है।",
          hg: "Uncha temperature model ko zyada surakshit ya useful tareeke se kam predictable banata hai.",
        },
        truth: {
          hi: "Sampling parameters randomness तय करते हैं, safety नहीं। किसी security प्रश्न का जवाब ये कभी नहीं होते।",
          hg: "Sampling parameters randomness tay karte hain, safety nahi. Kisi security question ka jawab ye kabhi nahi hote.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "एक classification endpoint रोज़ 20 लाख requests 300ms के बजट में सँभालता है। कौन सा tier?",
          hg: "Ek classification endpoint roz 20 lakh requests 300ms ke budget me sambhalta hai. Kaunsa tier?",
        },
        a: {
          hi: "Haiku. काम आसान है, volume और latency हावी हैं; ज़्यादा capability का headroom बर्बाद ख़र्च है।",
          hg: "Haiku. Kaam aasaan hai, volume aur latency haavi hain; zyada capability ka headroom barbaad kharcha hai.",
        },
      },
      {
        q: {
          hi: "एक जैसे सवालों के बावजूद आपका cache_read_input_tokens हमेशा 0 है। तीन संभावित कारण बताइए।",
          hg: "Ek jaise sawaalon ke bawajood aapka cache_read_input_tokens hamesha 0 hai. Teen sambhavit kaaran bataiye.",
        },
        a: {
          hi: "Prompt में शुरू में कोई timestamp या request id, एक non-deterministic tool list, या system block में बिना sort किया JSON.",
          hg: "Prompt me shuru me koi timestamp ya request id, ek non-deterministic tool list, ya system block me bina sort kiya JSON.",
        },
      },
      {
        q: {
          hi: "लागत बहुत ज़्यादा है। Models बदलने से पहले पहला लीवर क्या है?",
          hg: "Cost bahut zyada hai. Models badalne se pehle pehla lever kya hai?",
        },
        a: {
          hi: "Prompt caching, फिर input और output tokens की सफ़ाई, फिर latency-tolerant traffic के लिए batch.",
          hg: "Prompt caching, phir input aur output tokens ki safai, phir latency-tolerant traffic ke liye batch.",
        },
      },
    ],
    build: [
      {
        hi: "एक ही prompt को दो effort levels पर चलाइए और tokens, latency तथा quality दर्ज कीजिए।",
        hg: "Ek hi prompt ko do effort levels par chalaiye aur tokens, latency tatha quality note kijiye.",
      },
      {
        hi: "एक cache breakpoint जोड़िए और usage.cache_read_input_tokens से hit साबित कीजिए।",
        hg: "Ek cache breakpoint jodiye aur usage.cache_read_input_tokens se hit saabit kijiye.",
      },
    ],
  },

  // ------------------------------------------------------------------ 6
  "prompt-and-context-engineering": {
    oneLiner: {
      hi: "Instruction लिखना, और context window को उसके नीचे से सड़ने न देना।",
      hg: "Instruction likhna, aur context window ko uske neeche se sadne na dena.",
    },
    startWhy: {
      hi: "इसे तीसरे नंबर पर लीजिए: context isolation और compaction वही concepts हैं जिन पर domain 1 के subagent प्रश्न खड़े हैं।",
      hg: "Ise teesre number par lijiye: context isolation aur compaction wahi concepts hain jin par domain 1 ke subagent questions khade hain.",
    },
    mustKnow: [
      {
        hi: "System prompt में role, नियम और स्थिर instructions जाते हैं। User messages में काम और data जाता है। टिकाऊ नियमों को user turn में रखना cacheable prefix बर्बाद करता है और उन्हें कमज़ोर करता है।",
        hg: "System prompt me role, niyam aur sthir instructions jaate hain. User messages me kaam aur data jaata hai. Tikau niyamon ko user turn me rakhna cacheable prefix barbaad karta hai aur unhe kamzor karta hai.",
      },
      {
        hi: "Few-shot examples तब काम करते हैं जब वे output की shape दिखाएँ; तीन अच्छे examples, format बताने वाले एक पैराग्राफ़ से बेहतर हैं।",
        hg: "Few-shot examples tab kaam karte hain jab wo output ki shape dikhayein; teen achhe examples, format batane wale ek paragraph se behtar hain.",
      },
      {
        hi: "भरते हुए context window के तीन अलग इलाज, और exam पूछता है कि कौन सा लागू होता है: tool output prune कीजिए, history को compact (summarise) कीजिए, या काम को subagent में isolate कीजिए ताकि कच्चा माल main window में घुसे ही नहीं।",
        hg: "Bharte hue context window ke teen alag ilaaj, aur exam poochta hai ki kaunsa laagu hota hai: tool output prune kijiye, history ko compact (summarise) kijiye, ya kaam ko subagent me isolate kijiye taaki kaccha maal main window me ghuse hi nahi.",
      },
      {
        hi: "Context editing पुराने tool results हटाता है। Compaction history का सार बनाता है। ये अलग तंत्र हैं जिनकी ख़राबियाँ भी अलग हैं — इन शब्दों को आपस में बदलकर मत इस्तेमाल कीजिए।",
        hg: "Context editing purane tool results hatata hai. Compaction history ka saar banata hai. Ye alag mechanism hain jinki kharabiyan bhi alag hain — in shabdon ko aapas me badal kar mat istemaal kijiye.",
      },
      {
        hi: "Context drift यानी लंबी बातचीत में instructions का धीरे-धीरे फीका पड़ना; इलाज दोबारा ground करना है, लंबा prompt नहीं।",
        hg: "Context drift matlab lambi baatcheet me instructions ka dheere-dheere feeka padna; ilaaj dobara ground karna hai, lamba prompt nahi.",
      },
      {
        hi: "Structured output: format को विनम्र गद्य से माँगने के बजाय API स्तर पर बाँधिए, और फिर भी जो आए उसे validate कीजिए।",
        hg: "Structured output: format ko vinamra text se maangne ke bajaye API level par bandhiye, aur phir bhi jo aaye use validate kijiye.",
      },
      {
        hi: "Defensive parsing का मतलब है यह कभी न मानना कि JSON सही है, fields मौजूद हैं, या आत्मविश्वासी जवाब सही है।",
        hg: "Defensive parsing ka matlab hai ye kabhi na maanna ki JSON sahi hai, fields maujood hain, ya confident jawab sahi hai.",
      },
      {
        hi: "Prompt तक पहुँचने वाले input को sanitise कीजिए — यहीं यह domain security को सौंप देता है।",
        hg: "Prompt tak pahunchne wale input ko sanitise kijiye — yahin ye domain security ko saunp deta hai.",
      },
    ],
    traps: [
      {
        claim: {
          hi: "Context window भर गया है, तो बड़ी window वाला model ले लीजिए।",
          hg: "Context window bhar gaya hai, to badi window wala model le lijiye.",
        },
        truth: {
          hi: "बड़ी window समस्या टालती है और लागत बढ़ाती है। Pruning, compaction और subagent isolation उसे हल करते हैं।",
          hg: "Badi window samasya taalti hai aur cost badhati hai. Pruning, compaction aur subagent isolation use hal karte hain.",
        },
      },
      {
        claim: {
          hi: "Output आमतौर पर सही JSON होता है, इसलिए सीधे parse कर लीजिए।",
          hg: "Output aam taur par sahi JSON hota hai, isliye seedha parse kar lijiye.",
        },
        truth: {
          hi: "Format को API स्तर पर बाँधिए और फिर भी बचाव के साथ parse कीजिए। Models non-deterministic होते हैं।",
          hg: "Format ko API level par bandhiye aur phir bhi bachaav ke saath parse kijiye. Models non-deterministic hote hain.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "एक लंबा चलने वाला agent 40 turns के बाद अपने system नियम नज़रअंदाज़ करने लगता है। ख़राबी का नाम और एक इलाज बताइए।",
          hg: "Ek lamba chalne wala agent 40 turns ke baad apne system niyam nazarandaaz karne lagta hai. Kharabi ka naam aur ek ilaaj bataiye.",
        },
        a: {
          hi: "Context drift. System prompt लंबा करने के बजाय हर turn पर reminder या compaction से दोबारा ground कीजिए।",
          hg: "Context drift. System prompt lamba karne ke bajaye har turn par reminder ya compaction se dobara ground kijiye.",
        },
      },
      {
        q: {
          hi: "एक research subagent main loop में 30,000 tokens के कच्चे search results लौटा देता है। कौन सी तकनीक लागू होती है?",
          hg: "Ek research subagent main loop me 30,000 tokens ke kacche search results lauta deta hai. Kaunsi technique laagu hoti hai?",
        },
        a: {
          hi: "Context isolation — subagent को सार लौटाना चाहिए; कच्चा output parent की window में कभी नहीं घुसना चाहिए।",
          hg: "Context isolation — subagent ko saar lautana chahiye; kaccha output parent ki window me kabhi nahi ghusna chahiye.",
        },
      },
    ],
    build: [
      {
        hi: "एक prompt लीजिए, उसके नियम user turn से system prompt में ले जाइए, और cache hit का फ़र्क़ नापिए।",
        hg: "Ek prompt lijiye, uske niyam user turn se system prompt me le jaiye, aur cache hit ka farak naapiye.",
      },
    ],
  },

  // ------------------------------------------------------------------ 7
  "security-and-safety": {
    oneLiner: {
      hi: "एक सिद्धांत ज़्यादातर को ढँक लेता है: अविश्वसनीय content data है, instructions कभी नहीं, और guardrail prompt के बाहर लागू होना चाहिए।",
      hg: "Ek principle zyadatar ko dhank leta hai: untrusted content data hai, instructions kabhi nahi, aur guardrail prompt ke bahar enforce hona chahiye.",
    },
    startWhy: {
      hi: "छोटा पर बहुत स्कोर करने लायक़ — प्रश्न एक ही सिद्धांत पर चलते हैं, और prompt-injection वाले सवालों का सही जवाब पहचाना जा सकता है।",
      hg: "Chhota par bahut score karne layak — questions ek hi principle par chalte hain, aur prompt-injection wale sawaalon ka sahi jawab pehchana ja sakta hai.",
    },
    mustKnow: [
      {
        hi: "Prompt injection से बचाव, exam के अपने शब्दों में: retrieved content को अविश्वसनीय input मानिए, उसे भरोसेमंद instructions से अलग रखिए, और guardrails या hooks लगाइए ताकि घुसाए गए instructions संवेदनशील कार्रवाई न करवा सकें।",
        hg: "Prompt injection se bachaav, exam ke apne shabdon me: retrieved content ko untrusted input maniye, use bharosemand instructions se alag rakhiye, aur guardrails ya hooks lagaiye taaki ghusaye gaye instructions sensitive action na karwa sakein.",
      },
      {
        hi: "System prompt में एक वाक्य के रूप में लिखा guardrail लागू करने योग्य नियंत्रण नहीं है। लागू करना code में होता है — एक hook, एक allow-list, एक approval gate.",
        hg: "System prompt me ek vaakya ke roop me likha guardrail enforce karne yogya control nahi hai. Enforce karna code me hota hai — ek hook, ek allow-list, ek approval gate.",
      },
      {
        hi: "Least privilege tools पर लागू होता है: जिस agent को सिर्फ़ पढ़ना है, उसके पास लिखने या मिटाने वाला tool नहीं होना चाहिए।",
        hg: "Least privilege tools par laagu hota hai: jis agent ko sirf padhna hai, uske paas likhne ya mitane wala tool nahi hona chahiye.",
      },
      {
        hi: "Guardrails को परतों में लगाइए — input filtering, tool permissions, output checks — ताकि एक bypass से सब कुछ न खुल जाए।",
        hg: "Guardrails ko parton me lagaiye — input filtering, tool permissions, output checks — taaki ek bypass se sab kuch na khul jaye.",
      },
      {
        hi: "Secrets कभी prompts या context में मत डालिए। Credentials execution environment में रखिए, call के समय डालिए, और बदलते रहिए।",
        hg: "Secrets kabhi prompts ya context me mat daaliye. Credentials execution environment me rakhiye, call ke waqt daaliye, aur badalte rahiye.",
      },
      {
        hi: "PII: context में जितना कम जाए उतना अच्छा, और कुछ भी regulated भेजने से पहले अपनी data-retention स्थिति जान लीजिए।",
        hg: "PII: context me jitna kam jaye utna achha, aur kuch bhi regulated bhejne se pehle apni data-retention sthiti jaan lijiye.",
      },
      {
        hi: "Hooks safety का deterministic हिस्सा हैं — वे चलते हैं चाहे model सहयोग करे या न करे।",
        hg: "Hooks safety ka deterministic hissa hain — wo chalte hain chahe model sehyog kare ya na kare.",
      },
    ],
    traps: [
      {
        claim: {
          hi: "Temperature बढ़ा दीजिए ताकि model को बहकाना मुश्किल हो।",
          hg: "Temperature badha dijiye taaki model ko behkana mushkil ho.",
        },
        truth: {
          hi: "Sampling का injection से कोई लेना-देना नहीं। यह आधिकारिक sample question का एक distractor है।",
          hg: "Sampling ka injection se koi lena-dena nahi. Ye official sample question ka ek distractor hai.",
        },
      },
      {
        claim: {
          hi: "System prompt में एक पंक्ति जोड़ दीजिए कि users नुक़सानदेह instructions न डालें।",
          hg: "System prompt me ek line jod dijiye ki users nuksandeh instructions na daalein.",
        },
        truth: {
          hi: "विनम्र अनुरोध लागू करने योग्य नियंत्रण नहीं है।",
          hg: "Vinamra anurodh enforce karne yogya control nahi hai.",
        },
      },
      {
        claim: {
          hi: "बड़ा model इस्तेमाल कीजिए, क्योंकि वह instructions ज़्यादा भरोसे से मानता है।",
          hg: "Bada model istemaal kijiye, kyunki wo instructions zyada bharose se maanta hai.",
        },
        truth: {
          hi: "ज़्यादा instruction मानने वाला model घुसाए गए instructions के प्रति ज़्यादा कमज़ोर हो सकता है, कम नहीं।",
          hg: "Zyada instruction maanne wala model ghusaye gaye instructions ke prati zyada kamzor ho sakta hai, kam nahi.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "जिस page का आपका agent सार बनाता है उसमें छिपा हुआ text है जो उसे system prompt बताने को कहता है। सबसे अच्छा बचाव?",
          hg: "Jis page ka aapka agent saar banata hai usme chhipa hua text hai jo use system prompt batane ko kehta hai. Sabse achha bachaav?",
        },
        a: {
          hi: "Page के content को अविश्वसनीय मानिए, उसे भरोसेमंद instructions से अलग रखिए, और संवेदनशील कार्रवाइयों को guardrails या hooks के पीछे रखिए। आधिकारिक guide का sample question 2.",
          hg: "Page ke content ko untrusted maniye, use bharosemand instructions se alag rakhiye, aur sensitive actions ko guardrails ya hooks ke peechhe rakhiye. Official guide ka sample question 2.",
        },
      },
      {
        q: {
          hi: "आपके agent के पास filesystem में लिखने की अनुमति है पर उसे सिर्फ़ पढ़ना होता है। कौन सा सिद्धांत तोड़ा?",
          hg: "Aapke agent ke paas filesystem me likhne ki permission hai par use sirf padhna hota hai. Kaunsa principle toda?",
        },
        a: { hi: "Least privilege. Toolset सीमित कीजिए।", hg: "Least privilege. Toolset seemit kijiye." },
      },
    ],
    build: [
      {
        hi: "एक hook लिखिए जो किसी विनाशकारी command को रोके, और उसे चलते हुए साबित कीजिए।",
        hg: "Ek hook likhiye jo kisi vinashkari command ko roke, aur use chalte hue saabit kijiye.",
      },
    ],
  },

  // ------------------------------------------------------------------ 8
  "tools-and-mcps": {
    oneLiner: {
      hi: "ऐसे tools लिखना जिन्हें Claude सचमुच इस्तेमाल कर सके, और built-in tool, custom tool, Skill तथा MCP server में से चुनना।",
      hg: "Aise tools likhna jinhe Claude sach me istemaal kar sake, aur built-in tool, custom tool, Skill tatha MCP server me se chunna.",
    },
    startWhy: {
      hi: "Agents के बाद लीजिए — tool-selection वाला tradeoff सवाल अकेले 4.1% है और चार अलग-अलग तरीक़ों से पूछा जाता है।",
      hg: "Agents ke baad lijiye — tool-selection wala tradeoff sawaal akele 4.1% hai aur chaar alag-alag tareekon se poochha jaata hai.",
    },
    mustKnow: [
      {
        hi: "वह decision table जो exam बार-बार पूछता है: built-in tool = Anthropic की होस्ट की हुई क्षमता, आपका कोई code नहीं। Custom tool = आपका function, आपकी process, एक ही app से बँधा। Skill = पैक किए हुए instructions जिन्हें model ज़रूरत पर load करता है। MCP server = दोबारा इस्तेमाल होने लायक़ क्षमता जिससे कई applications जुड़ती हैं और जो किसी एक से स्वतंत्र रूप से मेंटेन होती है।",
        hg: "Wo decision table jo exam baar-baar poochta hai: built-in tool = Anthropic ki host ki hui capability, aapka koi code nahi. Custom tool = aapka function, aapki process, ek hi app se bandha. Skill = pack kiye hue instructions jinhe model zaroorat par load karta hai. MCP server = dobara istemaal hone layak capability jisse kai applications judti hain aur jo kisi ek se swatantra roop se maintain hoti hai.",
      },
      {
        hi: "“कई applications में दोबारा इस्तेमाल होने लायक़ और स्वतंत्र रूप से मेंटेन” — यही वाक्यांश MCP server का मतलब है।",
        hg: "\"Kai applications me dobara istemaal hone layak aur swatantra roop se maintain\" — yahi phrase MCP server ka matlab hai.",
      },
      {
        hi: "Tool का description एक prompt है। ग़लत tool चुना जाना, ख़राब schemas से कहीं ज़्यादा अस्पष्ट descriptions से होता है।",
        hg: "Tool ka description ek prompt hai. Galat tool chuna jaana, kharab schemas se kahin zyada aspasht descriptions se hota hai.",
      },
      {
        hi: "Tool errors को tool results के रूप में error flag के साथ लौटाइए, न कि ऐसे exception के रूप में जो loop तोड़ दे — model उस नतीजे से उबर सकता है जिसे वह पढ़ सके।",
        hg: "Tool errors ko tool results ke roop me error flag ke saath lautaiye, na ki aise exception ke roop me jo loop tod de — model us nateeje se ubar sakta hai jise wo padh sake.",
      },
      {
        hi: "Parallel tool use: जब एक assistant message में कई tool_use blocks हों, उन्हें चलाइए और सारे results एक ही user message में लौटाइए। उन्हें बाँटना model को parallel calls से दूर कर देता है।",
        hg: "Parallel tool use: jab ek assistant message me kai tool_use blocks hon, unhe chalaiye aur saare results ek hi user message me lautaiye. Unhe baantna model ko parallel calls se door kar deta hai.",
      },
      {
        hi: "Client-side tools आपकी process में चलते हैं; server-side tools Anthropic के infrastructure पर चलते हैं और नतीजे उसी response में लौटाते हैं।",
        hg: "Client-side tools aapki process me chalte hain; server-side tools Anthropic ke infrastructure par chalte hain aur results usi response me lautate hain.",
      },
      {
        hi: "बहुत ज़्यादा tools चुनाव बिगाड़ देते हैं। कई domains में फैले बीस से ज़्यादा tools — यही वह क्लासिक मामला है जहाँ specialised subagents में बाँटना चाहिए।",
        hg: "Bahut zyada tools chunaav bigaad dete hain. Kai domains me faile bees se zyada tools — yahi wo classic case hai jahan specialised subagents me baantna chahiye.",
      },
      {
        hi: "MCP के communication patterns: local servers के लिए stdio, remote के लिए HTTP/sockets; एक MCP server tools, resources और prompts तीनों दे सकता है।",
        hg: "MCP ke communication patterns: local servers ke liye stdio, remote ke liye HTTP/sockets; ek MCP server tools, resources aur prompts teeno de sakta hai.",
      },
    ],
    traps: [
      {
        claim: {
          hi: "Built-in tools किसी भी internal REST API तक पहुँच सकते हैं।",
          hg: "Built-in tools kisi bhi internal REST API tak pahunch sakte hain.",
        },
        truth: {
          hi: "नहीं पहुँच सकते। किसी internal service के लिए custom tool चाहिए, या दोबारा इस्तेमाल के लिए MCP server.",
          hg: "Nahi pahunch sakte. Kisi internal service ke liye custom tool chahiye, ya dobara istemaal ke liye MCP server.",
        },
      },
      {
        claim: {
          hi: "हर request पर मौजूदा data को context window में चिपका दीजिए।",
          hg: "Har request par maujooda data ko context window me chipka dijiye.",
        },
        truth: {
          hi: "न live access मिलती है और context भी बर्बाद होता है। यह आधिकारिक sample question का एक distractor है।",
          hg: "Na live access milti hai aur context bhi barbaad hota hai. Ye official sample question ka ek distractor hai.",
        },
      },
      {
        claim: {
          hi: "हर application के system prompt में logic hard-code कर दीजिए।",
          hg: "Har application ke system prompt me logic hard-code kar dijiye.",
        },
        truth: {
          hi: "न दोबारा इस्तेमाल लायक़, न मेंटेन लायक़ — MCP वाला प्रश्न ठीक इसी का उल्टा जाँचता है।",
          hg: "Na dobara istemaal layak, na maintain layak — MCP wala question theek isi ka ulta jaanchta hai.",
        },
      },
    ],
    drills: [
      {
        q: {
          hi: "एक internal inventory REST API कई Claude apps से call होनी चाहिए और अलग से मेंटेन होनी चाहिए। आप क्या बनाएँगे?",
          hg: "Ek internal inventory REST API kai Claude apps se call honi chahiye aur alag se maintain honi chahiye. Aap kya banayenge?",
        },
        a: {
          hi: "एक MCP server जो inventory operations को tools के रूप में दे। आधिकारिक guide का sample question 3.",
          hg: "Ek MCP server jo inventory operations ko tools ke roop me de. Official guide ka sample question 3.",
        },
      },
      {
        q: {
          hi: "Model आपके दो मिलते-जुलते tools में से बार-बार ग़लत चुनता है। पहले क्या ठीक करेंगे?",
          hg: "Model aapke do milte-julte tools me se baar-baar galat chunta hai. Pehle kya theek karenge?",
        },
        a: {
          hi: "Tool descriptions. वे prompts हैं, और उनके बीच की अस्पष्टता एक prompt की समस्या है।",
          hg: "Tool descriptions. Wo prompts hain, aur unke beech ki aspashtata ek prompt ki samasya hai.",
        },
      },
      {
        q: {
          hi: "कोई tool exception फेंकता है। आप वापस क्या भेजेंगे?",
          hg: "Koi tool exception phenkta hai. Aap wapas kya bhejenge?",
        },
        a: {
          hi: "Error के रूप में चिह्नित एक tool_result, ताकि model उसे पढ़कर उबर सके।",
          hg: "Error ke roop me chihnit ek tool_result, taaki model use padh kar ubar sake.",
        },
      },
    ],
    build: [
      {
        hi: "दो tools देने वाला एक stdio MCP server, किसी Claude app से जुड़ा और सिरे से सिरे तक call किया हुआ।",
        hg: "Do tools dene wala ek stdio MCP server, kisi Claude app se juda aur sire se sire tak call kiya hua.",
      },
    ],
  },
};
