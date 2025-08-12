
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <CardTitle className="text-2xl">Страница не найдена</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-slate-600">
            Запрашиваемая страница не существует или была перемещена.
          </p>
          <Button asChild className="w-full">
            <Link to="/" className="flex items-center justify-center space-x-2">
              <Home className="w-4 h-4" />
              <span>Вернуться на главную</span>
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
