import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Wrench, Cog, Headset, Award, Users, Clock, Shield, CheckCircle } from "lucide-react";
import { ChatWidget } from "../components/chat-widget";
import { TicketForm } from "@/components/ticket-form";

export default function Home() {

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Phone className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Домофонная Служба</h1>
                <p className="text-xs text-slate-600">Профессиональные решения</p>
              </div>
            </div>

            <nav className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('services')} 
                className="text-slate-700 hover:text-primary transition-colors font-medium"
                data-testid="nav-services"
              >
                Услуги
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-slate-700 hover:text-primary transition-colors font-medium"
                data-testid="nav-about"
              >
                О нас
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-slate-700 hover:text-primary transition-colors font-medium"
                data-testid="nav-contact"
              >
                Контакты
              </button>
              <Link to="/admin">
                <Button variant="outline" className="mr-2">
                  Админ панель
                </Button>
              </Link>
            </nav>
            
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <a href="tel:+74951234567" className="flex items-center text-slate-600 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                +7 (495) 123-45-67
              </a>
              <a href="mailto:info@domofonservice.ru" className="flex items-center text-slate-600 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 mr-2" />
                info@domofonservice.ru
              </a>
            </div>
            <button className="md:hidden p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100" data-testid="mobile-menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Надежные решения для домофонной связи
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Профессиональная установка, обслуживание и ремонт домофонных систем. 
                Работаем с жилыми комплексами, офисными зданиями и частными объектами.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-accent hover:bg-green-600 text-white px-8 py-4 h-auto font-semibold shadow-lg"
                  data-testid="button-consultation"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                  </svg>
                  Получить консультацию
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 h-auto font-semibold"
                  data-testid="button-contact"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Связаться с нами
                </Button>
              </div>
            </div>
            <div className="lg:text-right">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 inline-block">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <svg className="w-10 h-10 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
                    </svg>
                    <p className="text-sm font-medium">Видео домофоны</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <svg className="w-10 h-10 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                    </svg>
                    <p className="text-sm font-medium">Системы доступа</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <Wrench className="w-10 h-10 mx-auto mb-2" />
                    <p className="text-sm font-medium">Техобслуживание</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <Shield className="w-10 h-10 mx-auto mb-2" />
                    <p className="text-sm font-medium">Безопасность</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Наши услуги</h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Полный спектр услуг по установке, настройке и обслуживанию домофонных систем
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-50 hover:shadow-lg transition-shadow border border-slate-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Wrench className="text-primary text-2xl" />
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-4">Установка и монтаж</h4>
                <p className="text-slate-600 mb-6">
                  Профессиональная установка домофонных систем любой сложности. 
                  Работаем с современным оборудованием ведущих производителей.
                </p>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Аудио и видео домофоны
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    IP-системы
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Системы контроля доступа
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-50 hover:shadow-lg transition-shadow border border-slate-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Cog className="text-primary text-2xl" />
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-4">Техническое обслуживание</h4>
                <p className="text-slate-600 mb-6">
                  Регулярное обслуживание и профилактика для обеспечения 
                  бесперебойной работы домофонной системы.
                </p>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Плановое ТО
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Диагностика неисправностей
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Замена комплектующих
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-50 hover:shadow-lg transition-shadow border border-slate-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Headset className="text-primary text-2xl" />
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-4">Круглосуточная поддержка</h4>
                <p className="text-slate-600 mb-6">
                  Оперативное решение проблем и консультации. 
                  Наша служба поддержки доступна 24/7.
                </p>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Экстренный ремонт
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Телефонные консультации
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Удаленная диагностика
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                О нашей компании
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Мы специализируемся на установке и обслуживании домофонных систем уже более 10 лет. 
                Наша команда состоит из сертифицированных специалистов, которые обеспечивают 
                высокое качество работ и надежность решений.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Award className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900" data-testid="text-experience">10+ лет опыта</p>
                    <p className="text-sm text-slate-600">На рынке</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Users className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900" data-testid="text-clients">500+ клиентов</p>
                    <p className="text-sm text-slate-600">Довольных заказчиков</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Clock className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900" data-testid="text-support">24/7</p>
                    <p className="text-sm text-slate-600">Поддержка</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Shield className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900" data-testid="text-warranty">Гарантия</p>
                    <p className="text-sm text-slate-600">На все работы</p>
                  </div>
                </div>
              </div>
            </div>
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <h4 className="text-xl font-semibold text-slate-900 mb-6">Почему выбирают нас</h4>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-accent text-lg mt-1" />
                    <div>
                      <p className="font-medium text-slate-900">Сертифицированные специалисты</p>
                      <p className="text-sm text-slate-600">Все инженеры имеют необходимые сертификаты</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-accent text-lg mt-1" />
                    <div>
                      <p className="font-medium text-slate-900">Качественное оборудование</p>
                      <p className="text-sm text-slate-600">Работаем только с проверенными брендами</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-accent text-lg mt-1" />
                    <div>
                      <p className="font-medium text-slate-900">Быстрое реагирование</p>
                      <p className="text-sm text-slate-600">Выезд специалиста в течение 2 часов</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-accent text-lg mt-1" />
                    <div>
                      <p className="font-medium text-slate-900">Прозрачные цены</p>
                      <p className="text-sm text-slate-600">Никаких скрытых платежей</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Свяжитесь с нами</h3>
            <p className="text-xl text-slate-600">
              Готовы обсудить ваш проект или ответить на любые вопросы
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Форма заявки */}
            <div>
              <TicketForm />
            </div>

            {/* Контактная информация */}
            <div className="space-y-8">
              <Card className="bg-slate-50">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="text-primary text-xl" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">Телефон</h4>
                      <p className="text-slate-600" data-testid="text-phone">+7 (495) 123-45-67</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500">Круглосуточная поддержка</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-50">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="text-primary text-xl" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">Email</h4>
                      <p className="text-slate-600" data-testid="text-email">info@domofonservice.ru</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500">Ответим в течение часа</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-50">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MapPin className="text-primary text-xl" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">Адрес</h4>
                      <p className="text-slate-600" data-testid="text-address">г. Москва, ул. Примерная, д. 15</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500">Офис и склад</p>
                </CardContent>
              </Card>

              <Card className="bg-primary text-white">
                <CardContent className="p-8">
                  <h4 className="text-lg font-semibold mb-4">Время работы</h4>
                  <div className="space-y-2 text-blue-100">
                    <div className="flex justify-between">
                      <span>Пн-Пт:</span>
                      <span>9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Сб:</span>
                      <span>10:00 - 16:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Вс:</span>
                      <span>Выходной</span>
                    </div>
                    <div className="border-t border-blue-300 pt-2 mt-4">
                      <span className="font-medium text-white">Аварийные вызовы: 24/7</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Phone className="text-white" />
                </div>
                <div>
                  <h5 className="text-lg font-bold">Домофонная Служба</h5>
                  <p className="text-sm text-slate-400">Профессиональные решения</p>
                </div>
              </div>
              <p className="text-slate-400 mb-4">
                Надежный партнер в области домофонных систем и контроля доступа
              </p>
            </div>

            <div>
              <h6 className="text-lg font-semibold mb-4">Услуги</h6>
              <ul className="space-y-2 text-slate-400">
                <li>Установка домофонов</li>
                <li>Техническое обслуживание</li>
                <li>Ремонт и замена</li>
                <li>Консультации</li>
              </ul>
            </div>

            <div>
              <h6 className="text-lg font-semibold mb-4">Контакты</h6>
              <div className="space-y-2 text-slate-400">
                <p><Phone className="inline w-4 h-4 mr-2" /> +7 (495) 123-45-67</p>
                <p><Mail className="inline w-4 h-4 mr-2" /> info@domofonservice.ru</p>
                <p><MapPin className="inline w-4 h-4 mr-2" /> г. Москва, ул. Примерная, д. 15</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Домофонная Служба. Все права защищены.</p>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}