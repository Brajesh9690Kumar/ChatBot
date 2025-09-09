//  import Bot from "../models/bot.model.js"
//  import User from "../models/user.models.js";
// export const Message=async (req,res)=>{
//   try{
//     const {text}=req.body;
//     if(!text?.trim()){
//       return res.status(400).json({error:"text can not be empty"});
//     }
//     const user= await User.create({
//       sender:"user",
//       text
//     })
//     const botResponses={
//       "question": "Tell me a joke (variation 127)",
//       "answer": "Why don’t scientists trust atoms? Because they make up everything!",
   
//       "question": "What is Machine Learning? (variation 128)",
//       "answer": "Machine Learning is a branch of AI that allows systems to learn from data, improve from experience, and make predictions.",
    
//       "question": "Python क्या है? (variation 129)",
//       "answer": "Python एक high-level programming language है, जिसका इस्तेमाल web development, AI, data science और automation में किया जाता है।",
    
//       "question": "Bye (variation 130)",
//       "answer": "Goodbye! Have a wonderful day ahead.",
   
//       "question": "Hello (variation 131)",
//       "answer": "Hi! How can I help you today?",
   
//       "question": "How are you? (variation 132)",
//       "answer": "I am doing well, thank you! How are you feeling today?",
    
//       "question": "What is your name? (variation 133)",
//       "answer": "I am an AI chatbot created to assist you with your queries.",
   
//       "question": "तुम्हारा नाम क्या है? (variation 134)",
//       "answer": "मेरा नाम चैटबॉट है, मैं आपकी मदद करने के लिए यहाँ हूँ।",
    
//       "question": "What is Artificial Intelligence? (variation 135)",
//       "answer": "Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, including learning, reasoning, and self-correction.",
   
//       "question": "भारत का प्रधानमंत्री कौन है? (variation 136)",
//       "answer": "भारत के प्रधानमंत्री नरेंद्र मोदी हैं।",
    
//       "question": "Tell me a joke (variation 137)",
//       "answer": "Why don’t scientists trust atoms? Because they make up everything!",
    
//       "question": "What is Machine Learning? (variation 138)",
//       "answer": "Machine Learning is a branch of AI that allows systems to learn from data, improve from experience, and make predictions.",
   
//       "question": "Python क्या है? (variation 139)",
//       "answer": "Python एक high-level programming language है, जिसका इस्तेमाल web development, AI, data science और automation में किया जाता है।",
    
//       "question": "Bye (variation 140)",
//       "answer": "Goodbye! Have a wonderful day ahead.",
    
//       "question": "Hello (variation 141)",
//       "answer": "Hi! How can I help you today?",
   
//       "question": "How are you? (variation 142)",
//       "answer": "I am doing well, thank you! How are you feeling today?",
  
//       "question": "What is your name? (variation 143)",
//       "answer": "I am an AI chatbot created to assist you with your queries.",
    
//       "question": "तुम्हारा नाम क्या है? (variation 144)",
//       "answer": "मेरा नाम चैटबॉट है, मैं आपकी मदद करने के लिए यहाँ हूँ।",
    
//       "question": "What is Artificial Intelligence? (variation 145)",
//       "answer": "Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, including learning, reasoning, and self-correction.",
   
//       "question": "भारत का प्रधानमंत्री कौन है? (variation 146)",
//       "answer": "भारत के प्रधानमंत्री नरेंद्र मोदी हैं।"
//     ,
    
//       "question": "Tell me a joke (variation 147)",
//       "answer": "Why don’t scientists trust atoms? Because they make up everything!"
//     ,
    
//       "question": "What is Machine Learning? (variation 148)",
//       "answer": "Machine Learning is a branch of AI that allows systems to learn from data, improve from experience, and make predictions."
//     ,
    
//       "question": "Python क्या है? (variation 149)",
//       "answer": "Python एक high-level programming language है, जिसका इस्तेमाल web development, AI, data science और automation में किया जाता है।"
//     ,
    
//       "question": "Bye (variation 150)",
//       "answer": "Goodbye! Have a wonderful day ahead."
//     ,
    
//       "question": "Hello (variation 151)",
//       "answer": "Hi! How can I help you today?"
//     ,
    
//       "question": "How are you? (variation 152)",
//       "answer": "I am doing well, thank you! How are you feeling today?"
//     ,
    
//       "question": "What is your name? (variation 153)",
//       "answer": "I am an AI chatbot created to assist you with your queries."
//     ,
    
//       "question": "तुम्हारा नाम क्या है? (variation 154)",
//       "answer": "मेरा नाम चैटबॉट है, मैं आपकी मदद करने के लिए यहाँ हूँ।"
//     ,
    
