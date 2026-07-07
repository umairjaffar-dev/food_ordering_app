/** One physical Shah G Foods location. Will map 1:1 to the `branches` SQL table in Step 2. */
export interface Branch {
  id: string;
  name: string;
  nameUr: string;
  address: string;
  addressUr: string;
  /** Latitude/longitude used for Haversine nearest-branch calculation (FR-C1). */
  lat: number;
  lng: number;
  isActive: boolean;
}
