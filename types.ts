
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface User {
  fullName: string;
  licenseNumber: string;
}

export interface ScoreRecord extends User {
  score: number;
  date: string;
}

export type AnswerSheet = {
  [key: number]: string;
};
