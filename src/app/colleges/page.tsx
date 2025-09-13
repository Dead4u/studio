import CollegeFinder from "@/components/colleges/college-finder";

export default function CollegesPage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                    College & Course Finder
                </h1>
                <p className="text-muted-foreground text-lg mt-2">
                    Search for government degree colleges near you.
                </p>
            </div>
            <CollegeFinder />
        </div>
    )
}