import Navigation from "@/components/Navigation";
import StickyButton from "@/components/StickyButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock, Send, Bot } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import useTelegram from "@/hooks/use-telegram";

const formSchema = z.object({
  name: z.string().min(2, "Имя должно быть не менее 2 символов"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  message: z.string().optional(),
});

const Contacts = () => {
  const { toast } = useToast();
  const { sendMessage, loading } = useTelegram();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const telegramMessage = `
      <b>Новая заявка с сайта!</b>
      <b>Имя:</b> ${values.name}
      <b>Телефон:</b> ${values.phone}
      <b>Сообщение:</b> ${values.message || "Нет"}
    `;

    await sendMessage(telegramMessage);

    toast({
      title: "Заявка отправлена!",
      description: "Мы скоро свяжемся с вами.",
    });

    form.reset();
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />

      <section className="py-12 md:py-16 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Контакты</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Свяжитесь с нами удобным способом. Работаем по всей России.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Данные для связи</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Bot className="h-6 w-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">Telegram</h3>
                      <a
                        href="https://t.me/fast_pereezd"
                        className="text-muted-foreground hover:text-primary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        @fast_pereezd
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <a
                        href="mailto:hello@casadigital.ru"
                        className="text-muted-foreground hover:text-primary"
                      >
                        hello@casadigital.ru
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Режим работы</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-4">
                    <Clock className="h-6 w-6 text-primary" />
                    <div>
                      <p className="font-semibold">
                        Прием заявок: Круглосуточно, без выходных
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Консультации: пн-пт 9:00-21:00
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Форма заявки</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ваше имя</FormLabel>
                          <FormControl>
                            <Input placeholder="Иван" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Номер телефона</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="+7 (999) 123-45-67"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Сообщение (необязательно)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Детали вашего переезда..."
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={loading} className="w-full">
                      {loading ? "Отправка..." : "Отправить заявку"}
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <StickyButton />
    </div>
  );
};

export default Contacts;
