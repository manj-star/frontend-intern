export interface Tax {
  id: string;
  name: string;
  country: string;
  countryId?: string;
  gender?: string;
  entity?: string;
  requestDate?: string;
  createdAt?: string;
  date?: string;
  tax?: number;
}

export interface Country {
  id: string;
  name: string;
  country?: string;
}
