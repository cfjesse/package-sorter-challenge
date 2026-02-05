export enum PackageType {
  STANDARD = 'standard',
  SPECIAL = 'special',
  REJECTED = 'rejected'
}

export interface Package {
  id?: string;
  width: number;
  height: number;
  length: number;
  mass: number;
  destination: string;
  type?: PackageType;
}
