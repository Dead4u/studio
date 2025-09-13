"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { getQna } from '@/app/actions';
import type { QnaOutput } from '@/ai/flows/qna-flow';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  topic: z.string().min(3, "Please provide a topic (at least 3 characters)."),
});

export default function QnaGenerator() {
  const [result, setResult] = useState<QnaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await getQna(values.topic);

    if (response.success) {
      setResult(response.data);
    } else {
      setError(response.error);
    }

    setIsLoading(false);
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Topic</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., 'The laws of thermodynamics' or 'Indian Independence Movement'"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                   <>
                    <Sparkles className="mr-2 h-4 w-4" />
                     Generate Q&A
                   </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {error && <p className="text-destructive text-center mt-4">{error}</p>}

      {result && (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Generated Q&A</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold text-primary mb-2">Question:</h3>
                    <p>{result.question}</p>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold text-primary mb-2">Answer:</h3>
                    <p className="whitespace-pre-wrap">{result.answer}</p>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
