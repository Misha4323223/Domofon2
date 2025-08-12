import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { insertTicketSchema } from '@shared/schema';
import { MapPin, Phone, User, Home, Hash, MessageCircle } from 'lucide-react';

const ticketFormSchema = z.object({
  name: z.string().min(1, 'Имя обязательно'),
  phone: z.string().min(1, 'Номер телефона обязателен'),
  city: z.string().min(1, 'Город обязателен'),
  address: z.string().min(1, 'Адрес обязателен'),
  apartment: z.string().min(1, 'Номер квартиры обязателен'),
  message: z.string().optional(),
  source: z.literal('form'),
});

type TicketFormData = z.infer<typeof ticketFormSchema>;

export function TicketForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<TicketFormData>({
    resolver: zodResolver(ticketFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      city: '',
      address: '',
      apartment: '',
      message: '',
      source: 'form',
    },
  });

  const createTicketMutation = useMutation({
    mutationFn: (data: TicketFormData) => {
      console.log('Отправляю данные:', data);
      return apiRequest('/api/tickets', 'POST', data);
    },
    onSuccess: (response) => {
      console.log('Успешно создана заявка:', response);
      toast({
        title: 'Заявка отправлена',
        description: 'Мы свяжемся с вами в ближайшее время',
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/tickets'] });
    },
    onError: (error) => {
      console.error('Ошибка создания заявки:', error);
      toast({
        title: 'Ошибка',
        description: 'Не удалось отправить заявку. Попробуйте еще раз.',
        variant: 'destructive',
      });
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });

  const onSubmit = (data: TicketFormData) => {
    setIsSubmitting(true);
    createTicketMutation.mutate(data);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white shadow-xl">
      <CardHeader className="text-center pb-8">
        <CardTitle className="text-2xl font-bold text-slate-900">
          Оставить заявку
        </CardTitle>
        <p className="text-slate-600 mt-2">
          Заполните форму, и мы свяжемся с вами в течение часа
        </p>
      </CardHeader>
      <CardContent className="px-8 pb-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Имя */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center text-slate-700 font-medium">
                    <User className="w-4 h-4 mr-2 text-primary" />
                    Ваше имя *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Иван Иванов"
                      {...field}
                      data-testid="input-name"
                      className="h-12 border-slate-300 focus:border-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Телефон */}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center text-slate-700 font-medium">
                    <Phone className="w-4 h-4 mr-2 text-primary" />
                    Номер телефона *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="+7 (999) 123-45-67"
                      {...field}
                      data-testid="input-phone"
                      className="h-12 border-slate-300 focus:border-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Город */}
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center text-slate-700 font-medium">
                    <MapPin className="w-4 h-4 mr-2 text-primary" />
                    Город *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Москва"
                      {...field}
                      data-testid="input-city"
                      className="h-12 border-slate-300 focus:border-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Адрес */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center text-slate-700 font-medium">
                    <Home className="w-4 h-4 mr-2 text-primary" />
                    Адрес *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="ул. Пушкина, д. 10"
                      {...field}
                      data-testid="input-address"
                      className="h-12 border-slate-300 focus:border-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Квартира */}
            <FormField
              control={form.control}
              name="apartment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center text-slate-700 font-medium">
                    <Hash className="w-4 h-4 mr-2 text-primary" />
                    Номер квартиры *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="15"
                      {...field}
                      data-testid="input-apartment"
                      className="h-12 border-slate-300 focus:border-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Сообщение */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center text-slate-700 font-medium">
                    <MessageCircle className="w-4 h-4 mr-2 text-primary" />
                    Дополнительная информация
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Опишите вашу проблему или требования..."
                      className="min-h-[120px] border-slate-300 focus:border-primary resize-none"
                      {...field}
                      data-testid="textarea-message"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold text-lg"
              disabled={isSubmitting}
              data-testid="button-submit-ticket"
            >
              {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}