"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CheckCircle, Briefcase, TrendingUp, ShieldCheck, School } from 'lucide-react';

const degreeData = [
  { name: 'Year 1', salary: 300000 },
  { name: 'Year 2', salary: 350000 },
  { name: 'Year 3', salary: 450000 },
  { name: 'Year 5', salary: 700000 },
  { name: 'Year 10', salary: 1500000 },
];

const skillData = [
  { name: 'Year 1', salary: 250000 },
  { name: 'Year 2', salary: 320000 },
  { name: 'Year 3', salary: 400000 },
  { name: 'Year 5', salary: 600000 },
  { name: 'Year 10', salary: 1000000 },
];

const InfoPoint = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div className="flex items-start gap-3">
        <div className="text-primary">{icon}</div>
        <span>{text}</span>
    </div>
);

export default function ComparisonTool() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Degree Pathway */}
      <Card className="border-primary border-2 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-3 text-primary"><School /> Graduation Degree</CardTitle>
          <CardDescription>The traditional path to a stable, long-term career.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="h-64">
            <h3 className="font-semibold mb-2 text-center">Salary Growth Curve</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={degreeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(value) => `₹${Number(value) / 100000}L`} />
                <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Salary']} />
                <Legend />
                <Line type="monotone" dataKey="salary" name="Degree Path" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
              <InfoPoint icon={<TrendingUp />} text="Higher long-term salary potential and career ceiling." />
              <InfoPoint icon={<ShieldCheck />} text="Greater job stability and access to corporate benefits." />
              <InfoPoint icon={<CheckCircle />} text="Opens doors for higher education (Masters, PhD) and research." />
          </div>
        </CardContent>
      </Card>

      {/* Skill Pathway */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-3"><Briefcase /> Short-Term Skill Course</CardTitle>
          <CardDescription>A faster route to employment with practical, in-demand skills.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="h-64">
             <h3 className="font-semibold mb-2 text-center">Salary Growth Curve</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={skillData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(value) => `₹${Number(value) / 100000}L`} />
                <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Salary']} />
                <Legend />
                <Line type="monotone" dataKey="salary" name="Skill Path" stroke="hsl(var(--accent))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
              <InfoPoint icon={<TrendingUp />} text="Quicker entry into the job market and start earning sooner." />
              <InfoPoint icon={<ShieldCheck />} text="Focuses on specific, high-demand skills for immediate employability." />
              <InfoPoint icon={<CheckCircle />} text="Lower initial investment of time and money." />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
