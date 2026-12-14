export interface CaseStudy {
  id: number;
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudiesData {
  caseStudies: CaseStudy[];
}

