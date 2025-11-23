import { useMemo, useState } from "react";
import useTaxes from "../hooks/useTaxes";
import useCountries from "../hooks/useCountries";
import { Tax } from "../types";
import { ColumnDef } from "@tanstack/react-table";
import Table from "../components/Table";
import EditModal from "../components/EditModal";

export default function TaxesPage() {
  const { taxes, updateTax, loading } = useTaxes();
  const { countries } = useCountries();
  const [selected, setSelected] = useState<Tax | null>(null);

  const columns: ColumnDef<Tax>[] = useMemo(
    () => [
      { accessorKey: "name", header: "Name" },
      { accessorKey: "country", header: "Country" },
      {
        header: "Actions",
        cell: ({ row }) => (
          <button
            className="text-blue-600"
            onClick={() => setSelected(row.original)}
          >
            ✏️ Edit
          </button>
        ),
      },
    ],
    []
  );

  const handleSave = async (form: { name: string; country: string }) => {
    if (selected) {
      await updateTax(selected.id, { ...selected, ...form });
      setSelected(null);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Taxes</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <Table<Tax> data={taxes} columns={columns} />
      )}

      <EditModal
        open={!!selected}
        onClose={() => setSelected(null)}
        data={selected}
        onSave={handleSave}
        countries={countries}
      />
    </div>
  );
}