//       "question": "What is Artificial Intelligence? (variation 155)",
//       "answer": "Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, including learning, reasoning, and self-correction."
//     ,
    
//       "question": "भारत का प्रधानमंत्री कौन है? (variation 156)",
//       "answer": "भारत के प्रधानमंत्री नरेंद्र मोदी हैं।"
//     ,
    
//       "question": "Tell me a joke (variation 157)",
//       "answer": "Why don’t scientists trust atoms? Because they make up everything!"
//     ,
    
//       "question": "What is Machine Learning? (variation 158)",
//       "answer": "Machine Learning is a branch of AI that allows systems to learn from data, improve from experience, and make predictions."
//     ,
    
//       "question": "Python क्या है? (variation 159)",
//       "answer": "Python एक high-level programming language है, जिसका इस्तेमाल web development, AI, data science और automation में किया जाता है।"
//     ,
    
//       "question": "Bye (variation 160)",
//       "answer": "Goodbye! Have a wonderful day ahead."
//     ,
    
//       "question": "Hello (variation 161)",
//       "answer": "Hi! How can I help you today?"
//     ,
    
//       "question": "How are you? (variation 162)",
//       "answer": "I am doing well, thank you! How are you feeling today?"
//     ,
    
//       "question": "What is your name? (variation 163)",
//       "answer": "I am an AI chatbot created to assist you with your queries."
//     ,
    
//       "question": "तुम्हारा नाम क्या है? (variation 164)",
//       "answer": "मेरा नाम चैटबॉट है, मैं आपकी मदद करने के लिए यहाँ हूँ।"
//     ,
    
//       "question": "What is Artificial Intelligence? (variation 165)",
//       "answer": "Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, including learning, reasoning, and self-correction."
//     ,
    
//       "question": "भारत का प्रधानमंत्री कौन है? (variation 166)",
//       "answer": "भारत के प्रधानमंत्री नरेंद्र मोदी हैं।"
//     ,
    
//       "question": "Tell me a joke (variation 167)",
//       "answer": "Why don’t scientists trust atoms? Because they make up everything!"
//     ,
    
//       "question": "What is Machine Learning? (variation 168)",
//       "answer": "Machine Learning is a branch of AI that allows systems to learn from data, improve from experience, and make predictions."
//     ,
    
//       "question": "Python क्या है? (variation 169)",
//       "answer": "Python एक high-level programming language है, जिसका इस्तेमाल web development, AI, data science और automation में किया जाता है।"
//     ,
    
//       "question": "Bye (variation 170)",
//       "answer": "Goodbye! Have a wonderful day ahead."
//     ,
    
//       "question": "Hello (variation 171)",
//       "answer": "Hi! How can I help you today?"
//     ,
    
//       "question": "How are you? (variation 172)",
//       "answer": "I am doing well, thank you! How are you feeling today?"
//     ,
    
//       "question": "What is your name? (variation 173)",
//       "answer": "I am an AI chatbot created to assist you with your queries."
//     ,
    
//       "question": "तुम्हारा नाम क्या है? (variation 174)",
//       "answer": "मेरा नाम चैटबॉट है, मैं आपकी मदद करने के लिए यहाँ हूँ।"
//     ,
    
//       "question": "What is Artificial Intelligence? (variation 175)",
//       "answer": "Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, including learning, reasoning, and self-correction."
//     ,
    
//       "question": "भारत का प्रधानमंत्री कौन है? (variation 176)",
//       "answer": "भारत के प्रधानमंत्री नरेंद्र मोदी हैं।"
//     ,
    
//       "question": "Tell me a joke (variation 177)",
//       "answer": "Why don’t scientists trust atoms? Because they make up everything!"
//     }
//     const normalizedText = text.toLowerCase().trim();

//     const botResponse = botResponses[normalizedText]|| "sorry, I do not understand that";
//     const bot = await Bot.create({
//       text:botResponse
//     })

//     return res.status(200).json({
//       userMessage:user.text,
//       botMessage:bot.text,
//     }) 
//   }catch(error){
// console.log("error in Message controler ", error);
// return res.status(500).json({error:"internal server"});
//   }
// }

import Bot from "../models/bot.model.js";
import User from "../models/user.models.js";


