import { useEffect, useState } from "react";
import { Country } from "../types";
import { api } from "../utils/api";

export default function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);

  const fetchCountries = async () => {
    const res = await api.get<Country[]>("/countries");
    setCountries(res.data);
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  return { countries };
}
