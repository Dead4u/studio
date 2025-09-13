"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, ExternalLink } from 'lucide-react';
import { getSkillSuggestion } from '@/app/actions';
import type { SkillSuggestionOutput } from '@/ai/flows/skill-suggestion-engine';
import Link from 'next/link';

const formSchema = z.object({
  profile: z.string().min(50, "Please provide a more detailed description (at least 50 characters)."),
});

export default function SkillSuggestionForm() {
  const [result, setResult] = useState<SkillSuggestionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      profile: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await getSkillSuggestion(values.profile);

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
                name="profile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Describe Yourself</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us about your interests, what you're good at, any hobbies, or past part-time work. For example: 'I enjoy fixing gadgets and have a knack for understanding how things work. I'm a good team player and have helped at my family's shop.'"
                        className="min-h-[150px]"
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
                    Generating Suggestions...
                  </>
                ) : (
                   <>
                    <Sparkles className="mr-2 h-4 w-4" />
                     Get AI Suggestions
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
                <CardTitle className="font-headline text-xl">Your Personalized Skill Pathway</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2">Recommended Courses &amp; Certifications:</h3>
                    <ul className="list-disc list-inside space-y-1">
                        {result.suggestions.map((suggestion, index) => (
                            <li key={index}>{suggestion}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Helpful Resources:</h3>
                    <div className="space-y-2">
                        {result.links.skillIndia && (
                            <Button asChild variant="link" className="p-0 justify-start">
                                <Link href={result.links.skillIndia} target="_blank" rel="noopener noreferrer">
                                    Skill India Portal <ExternalLink className="ml-2 w-4 h-4"/>
                                </Link>
                            </Button>
                        )}
                         {result.links.nsdcCourses && (
                            <Button asChild variant="link" className="p-0 justify-start">
                                <Link href={result.links.nsdcCourses} target="_blank" rel="noopener noreferrer">
                                    NSDC Courses <ExternalLink className="ml-2 w-4 h-4"/>
                                </Link>
                            </Button>
                        )}
                         {result.links.coursera && (
                            <Button asChild variant="link" className="p-0 justify-start">
                                <Link href={result.links.coursera} target="_blank" rel="noopener noreferrer">
                                    Coursera <ExternalLink className="ml-2 w-4 h-4"/>
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
