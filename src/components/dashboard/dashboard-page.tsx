import ProgressTracker from './progress-tracker';
import Recommendations from './recommendations';
import NearbyColleges from './nearby-colleges';
import ScholarshipsPreview from './scholarships-preview';
import SuccessStories from './success-stories';

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
          Welcome, Student!
        </h1>
        <p className="text-muted-foreground text-lg">
          Your personalized journey to a successful career starts here.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <ProgressTracker />
        </div>

        <div className="lg:col-span-2 space-y-6">
           <Recommendations />
           <SuccessStories />
        </div>

        <div className="lg:col-span-1 space-y-6">
           <NearbyColleges />
           <ScholarshipsPreview />
        </div>
      </div>
    </div>
  );
}
