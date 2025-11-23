import { useEffect, useState } from "react";
import { Tax } from "../types";
import { api } from "../utils/api";

export default function useTaxes() {
  const [taxes, setTaxes] = useState<Tax[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTaxes = async () => {
    const res = await api.get<Tax[]>("/taxes");
    setTaxes(res.data);
    setLoading(false);
  };

  const updateTax = async (id: number, updated: Tax) => {
    await api.put(`/taxes/${id}`, updated);
    fetchTaxes();
  };

  useEffect(() => {
    fetchTaxes();
  }, []);

  return { taxes, updateTax, loading };
}
