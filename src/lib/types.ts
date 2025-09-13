export type College = {
  id: string;
  name: string;
  location: string;
  stream: 'Arts' | 'Science' | 'Commerce';
  fees: number;
  placements: number; // percentage
  courses: string[];
};

export type Scholarship = {
  id: string;
  name:string;
  provider: string;
  eligibility: string;
  amount: string;
  link: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: {
    text: string;
    stream: 'Arts' | 'Science' | 'Commerce';
  }[];
};

export type SuccessStory = {
  id: string;
  name: string;
  title: string;
  story: string;
  imageId: string;
};
