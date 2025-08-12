import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTicketSchema, insertChatMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Ticket routes
  app.post("/api/tickets", async (req, res) => {
    try {
      const ticketData = insertTicketSchema.parse(req.body);
      const ticket = await storage.createTicket(ticketData);
      res.json(ticket);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid ticket data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create ticket" });
      }
    }
  });

  app.get("/api/tickets", async (req, res) => {
    try {
      const tickets = await storage.getTickets();
      res.json(tickets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tickets" });
    }
  });

  app.patch("/api/tickets/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status || !["new", "in_progress", "completed"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      
      const updatedTicket = await storage.updateTicketStatus(id, status);
      if (!updatedTicket) {
        return res.status(404).json({ message: "Ticket not found" });
      }
      
      res.json(updatedTicket);
    } catch (error) {
      res.status(500).json({ message: "Failed to update ticket status" });
    }
  });

  // Chat routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { sessionId, message } = req.body;
      
      if (!sessionId || !message) {
        return res.status(400).json({ message: "Session ID and message are required" });
      }

      // Save user message
      await storage.createChatMessage({
        sessionId,
        message,
        isUser: true
      });

      // Get chat history for context
      const chatHistory = await storage.getChatMessages(sessionId);
      
      // Get AI response with ticket creation capability
      const aiResponse = await getSmartChatResponse(message, chatHistory, sessionId);
      
      // Save AI response
      await storage.createChatMessage({
        sessionId,
        message: aiResponse.message,
        isUser: false
      });

      res.json({ 
        response: aiResponse.message,
        ticketCreated: aiResponse.ticketCreated || false
      });
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getChatMessages(sessionId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function getSmartChatResponse(message: string, chatHistory: any[], sessionId: string): Promise<{message: string, ticketCreated?: boolean}> {
  // Проверяем, хочет ли клиент оставить заявку
  const lowerMessage = message.toLowerCase();
  
  // Если клиент предоставляет контактные данные или просит оставить заявку
  if (lowerMessage.includes("заявк") || 
      lowerMessage.includes("заказ") || 
      lowerMessage.includes("вызов") ||
      lowerMessage.includes("приехать") ||
      lowerMessage.includes("установить") ||
      lowerMessage.includes("ремонт") ||
      (lowerMessage.includes("телефон") || lowerMessage.includes("+7") || lowerMessage.match(/\d{3}-\d{2}-\d{2}/))) {
    
    // Извлекаем контактную информацию из сообщений
    const allMessages = chatHistory.filter(msg => msg.isUser).map(msg => msg.message).join(" ") + " " + message;
    
    // Простое извлечение данных из сообщений
    const phoneMatch = allMessages.match(/(?:\+7|8)[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/);
    const nameMatch = allMessages.match(/(?:меня зовут|имя|называть)\s+([а-яё]+)/i);
    const cityMatch = allMessages.match(/(?:город|в|из)\s+([а-яё\s-]+)/i);
    const addressMatch = allMessages.match(/(?:адрес|улица|ул\.)\s+([а-яё0-9\s\.,№-]+)/i);
    const apartmentMatch = allMessages.match(/(?:квартира|кв\.)\s*(\d+)/i);
    
    let name = "Клиент из чата";
    let phone = "";
    let city = "Москва";
    let address = "Не указан";  
    let apartment = "Не указана";
    
    if (nameMatch) name = nameMatch[1];
    if (phoneMatch) phone = phoneMatch[0];
    if (cityMatch) city = cityMatch[1].trim();
    if (addressMatch) address = addressMatch[1].trim();
    if (apartmentMatch) apartment = apartmentMatch[1];
    
    // Если есть минимальная контактная информация, создаем заявку
    if (phone) {
      try {
        const ticket = await storage.createTicket({
          name: name,
          phone: phone,
          city: city,
          address: address,
          apartment: apartment,
          message: `Заявка создана через AI-чат (сессия: ${sessionId})\n\nСообщения клиента:\n${allMessages}`,
          source: 'chat'
        });
        
        return {
          message: `Отлично! Я создал заявку №${ticket.id.substring(0, 8)} с вашими данными:\n• Имя: ${name}\n• Телефон: ${phone}\n• Город: ${city}\n• Адрес: ${address}\n• Квартира: ${apartment}\n\nНаш специалист свяжется с вами в ближайшее время. Спасибо за обращение!`,
          ticketCreated: true
        };
      } catch (error) {
        console.error("Error creating ticket:", error);
      }
    } else {
      // Просим предоставить контактные данные
      return {
        message: `Конечно! Я помогу вам оставить заявку на наши услуги. Для этого мне нужны ваши данные:\n\n• Ваше имя\n• Номер телефона\n• Город\n• Адрес\n• Номер квартиры\n• Описание проблемы\n\nНапример: "Меня зовут Иван, телефон +7 (495) 123-45-67, город Москва, улица Пушкина дом 10, квартира 15, нужно установить домофон"`
      };
    }
  }
  
  // Обычный AI ответ через GigaChat
  try {
    const gigaChatResponse = await getGigaChatResponse(message);
    return { message: gigaChatResponse };
  } catch (error) {
    return { message: "Спасибо за обращение! Для получения помощи свяжитесь с нашими специалистами: телефон +7 (495) 123-45-67, email info@domofonservice.ru" };
  }
}

async function getGigaChatResponse(message: string): Promise<string> {
  const apiKey = process.env.GIGACHAT_API_KEY || process.env.GIGACHAT_KEY || "";
  
  if (!apiKey) {
    return "Извините, сервис временно недоступен. Пожалуйста, свяжитесь с нами по телефону +7 (495) 123-45-67.";
  }

  try {
    // First, get access token
    const authResponse = await fetch("https://ngw.devices.sberbank.ru:9443/api/v2/oauth", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "application/json",
        "RqUID": crypto.randomUUID(),
        "Authorization": `Basic ${apiKey}`
      },
      body: "scope=GIGACHAT_API_PERS"
    });

    if (!authResponse.ok) {
      throw new Error("Failed to get access token");
    }

    const authData = await authResponse.json();
    const accessToken = authData.access_token;

    // Create chat completion
    const chatResponse = await fetch("https://gigachat.devices.sberbank.ru/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        model: "GigaChat",
        messages: [
          {
            role: "system",
            content: `Вы - AI-помощник компании "Домофонная Служба". 
            Компания занимается установкой, обслуживанием и ремонтом домофонных систем.
            Услуги: установка и монтаж домофонов, техническое обслуживание, круглосуточная поддержка.
            Контакты: телефон +7 (495) 123-45-67, email info@domofonservice.ru, адрес г. Москва, ул. Примерная, д. 15.
            Отвечайте профессионально и дружелюбно. Предлагайте связаться с специалистами для решения сложных вопросов.
            Если клиент хочет оставить заявку, объясните что он может сделать это через чат или позвонить.`
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 512,
        temperature: 0.7
      })
    });

    if (!chatResponse.ok) {
      throw new Error("Failed to get chat response");
    }

    const chatData = await chatResponse.json();
    return chatData.choices[0]?.message?.content || "Извините, не удалось обработать ваш запрос. Пожалуйста, свяжитесь с нами напрямую.";

  } catch (error) {
    console.error("GigaChat API error:", error);
    
    // Fallback responses based on message content
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes("установ") || lowerMessage.includes("монтаж")) {
      return "Мы выполняем профессиональную установку домофонных систем любой сложности. Наши специалисты работают с современным оборудованием ведущих производителей. Для расчета стоимости и записи на установку свяжитесь с нами по телефону +7 (495) 123-45-67.";
    }
    
    if (lowerMessage.includes("ремонт") || lowerMessage.includes("сломал") || lowerMessage.includes("не работает")) {
      return "Наша служба обеспечивает быстрый ремонт домофонных систем. Выезд специалиста возможен в течение 2 часов. Для экстренного ремонта звоните +7 (495) 123-45-67 - мы работаем круглосуточно.";
    }
    
    if (lowerMessage.includes("цена") || lowerMessage.includes("стоимость") || lowerMessage.includes("сколько")) {
      return "Стоимость услуг зависит от типа работ и оборудования. Мы предлагаем прозрачные цены без скрытых платежей. Для точного расчета свяжитесь с нашим специалистом по телефону +7 (495) 123-45-67 или напишите на info@domofonservice.ru.";
    }
    
    if (lowerMessage.includes("заявк") || lowerMessage.includes("заказ")) {
      return "Для подачи заявки укажите ваши контактные данные, адрес и описание требуемых работ. Также вы можете позвонить нам по телефону +7 (495) 123-45-67 или написать на email info@domofonservice.ru.";
    }
    
    return "Спасибо за обращение! Для получения подробной консультации свяжитесь с нашими специалистами: телефон +7 (495) 123-45-67, email info@domofonservice.ru. Мы работаем круглосуточно и готовы помочь с любыми вопросами по домофонным системам.";
  }
}
