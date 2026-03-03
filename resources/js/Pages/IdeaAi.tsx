import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { saveAs } from "file-saver";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import ChatHistory from "@/Components/Ai/ChatHistory";
import Loading from "@/Components/Ai/Loading";
import { Send, Trash2, Lightbulb, ChevronRight, AlertCircle, Users, Zap, Cpu, PenTool, TrendingUp } from "lucide-react"; // Added relevant icons
import HomeLayout from "@/Layouts/HomeLayout";
import { Head } from "@inertiajs/react";

interface ChatMessage {
  type: 'user' | 'bot';
  message: string;
}

export default function IdeaAi({ apiKey, test }: { apiKey: string; test: string }) {
  const [questions, setQuestions] = useState({
    questionOne: "",
    questionTwo: "",
    questionThree: "",
    questionFour: "",
    questionFive: "",
    questionSix: ""
  });
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const handleUserInput = (key: string, value: string) => {
    setQuestions(prev => ({ ...prev, [key]: value }));
  };

  const sendMessage = async () => {
    const allQuestions = Object.values(questions);
    if (allQuestions.some(q => !q.trim())) {
      return;
    }

    setIsLoading(true);
    try {
      const combinedInput = `من خلال هذه الأجوبة قدم لي فكرة مشروع :
        1. ما المشكلة التي ترغب في حلها؟ ${questions.questionOne}
        2. من هو جمهورك المستهدف؟ ${questions.questionTwo}
        3. ما هي الفجوات التي تلاحظها في السوق؟ ${questions.questionThree}
        4. كيف ترى استخدام التكنولوجيا في المشروع؟ ${questions.questionFour}
        5. ما هي المهارات أو الموارد التي تمتلكها؟ ${questions.questionFive}
        6. ما نوع الربح الذي تتطلع لتحقيقه؟ ${questions.questionSix}
      `;

      const result = await model.generateContent(combinedInput);
      const response = await result.response;
      const responseText = response.text();

      setChatHistory([
        ...chatHistory,
        { type: "bot", message: responseText },
      ]);

      const blob = new Blob([responseText], { type: "text/plain;charset=utf-8" });
      saveAs(blob, "project_idea.txt");
    } catch (error) {
      console.error("حدث خطأ أثناء إرسال الرسالة", error);
    } finally {
      setQuestions({
        questionOne: "",
        questionTwo: "",
        questionThree: "",
        questionFour: "",
        questionFive: "",
        questionSix: ""
      });
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setChatHistory([]);
  };

  const questionFields = [
    { 
      key: "questionOne", 
      label: "ما المشكلة التي ترغب في حلها؟",
      icon: <AlertCircle className="w-5 h-5 text-blue-600" /> 
    },
    { 
      key: "questionTwo", 
      label: "من هو جمهورك المستهدف؟",
      icon: <Users className="w-5 h-5 text-blue-600" /> 
    },
    { 
      key: "questionThree", 
      label: "ما هي الفجوات التي تلاحظها في السوق؟",
      icon: <Zap className="w-5 h-5 text-blue-600" /> 
    },
    { 
      key: "questionFour", 
      label: "كيف ترى استخدام التكنولوجيا في المشروع؟",
      icon: <Cpu className="w-5 h-5 text-blue-600" /> 
    },
    { 
      key: "questionFive", 
      label: "ما هي المهارات أو الموارد التي تمتلكها؟",
      icon: <PenTool className="w-5 h-5 text-blue-600" /> 
    },
    { 
      key: "questionSix", 
      label: "ما نوع الربح الذي تتطلع لتحقيقه؟",
      icon: <TrendingUp className="w-5 h-5 text-blue-600" /> 
    }
  ];

  return (
    <HomeLayout>
      <Head title="Chat with Ai" />

    <div className="min-h-screen pt-20 bg-primary flex flex-col items-center py-8 px-4 rtl">
      <div className="w-full max-w-3xl">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Lightbulb className="w-10 h-10 text-[#00F7FF]" />
          <h1 className="text-4xl font-bold text-[#00F7FF] text-center">
            مولد أفكار المشاريع
          </h1>
        </div>

        <Card className="w-full mb-8 shadow-lg bg-tertiary border-0">
          <CardHeader className="bg-[#00F7FF] rounded-t-lg p-4">
            <CardTitle className="text-white text-end text-xl font-semibold">
              محادثاتي
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ChatHistory chatHistory={chatHistory} />
            <Loading isLoading={isLoading} />
          </CardContent>
        </Card>

        <Card className="w-full shadow-lg bg-tertiary border-0">
          <CardHeader className="bg-purple-600 rounded-t-lg p-4">
            <CardTitle className="text-white text-end text-xl font-semibold">
              أسئلة المشروع
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 ">
            <div className="grid grid-cols-1 gap-4">
              {questionFields.map(({ key, label, icon }) => (
                <div key={key}  className="flex justify-end items-center space-x-3 ">
                    
                    <div className="w-full">
                        <Label className="block mb-2 text-right text-white font-medium">
                            {label}
                        </Label>
                        <div className="relative ">
                            
                            <Input
                            className="text-right text-white border-0 bg-gray-800  rounded-lg p-3 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={questions[key as keyof typeof questions]}
                            onChange={(e) => handleUserInput(key, e.target.value)}
                            placeholder="أدخل إجابتك هنا"
                            />
                            
                        </div>
                    </div>
                    <div className="relative flex items-end p-3 pointer-events-none bg-gray-100 rounded-full">
                        {icon}
                    </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-6">
              <Button
                onClick={sendMessage}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span>جاري الإرسال...</span>
                    <ChevronRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    <span>إرسال</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </Button>
              <Button
                variant="secondary"
                onClick={clearChat}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
              >
                <span>مسح الدردشة</span>
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </HomeLayout>
  );
}