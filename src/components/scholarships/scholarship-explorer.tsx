"use client";

import { useState } from 'react';
import { mockScholarships } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Award, Building, DollarSign, ExternalLink, Filter } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import Link from 'next/link';

export default function ScholarshipExplorer() {
  const [searchTerm, setSearchTerm] = useState('');
  // In a real app, these would be dynamic filters
  const [filters, setFilters] = useState({
      gender: 'all',
      category: 'all',
      income: 'all'
  });

  const filteredScholarships = mockScholarships.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.provider.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Filter className="w-5 h-5"/> Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div>
                <label className="text-sm font-medium">Search</label>
                <Input placeholder="Keywords..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Income Level</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2"><Checkbox id="income1" /><label htmlFor="income1">Below 2 LPA</label></div>
                <div className="flex items-center space-x-2"><Checkbox id="income2" /><label htmlFor="income2">2-5 LPA</label></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Category</h4>
               <div className="space-y-2">
                <div className="flex items-center space-x-2"><Checkbox id="cat1" /><label htmlFor="cat1">General</label></div>
                <div className="flex items-center space-x-2"><Checkbox id="cat2" /><label htmlFor="cat2">OBC</label></div>
                <div className="flex items-center space-x-2"><Checkbox id="cat3" /><label htmlFor="cat3">SC/ST</label></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-3 space-y-6">
        {filteredScholarships.map(scholarship => (
          <Card key={scholarship.id}>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-3"><Award className="w-6 h-6 text-primary"/>{scholarship.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 pt-1"><Building className="w-4 h-4"/>{scholarship.provider}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p><strong>Eligibility:</strong> {scholarship.eligibility}</p>
              <p className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-600"/> 
                <strong>Amount:</strong> {scholarship.amount}
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <Link href={scholarship.link} target="_blank" rel="noopener noreferrer">
                    Apply Now <ExternalLink className="ml-2 w-4 h-4"/>
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
         {filteredScholarships.length === 0 && (
            <div className="text-center py-12">
                <h3 className="text-xl font-semibold">No scholarships found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
            </div>
        )}
      </div>
    </div>
  );
}
