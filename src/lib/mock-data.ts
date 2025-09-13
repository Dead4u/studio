import type { College, Scholarship, QuizQuestion, SuccessStory } from './types';

export const mockColleges: College[] = [
  { id: '1', name: 'Govt. Degree College, Delhi', location: 'Delhi', stream: 'Science', fees: 15000, placements: 85, courses: ['B.Sc. Physics', 'B.Sc. Chemistry', 'B.Sc. Math'] },
  { id: '2', name: 'Govt. Arts College, Mumbai', location: 'Mumbai', stream: 'Arts', fees: 12000, placements: 70, courses: ['B.A. History', 'B.A. Economics', 'B.A. English'] },
  { id: '3', name: 'Govt. Commerce College, Bangalore', location: 'Bangalore', stream: 'Commerce', fees: 18000, placements: 90, courses: ['B.Com', 'BBA'] },
  { id: '4', name: 'Govt. Science College, Chennai', location: 'Chennai', stream: 'Science', fees: 16000, placements: 88, courses: ['B.Sc. Computer Science', 'B.Sc. Biology'] },
];

export const mockScholarships: Scholarship[] = [
  { id: '1', name: 'National Scholarship Scheme', provider: 'Government of India', eligibility: 'Merit-based, Income below 2LPA', amount: '₹10,000/year', link: '#' },
  { id: '2', name: 'State Merit Scholarship', provider: 'State Government', eligibility: 'Top 10% in 12th Board Exams', amount: '₹15,000/year', link: '#' },
  { id: '3', name: 'Inspire Scholarship', provider: 'DST, Govt. of India', eligibility: 'For Science students', amount: '₹80,000/year', link: '#' },
];

export const mockSuccessStories: SuccessStory[] = [
    { id: '1', name: 'Anjali Sharma', title: 'Software Engineer at TechCorp', story: 'From a small town to a leading tech company, my government college degree was the key.', imageId: 'success-story-2' },
    { id: '2', name: 'Rohan Verma', title: 'ISRO Scientist', story: 'The solid foundation in physics from my B.Sc. program helped me achieve my dream of working at ISRO.', imageId: 'success-story-1' },
];

export const mockQuizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What subjects do you enjoy the most?',
    options: [
      { text: 'Physics, Chemistry, Biology', stream: 'Science' },
      { text: 'History, Geography, Politics', stream: 'Arts' },
      { text: 'Economics, Business Studies', stream: 'Commerce' },
    ],
  },
  {
    id: 'q2',
    question: 'How do you prefer to solve problems?',
    options: [
      { text: 'With logic and experiments', stream: 'Science' },
      { text: 'By understanding people and societies', stream: 'Arts' },
      { text: 'Through financial analysis and strategy', stream: 'Commerce' },
    ],
  },
  {
    id: 'q3',
    question: 'What kind of work environment excites you?',
    options: [
      { text: 'A laboratory or a tech company', stream: 'Science' },
      { text: 'A museum, government office, or NGO', stream: 'Arts' },
      { text: 'A bank, a startup, or a corporation', stream: 'Commerce' },
    ],
  },
];
