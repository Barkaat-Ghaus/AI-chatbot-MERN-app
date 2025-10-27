import { create } from "zustand";

// Zustand store
export const useChatStore = create((set, get) => ({
  // 1️⃣ State: chat messages and input
  chat: [
    {
      question: "What is React?",
      answer: "React is a JavaScript library for building UI components.",
    },
  ],
  inputValue: "",
  loading: false, // Added loading state

  // 2️⃣ Update input field value
  setInputValue: (value) => set({ inputValue: value }),

  // 3️⃣ Fetch AI response from your backend API
  fetchAIResponse: async (question) => {
    try {
      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
      });
      console.log(response)

      const data = await response.json();

      // Return AI answer from backend
      if (data?.answer) return data.answer;
      else return "No valid response from AI.";
    } catch (error) {
      console.error("❌ Error fetching AI response:", error);
      return "An error occurred while fetching the AI response.";
    }
  },

  // 4️⃣ Send message: adds question + fetched answer into chat array
  sendMessage: async () => {
    const { inputValue, chat, fetchAIResponse } = get();

    if (!inputValue.trim()) return; // Avoid empty input

    // Add temporary "Thinking..." message
    set({
      chat: [...chat, { question: inputValue, answer: "🤔 Thinking..." }],
      inputValue: "",
      loading: true,
    });

    // Fetch AI answer
    const aiAnswer = await fetchAIResponse(inputValue);
    console.log(aiAnswer)

    // Replace last "Thinking..." message with the real answer
    set((state) => {
      
  // const handleAnswer = (ans) => {
  //   const answer = ans.replace(/[^a-zA-Z0-9\s]/g, '').split("\n\n");
  //   return answer;
  // };
      const updated = [...state.chat];
      // updated[updated.length - 1].answer =  handleAnswer(aiAnswer);
      updated[updated.length - 1].answer = aiAnswer;
      return { chat: updated, loading: false };
    });
  },

  // 5️⃣ Clear chat
  clearChat: () => set({ chat: [] }),
}));
