import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';

export default function Recommendations() {
  const confidence = 85;
  return (
    <Card className="bg-gradient-to-br from-card to-muted/50">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
            <Lightbulb className="w-8 h-8 text-accent-foreground" />
            <CardTitle className="font-headline text-2xl">Your Recommended Stream</CardTitle>
        </div>
        <CardDescription>Based on your quiz results, we think this is the best fit for you.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="text-4xl font-bold text-primary">Science</h3>
            <p className="text-muted-foreground">Confidence Score</p>
          </div>
          <Progress value={confidence} className="h-3" />
           <p className="text-right font-bold text-primary mt-1">{confidence}%</p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Potential Career Paths:</h4>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Software Engineer</Badge>
            <Badge variant="secondary">Doctor</Badge>
            <Badge variant="secondary">Research Scientist</Badge>
            <Badge variant="secondary">Data Analyst</Badge>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild variant="link" className="p-0">
          <Link href="/quiz">
            Retake the Quiz <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
