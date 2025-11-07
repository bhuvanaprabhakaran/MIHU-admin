"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export function Business({ className }: { className?: string }) {
  const [data, setData] = useState<any[]>([]);
  const BASE_URL = "http://13.53.46.74:5000";

  const fetchData = async () => {
    const res = await fetch(`${BASE_URL}/api/business`, { cache: "no-store" });
    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      className={cn(
        "grid rounded-[10px] bg-white px-7.5 pb-4 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card",
        className
      )}
    >
      <h2 className="mb-4 text-body-2xlg font-bold text-dark dark:text-white">
        Business List
      </h2>

      <Table>
        <TableHeader>
          <TableRow className="border-none uppercase [&>th]:text-center">
            <TableHead className="!text-left">Business Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Contact Number</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>City</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Logo</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((business: any) => (
            <TableRow
              key={business._id}
              className="text-base font-medium text-dark dark:text-white"
            >
              <TableCell className="!text-left">
                {business.businessName || "-"}
              </TableCell>
              <TableCell>
                {business.category?.categoryName || "-"}
              </TableCell>
              <TableCell>
                {business.contactNumber || "-"}
              </TableCell>
              <TableCell>{business.gender || "-"}</TableCell>
              <TableCell>{business.city || "-"}</TableCell>
              <TableCell>{business.email || "-"}</TableCell>
              <TableCell>
                {business.logo ? (
                  <img
                    src={`${BASE_URL}${business.logo}`}
                    alt="Logo"
                    className="h-10 w-10 rounded-full object-cover mx-auto"
                  />
                ) : (
                  "-"
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
