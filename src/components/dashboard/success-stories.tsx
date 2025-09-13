import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { mockSuccessStories } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SuccessStories() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Success Stories</CardTitle>
        <CardDescription>See where a government college degree can take you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Carousel opts={{ loop: true }}>
          <CarouselContent>
            {mockSuccessStories.map((story) => {
              const image = PlaceHolderImages.find(img => img.id === story.imageId);
              return (
                <CarouselItem key={story.id}>
                  <div className="md:flex gap-6 items-center">
                    {image && (
                      <div className="w-full md:w-1/3 shrink-0 mb-4 md:mb-0">
                         <Image
                            src={image.imageUrl}
                            alt={story.name}
                            width={600}
                            height={400}
                            className="rounded-lg object-cover aspect-[3/2]"
                            data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                    <div className="flex-1">
                        <blockquote className="text-lg font-semibold leading-snug">
                            &ldquo;{story.story}&rdquo;
                        </blockquote>
                        <p className="mt-4 font-bold text-primary">{story.name}</p>
                        <p className="text-sm text-muted-foreground">{story.title}</p>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </CardContent>
    </Card>
  );
}
