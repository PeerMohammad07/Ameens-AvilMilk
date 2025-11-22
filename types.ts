export interface MenuItem {
  id: number;
  name: string;
  description: string;
  image: string;
  isNew?: boolean;
}

export interface LocationItem {
  id: number;
  name: string;
  tag: string;
  image: string;
}

export interface FeatureItem {
  id: number;
  title: string;
  icon: React.ReactNode;
}