export const Message = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ error: "text can not be empty" });
    }

    // save user message
    const user = await User.create({
      sender: "user",
      text,
    });

    // responses as array of objects
    const botResponses = 
   [
  { "question": "hello (variation 1)", "answer": "Hi! How can I help you today?" },
  { "question": "hi (variation 2)", "answer": "Hello! How may I assist you?" },
  { "question": "hey (variation 3)", "answer": "Hey there! What can I do for you?" },
  { "question": "bye (variation 4)", "answer": "Goodbye! Have a great day ahead." },
  { "question": "goodbye (variation 5)", "answer": "Take care! See you soon." },
  { "question": "how are you? (variation 6)", "answer": "I am an AI chatbot, always ready to help!" },
  { "question": "what is your name? (variation 7)", "answer": "I am an AI chatbot created by Brajesh Kumar." },
  { "question": "python क्या है? (variation 8)", "answer": "Python एक high-level programming language है जिसका उपयोग web development, AI, data science, और automation के लिए किया जाता है।" },
  { "question": "what is python? (variation 9)", "answer": "Python is a high-level programming language widely used in web development, data science, AI, and automation." },
  { "question": "what is machine learning? (variation 10)", "answer": "Machine Learning is a subset of AI that enables machines to learn from data and improve automatically over time." },
  { "question": "machine learning क्या है? (variation 11)", "answer": "Machine Learning मशीनों को data से सीखने और खुद को improve करने की ability देता है।" },
  { "question": "what is artificial intelligence? (variation 12)", "answer": "Artificial Intelligence (AI) is the simulation of human intelligence in machines that are programmed to think and learn." },
  { "question": "artificial intelligence क्या है? (variation 13)", "answer": "Artificial Intelligence (AI) मानव intelligence की simulation है जो machines को decision making, learning, और reasoning करने में सक्षम बनाता है।" },
  { "question": "भारत का प्रधानमंत्री कौन है? (variation 14)", "answer": "भारत के प्रधानमंत्री नरेंद्र मोदी हैं।" },
  { "question": "who is the prime minister of India? (variation 15)", "answer": "The Prime Minister of India is Narendra Modi." },
  { "question": "tell me a joke (variation 16)", "answer": "Why don’t scientists trust atoms? Because they make up everything!" },
  { "question": "एक मजेदार जोक बताओ (variation 17)", "answer": "क्यों वैज्ञानिक परमाणुओं पर भरोसा नहीं करते? क्योंकि वे हर चीज बना देते हैं!" },
  { "question": "what is data science? (variation 18)", "answer": "Data Science is an interdisciplinary field that uses scientific methods, algorithms, and systems to extract insights from data." },
  { "question": "data science क्या है? (variation 19)", "answer": "Data Science एक field है जो data से insights निकालने के लिए scientific methods, algorithms, और processes का उपयोग करता है।" },
  { "question": "how to learn programming? (variation 20)", "answer": "Start by choosing a programming language like Python or JavaScript, follow tutorials, build projects, and practice regularly." },
  { "question": "programming कैसे सीखें? (variation 21)", "answer": "Python या JavaScript जैसी language चुनें, tutorials देखें, projects बनाएं और regular practice करें।" },
  { "question": "what is web development? (variation 22)", "answer": "Web Development is the work involved in building and maintaining websites." },
  { "question": "web development क्या है? (variation 23)", "answer": "Web Development वेबसाइट्स बनाने और maintain करने की process है।" },
  { "question": "can you help me? (variation 24)", "answer": "Of course! I am here to help you with your queries." },
  { "question": "क्या आप मेरी मदद कर सकते हैं? (variation 25)", "answer": "बिल्कुल! मैं आपकी queries में मदद करने के लिए यहाँ हूँ।" },
  { "question": "what is cloud computing? (variation 26)", "answer": "Cloud computing provides on-demand computing resources over the internet, such as storage and processing power." },
  { "question": "cloud computing क्या है? (variation 27)", "answer": "Cloud Computing इंटरनेट के माध्यम से on-demand computing resources जैसे storage और processing power प्रदान करता है।" },
  { "question": "what is API? (variation 28)", "answer": "API stands for Application Programming Interface. It allows different software applications to communicate with each other." },
  { "question": "API क्या है? (variation 29)", "answer": "API का full form है Application Programming Interface। यह applications को आपस में बात करने की सुविधा देता है।" },
  { "question": "what is the capital of India? (variation 30)", "answer": "The capital of India is New Delhi." },
  { "question": "भारत की राजधानी क्या है? (variation 31)", "answer": "भारत की राजधानी नई दिल्ली है।" }
]


      
    

    // normalize input
    const normalizedText = text.toLowerCase().trim();


    // find matching response
    const found = botResponses.find(
      (item) => item.question.toLowerCase().includes(normalizedText)
    );

    const botResponse = found ? found.answer : "Sorry, I do not understand that.";

    // save bot response
    const bot = await Bot.create({
      text: botResponse,
    });

    // send response to frontend
    return res.status(201).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    console.log("error in Message controller ", error);
    return res.status(500).json({ error: "internal server" });
  }
};
