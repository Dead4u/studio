import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockColleges } from '@/lib/mock-data';
import { ArrowRight, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function NearbyColleges() {
  const colleges = mockColleges.slice(0, 3);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Nearby Colleges</CardTitle>
        <CardDescription>Top government colleges in your area.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {colleges.map((college) => (
            <li key={college.id} className="flex items-start gap-3">
               <MapPin className="h-5 w-5 text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold">{college.name}</p>
                <p className="text-sm text-muted-foreground">{college.location}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
            <Link href="/colleges">
                Find More Colleges <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
