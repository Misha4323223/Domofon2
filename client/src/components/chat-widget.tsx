import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      message: "Здравствуйте! Я AI-помощник Домофонной Службы. Чем могу помочь?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [sessionId] = useState(() => crypto.randomUUID());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        sessionId,
        message
      });
      return response.json();
    },
    onSuccess: (data) => {
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        message: data.response,
        isUser: false,
        timestamp: new Date()
      }]);
    },
    onError: (error) => {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        message: "Извините, произошла ошибка. Пожалуйста, попробуйте еще раз или свяжитесь с нами по телефону +7 (495) 123-45-67.",
        isUser: false,
        timestamp: new Date()
      }]);
    }
  });

  const handleSendMessage = () => {
    const message = inputMessage.trim();
    if (!message) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      message,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");

    // Send to AI
    chatMutation.mutate(message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`rounded-full w-16 h-16 bg-accent hover:bg-green-600 text-white shadow-lg transition-all duration-300 hover:scale-105 ${
          isOpen ? "scale-95" : ""
        }`}
        data-testid="button-chat-toggle"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="absolute bottom-20 right-0 w-96 max-w-[calc(100vw-2rem)] shadow-2xl border-slate-200">
          {/* Chat Header */}
          <CardHeader className="bg-primary text-white p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h6 className="font-semibold" data-testid="text-chat-title">AI Помощник</h6>
                  <p className="text-xs text-blue-100">Онлайн</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-white/10 p-1"
                data-testid="button-chat-close"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>

          {/* Chat Messages */}
          <CardContent className="h-80 p-4 overflow-y-auto bg-slate-50">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
                  data-testid={`message-${message.isUser ? "user" : "ai"}-${message.id}`}
                >
                  {!message.isUser && (
                    <div className="flex items-start space-x-2">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                        <Bot className="w-3 h-3 text-primary" />
                      </div>
                      <div className="bg-white rounded-lg p-3 shadow-sm max-w-xs">
                        <p className="text-sm text-slate-800">{message.message}</p>
                        <p className="text-xs text-slate-500 mt-1">{formatTime(message.timestamp)}</p>
                      </div>
                    </div>
                  )}
                  
                  {message.isUser && (
                    <div className="flex items-start space-x-2">
                      <div className="bg-primary text-white rounded-lg p-3 max-w-xs">
                        <p className="text-sm">{message.message}</p>
                        <p className="text-xs text-blue-100 mt-1">{formatTime(message.timestamp)}</p>
                      </div>
                      <div className="w-6 h-6 bg-slate-300 rounded-full flex items-center justify-center mt-1">
                        <User className="w-3 h-3 text-slate-600" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </CardContent>

          {/* Chat Input */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex space-x-2">
              <Input
                type="text"
                placeholder="Введите ваше сообщение..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 text-sm focus:border-primary"
                disabled={chatMutation.isPending}
                data-testid="input-chat-message"
              />
              <Button
                onClick={handleSendMessage}
                disabled={chatMutation.isPending || !inputMessage.trim()}
                className="bg-primary hover:bg-secondary text-white px-4"
                data-testid="button-send-message"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            {chatMutation.isPending && (
              <div className="mt-2 flex items-center space-x-2 text-slate-500" data-testid="indicator-loading">
                <div className="animate-spin w-4 h-4 border-2 border-slate-300 border-t-primary rounded-full"></div>
                <span className="text-xs">AI печатает...</span>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}