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
    const botResponses = [
      { question: "tell me a joke", answer: "Why don’t scientists trust atoms? Because they make up everything!" },
      { question: "what is machine learning?", answer: "Machine Learning is a branch of AI that allows systems to learn from data, improve from experience, and make predictions." },
      { question: "python क्या है?", answer: "Python एक high-level programming language है, जिसका इस्तेमाल web development, AI, data science और automation में किया जाता है।" },
      { question: "bye", answer: "Goodbye! Have a wonderful day ahead." },
      { question: "hello", answer: "Hi! How can I help you today?" },
      { question: "how are you?", answer: "I am doing well, thank you! How are you feeling today?" },
      { question: "what is your name?", answer: "I am an AI chatbot created to assist you with your queries." },
      { question: "तुम्हारा नाम क्या है?", answer: "मेरा नाम चैटबॉट है, मैं आपकी मदद करने के लिए यहाँ हूँ।" },
      { question: "what is artificial intelligence?", answer: "Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, including learning, reasoning, and self-correction." },
      { question: "भारत का प्रधानमंत्री कौन है?", answer: "भारत के प्रधानमंत्री नरेंद्र मोदी हैं।" },
    ];

    // normalize input
    const normalizedText = text.toLowerCase().trim();


    // find matching response
    const found = botResponses.find(
      (item) => item.question.toLowerCase() === normalizedText
    );

    const botResponse = found ? found.answer : "Sorry, I do not understand that.";

    // save bot response
    const bot = await Bot.create({
      text: botResponse,
    });

    // send response to frontend
    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    console.log("error in Message controller ", error);
    return res.status(500).json({ error: "internal server" });
  }
};
