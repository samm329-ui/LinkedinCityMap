export interface Profile {
  id: string;
  name: string;
  linkedin: string;
  title: string;
  city: string;
  category: string;
  gender?: "male" | "female";
}

export interface CityCoord {
  lat: number;
  lng: number;
}

export interface CityGroup {
  city: string;
  lat: number;
  lng: number;
  profiles: Profile[];
  count: number;
  categories: Record<string, number>;
}

export interface FilterState {
  search: string;
  category: string;
  city: string;
}
