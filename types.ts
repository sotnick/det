
export interface ComponentResult {
  name: string;
  type: string;
  package: string;
  marking: string;
  description: string;
  pinout: string[];
  equivalents: string[];
  confidence: number;
}

export enum SearchMode {
  MANUAL = 'manual',
  IMAGE = 'image'
}

export const COMMON_PACKAGES = [
  "SOT-23", "SOT-223", "SOT-89", "TO-92", "TO-220", "TO-252 (DPAK)", 
  "TO-263 (D2PAK)", "SOIC-8", "SOIC-14", "TSSOP-8", "0603", "0805", 
  "1206", "SOD-123", "SOD-323", "SOD-523", "SMA (DO-214AC)", "SMB", "SMC"
];
