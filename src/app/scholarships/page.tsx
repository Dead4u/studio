import ScholarshipExplorer from "@/components/scholarships/scholarship-explorer";

export default function ScholarshipsPage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                    Scholarship Explorer
                </h1>
                <p className="text-muted-foreground text-lg mt-2">
                    Find government scholarships, financial aid, and skill development programs.
                </p>
            </div>
            <ScholarshipExplorer />
        </div>
    )
}