import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, User, Phone, Mail, MessageSquare, CheckCircle, AlertCircle, MapPin, Play, CircleCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Ticket {
  id: string;
  name: string;
  phone: string;
  city: string;
  address: string;
  apartment: string;
  message: string | null;
  source: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function AdminPage() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: tickets, isLoading, refetch } = useQuery<Ticket[]>({
    queryKey: ['/api/tickets'],
    queryFn: async () => {
      const response = await fetch('/api/tickets');
      if (!response.ok) {
        throw new Error('Failed to fetch tickets');
      }
      return response.json();
    },
    refetchInterval: 5000, // Обновляем каждые 5 секунд
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ ticketId, status }: { ticketId: string; status: string }) => {
      const response = await fetch(`/api/tickets/${ticketId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error('Failed to update ticket status');
      }

      return response.json();
    },
    onSuccess: (updatedTicket) => {
      // Обновляем кэш
      queryClient.invalidateQueries({ queryKey: ['/api/tickets'] });
      
      // Обновляем выбранную заявку
      if (selectedTicket && selectedTicket.id === updatedTicket.id) {
        setSelectedTicket(updatedTicket);
      }
      
      toast({
        title: "Статус обновлен",
        description: `Заявка #${updatedTicket.id.substring(0, 8)} переведена в статус "${updatedTicket.status === 'completed' ? 'Выполнена' : updatedTicket.status === 'in_progress' ? 'В работе' : 'Новая'}"`,
      });
    },
    onError: (error) => {
      toast({
        title: "Ошибка",
        description: "Не удалось обновить статус заявки",
        variant: "destructive",
      });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-red-100 text-red-800";
      case "in_progress": return "bg-yellow-100 text-yellow-800";
      case "completed": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-slate-300 border-t-primary rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <MessageSquare className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Панель управления заявками</h1>
                <p className="text-xs text-slate-600">Домофонная Служба</p>
              </div>
            </div>
            <Button
              onClick={() => refetch()}
              variant="outline"
              className="flex items-center space-x-2"
              data-testid="button-refresh"
            >
              <Clock className="w-4 h-4" />
              <span>Обновить</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Всего заявок</p>
                  <p className="text-2xl font-bold text-slate-900" data-testid="stat-total">
                    {tickets?.length || 0}
                  </p>
                </div>
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Новые заявки</p>
                  <p className="text-2xl font-bold text-red-600" data-testid="stat-new">
                    {tickets?.filter(t => t.status === "new").length || 0}
                  </p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Выполнено</p>
                  <p className="text-2xl font-bold text-green-600" data-testid="stat-completed">
                    {tickets?.filter(t => t.status === "completed").length || 0}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tickets List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Список заявок</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-96 overflow-y-auto">
                {tickets && tickets.length > 0 ? (
                  tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className={`p-4 border-b border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors ${
                        selectedTicket?.id === ticket.id ? "bg-blue-50 border-l-4 border-l-primary" : ""
                      }`}
                      onClick={() => setSelectedTicket(ticket)}
                      data-testid={`ticket-${ticket.id}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-slate-500" />
                          <span className="font-medium text-slate-900">{ticket.name}</span>
                        </div>
                        <Badge className={`text-xs ${getStatusColor(ticket.status)}`}>
                          {ticket.status === "new" ? "Новая" : 
                           ticket.status === "in_progress" ? "В работе" : "Выполнена"}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{ticket.phone} | {ticket.city}</p>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{formatDate(ticket.createdAt)}</span>
                        <span>#{ticket.id.substring(0, 8)}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-500">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                    <p>Заявок пока нет</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Ticket Details */}
          <Card>
            <CardHeader>
              <CardTitle>
                {selectedTicket ? `Заявка #${selectedTicket.id.substring(0, 8)}` : "Выберите заявку"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedTicket ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600">Имя клиента</label>
                      <p className="text-slate-900" data-testid="detail-name">{selectedTicket.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Статус</label>
                      <div>
                        <Badge className={getStatusColor(selectedTicket.status)}>
                          {selectedTicket.status === "new" ? "Новая" : 
                           selectedTicket.status === "in_progress" ? "В работе" : "Выполнена"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600 flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        Телефон
                      </label>
                      <p className="text-slate-900" data-testid="detail-phone">{selectedTicket.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        Город
                      </label>
                      <p className="text-slate-900" data-testid="detail-city">{selectedTicket.city}</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-600">Адрес</label>
                    <p className="text-slate-900" data-testid="detail-address">{selectedTicket.address}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600">Квартира</label>
                      <p className="text-slate-900" data-testid="detail-apartment">{selectedTicket.apartment}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Источник</label>
                      <div>
                        <Badge className={selectedTicket.source === 'form' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                          {selectedTicket.source === 'form' ? 'Форма' : 'Чат'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {selectedTicket.message && (
                    <div>
                      <label className="text-sm font-medium text-slate-600">Сообщение</label>
                      <div className="mt-1 p-3 bg-slate-50 rounded-lg">
                        <p className="text-slate-900 whitespace-pre-wrap" data-testid="detail-message">{selectedTicket.message}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 text-xs text-slate-500">
                    <div>
                      <span className="font-medium">Создана:</span><br/>
                      {formatDate(selectedTicket.createdAt)}
                    </div>
                    <div>
                      <span className="font-medium">Обновлена:</span><br/>
                      {formatDate(selectedTicket.updatedAt)}
                    </div>
                  </div>

                  {/* Действия с заявкой */}
                  <div className="border-t pt-4">
                    <label className="text-sm font-medium text-slate-600 mb-3 block">Действия</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedTicket.status === "new" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateStatusMutation.mutate({ ticketId: selectedTicket.id, status: "in_progress" })}
                          disabled={updateStatusMutation.isPending}
                          className="flex items-center space-x-2"
                        >
                          <Play className="w-4 h-4" />
                          <span>В работу</span>
                        </Button>
                      )}
                      
                      {selectedTicket.status !== "completed" && (
                        <Button
                          size="sm"
                          onClick={() => updateStatusMutation.mutate({ ticketId: selectedTicket.id, status: "completed" })}
                          disabled={updateStatusMutation.isPending}
                          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700"
                        >
                          <CircleCheck className="w-4 h-4" />
                          <span>Выполнено</span>
                        </Button>
                      )}
                      
                      {selectedTicket.status === "completed" && (
                        <div className="text-sm text-green-600 flex items-center space-x-2">
                          <CircleCheck className="w-4 h-4" />
                          <span>Заявка выполнена</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-slate-500 py-8">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                  <p>Выберите заявку для просмотра деталей</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}