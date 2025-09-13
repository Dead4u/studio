import { Compass } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Career Compass Home">
      <Compass className="h-8 w-8 text-primary" />
      <span className="text-2xl font-semibold font-headline text-foreground">
        Career Compass
      </span>
    </Link>
  );
}
