"use client";

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { Bot, MessageSquare, Send, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { getCareerSuggestion } from '@/app/actions';
import type { CareerPathOutput } from '@/ai/flows/ai-powered-career-suggestions';

type Message = {
  type: 'user' | 'bot' | 'bot-structured';
  text?: string;
  data?: CareerPathOutput;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { type: 'bot', text: 'Hello! How can I help you find the right career path today?' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dragControls = useDragControls();
  const constraintsRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { type: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await getCareerSuggestion(input);
    
    if (result.success) {
      const botMessage: Message = { type: 'bot-structured', data: result.data };
      setMessages((prev) => [...prev, botMessage]);
    } else {
      const errorMessage: Message = { type: 'bot', text: result.error };
      setMessages((prev) => [...prev, errorMessage]);
    }
    setIsLoading(false);
  };
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);


  return (
    <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-50">
      {!isOpen && (
        <motion.div
            initial={{ scale: 0, y: 100 }}
            animate={{ scale: 1, y: 0 }}
            className="absolute bottom-6 right-6 pointer-events-auto">
          <Button
            size="icon"
            className="rounded-full w-16 h-16 bg-primary hover:bg-primary/90 shadow-lg"
            onClick={() => setIsOpen(true)}
            aria-label="Open Chatbot"
          >
            <MessageSquare className="w-8 h-8" />
          </Button>
        </motion.div>
      )}

      {isOpen && (
        <motion.div
          drag
          dragListener={false}
          dragControls={dragControls}
          dragConstraints={constraintsRef}
          className="absolute bottom-6 right-6 w-[90vw] max-w-sm pointer-events-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
        >
          <Card className="shadow-2xl rounded-xl overflow-hidden">
            <CardHeader
              className="flex flex-row items-center justify-between p-4 bg-primary text-primary-foreground cursor-grab"
              onPointerDown={(e) => dragControls.start(e)}
            >
              <div className="flex items-center gap-3">
                <Bot className="w-6 h-6" />
                <CardTitle className="text-lg font-headline">Career Advisor</CardTitle>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 rounded-full hover:bg-primary/80"
                onClick={() => setIsOpen(false)}
                aria-label="Close Chatbot"
              >
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-96" ref={scrollAreaRef}>
                <div className="p-4 space-y-4">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={cn(
                        'flex items-end gap-2',
                        msg.type === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      <div
                        className={cn(
                          'max-w-xs md:max-w-md rounded-xl px-4 py-2',
                          msg.type === 'user'
                            ? 'bg-primary text-primary-foreground rounded-br-none'
                            : 'bg-muted text-muted-foreground rounded-bl-none'
                        )}
                      >
                       {msg.type === 'bot-structured' ? (
                          <div className="space-y-2">
                            <p className="font-bold">Here are some suggestions for you:</p>
                            <div>
                              <h4 className="font-semibold text-foreground">Career Paths</h4>
                              <ul className="list-disc list-inside">
                                {msg.data?.careerPaths.map(path => <li key={path}>{path}</li>)}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground">Suggested Courses</h4>
                               <ul className="list-disc list-inside">
                                {msg.data?.courses.map(course => <li key={course}>{course}</li>)}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground">Potential Colleges</h4>
                               <ul className="list-disc list-inside">
                                {msg.data?.colleges.map(college => <li key={college}>{college}</li>)}
                              </ul>
                            </div>
                          </div>
                        ) : (
                          <p>{msg.text}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                     <div className="flex items-end gap-2 justify-start">
                        <div className="max-w-xs md:max-w-md rounded-xl px-4 py-2 bg-muted text-muted-foreground rounded-bl-none flex items-center space-x-2">
                          <Loader2 className="w-4 h-4 animate-spin"/>
                          <span>Thinking...</span>
                        </div>
                      </div>
                  )}
                </div>
              </ScrollArea>
              <form onSubmit={handleSubmit} className="p-4 border-t flex items-center gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about career paths..."
                  className="flex-1"
                  aria-label="Your message"
                  disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                  <Send className="w-5 h-5" />
                  <span className="sr-only">Send Message</span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
