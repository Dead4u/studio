import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockScholarships } from '@/lib/mock-data';
import { ArrowRight, Award } from 'lucide-react';
import Link from 'next/link';

export default function ScholarshipsPreview() {
  const scholarships = mockScholarships.slice(0, 2);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Scholarships</CardTitle>
        <CardDescription>Available financial aid and schemes.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {scholarships.map((s) => (
            <li key={s.id} className="flex items-start gap-3">
              <Award className="h-5 w-5 text-accent-foreground mt-1 shrink-0" />
              <div>
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-muted-foreground">{s.provider}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
         <Button asChild className="w-full" variant="secondary">
            <Link href="/scholarships">
                Explore Scholarships <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
