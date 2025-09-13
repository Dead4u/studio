"use client";

import { useState } from 'react';
import { mockColleges } from '@/lib/mock-data';
import type { College } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { MapPin, BookOpen, GraduationCap, Percent, BadgeIndianRupee } from 'lucide-react';
import { Badge } from '../ui/badge';

export default function CollegeFinder() {
  const [colleges, setColleges] = useState<College[]>(mockColleges);
  const [searchTerm, setSearchTerm] = useState('');
  const [stream, setStream] = useState('All');
  const [fees, setFees] = useState([20000]);

  const filteredColleges = colleges
    .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(c => stream === 'All' || c.stream === stream)
    .filter(c => c.fees <= fees[0]);

  return (
    <div>
      <Card className="mb-8">
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium mb-1">Search College</label>
            <Input id="search" placeholder="Enter college name..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
          <div>
            <label htmlFor="stream" className="block text-sm font-medium mb-1">Stream</label>
            <Select value={stream} onValueChange={setStream}>
              <SelectTrigger id="stream">
                <SelectValue placeholder="Select Stream" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Streams</SelectItem>
                <SelectItem value="Science">Science</SelectItem>
                <SelectItem value="Arts">Arts</SelectItem>
                <SelectItem value="Commerce">Commerce</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Max Fees: ₹{fees[0].toLocaleString()}</label>
            <Slider value={fees} onValueChange={setFees} max={50000} step={1000} />
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredColleges.map(college => (
          <Card key={college.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">{college.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 pt-1"><MapPin className="w-4 h-4" /> {college.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
               <div className="flex items-center gap-2 text-sm"><GraduationCap className="w-4 h-4 text-primary" /> <strong>Stream:</strong> <Badge>{college.stream}</Badge></div>
               <div className="flex items-center gap-2 text-sm"><BadgeIndianRupee className="w-4 h-4 text-primary" /> <strong>Fees:</strong> ₹{college.fees.toLocaleString()}/year</div>
               <div className="flex items-center gap-2 text-sm"><Percent className="w-4 h-4 text-primary" /> <strong>Placements:</strong> {college.placements}%</div>
               <div>
                <h4 className="font-semibold flex items-center gap-2 text-sm mb-2"><BookOpen className="w-4 h-4 text-primary" /> Courses Offered:</h4>
                <div className="flex flex-wrap gap-2">
                    {college.courses.map(course => <Badge key={course} variant="secondary">{course}</Badge>)}
                </div>
               </div>
            </CardContent>
          </Card>
        ))}
        {filteredColleges.length === 0 && (
            <div className="md:col-span-2 lg:col-span-3 text-center py-12">
                <h3 className="text-xl font-semibold">No colleges found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
            </div>
        )}
      </div>
    </div>
  );
}
