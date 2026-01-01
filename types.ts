
export enum DesignStep {
  PROFILE = 0,
  STYLE = 1,
  UPLOAD = 2,
  GENERATING = 3,
  RESULT = 4
}

export enum AppState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  ERROR = 'ERROR'
}

export interface CatProfile {
  name: string;
  weight: string;
  circumference: string;
  breed: string;
}

export interface DesignPreset {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: string;
  tag: string;
}

export interface GeneratedResult {
  imageUrl: string;
  originalUrl: string;
  profile: CatProfile;
  style: DesignPreset;
}
