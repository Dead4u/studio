import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, CircleDashed, MousePointerSquareDashed } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { name: 'Take Quiz', status: 'complete' },
  { name: 'Choose Stream', status: 'complete' },
  { name: 'Select Course', status: 'current' },
  { name: 'Find Career', status: 'upcoming' },
];

export default function ProgressTracker() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Your Journey</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center">
          {steps.map((step, stepIdx) => (
            <div key={step.name} className={cn('flex items-center', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
              <div className="flex flex-col items-center text-center">
                <div className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center',
                  step.status === 'complete' ? 'bg-primary text-primary-foreground' : '',
                  step.status === 'current' ? 'border-2 border-primary bg-background' : '',
                  step.status === 'upcoming' ? 'border-2 border-dashed bg-background' : ''
                )}>
                  {step.status === 'complete' && <CheckCircle2 className="h-6 w-6" />}
                  {step.status === 'current' && <MousePointerSquareDashed className="h-6 w-6 text-primary animate-pulse" />}
                  {step.status === 'upcoming' && <CircleDashed className="h-6 w-6 text-muted-foreground" />}
                </div>
                <p className={cn(
                  "mt-2 text-sm font-medium",
                  step.status === 'current' ? 'text-primary' : 'text-foreground'
                )}>{step.name}</p>
              </div>

              {stepIdx !== steps.length - 1 ? (
                <div className={cn(
                  'flex-1 h-1 mx-4',
                   step.status === 'complete' ? 'bg-primary' : 'bg-border'
                )} />
              ) : null}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
