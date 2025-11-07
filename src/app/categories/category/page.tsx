"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const CategoryPage = ({ className }: { className?: string }) => {
  const [data, setData] = useState<any[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [newCategoryName, setNewCategoryName] = useState("");

  const BASE_URL = "http://13.53.46.74:5000/api";

  const fetchData = async () => {
    const res = await fetch(`${BASE_URL}/category`, {
      cache: "no-store",
    });
    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Open edit modal
  const handleEdit = (cat: any) => {
    setSelectedCategory(cat);
    setIsEditModalOpen(true);
  };

  // Save edited category
  const handleSave = async () => {
    if (!selectedCategory) return;

    await fetch(`${BASE_URL}/category/${selectedCategory._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryName: selectedCategory.categoryName }),
    });

    setIsEditModalOpen(false);
    fetchData();
  };

  // Open delete modal
  const handleDelete = (cat: any) => {
    setSelectedCategory(cat);
    setIsDeleteModalOpen(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    if (!selectedCategory) return;

    await fetch(`${BASE_URL}/category/${selectedCategory._id}`, {
      method: "DELETE",
    });

    setIsDeleteModalOpen(false);
    fetchData();
  };

  // Add new category
  const handleAddCategory = async () => {
    if (!newCategoryName) return;

    await fetch(`${BASE_URL}/category`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryName: newCategoryName }),
    });

    setNewCategoryName("");
    setIsAddModalOpen(false);
    fetchData();
  };

  return (
    <>
      <Breadcrumb pageName="Category" />

      <div
        className={cn(
          "grid rounded-[10px] bg-white px-7.5 pb-4 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card",
          className
        )}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-body-2xlg font-bold text-dark dark:text-white">
            Categories
          </h2>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Add Category
          </button>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="border-none uppercase [&>th]:text-center">
              <TableHead className="!text-left">Category Name</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.map((cat: any) => (
              <TableRow
                key={cat._id}
                className="text-base font-medium text-dark dark:text-white"
              >
                <TableCell className="!text-left">{cat.categoryName}</TableCell>
                <TableCell className="flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cat)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && selectedCategory && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black">
            <h3 className="text-lg font-bold mb-4">Edit Category</h3>
            <input
              type="text"
              value={selectedCategory.categoryName}
              onChange={(e) =>
                setSelectedCategory({ ...selectedCategory, categoryName: e.target.value })
              }
              className="w-full border p-2 rounded mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-3 py-1 rounded bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-3 py-1 rounded bg-blue-500 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && selectedCategory && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-center text-black">
            <h3 className="text-lg font-bold mb-4">Delete Category</h3>
            <p className="mb-4">
              Are you sure you want to delete <strong>{selectedCategory.categoryName}</strong>?
            </p>
            <div className="flex justify-center gap-2">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-3 py-1 rounded bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-3 py-1 rounded bg-red-500 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black">
            <h3 className="text-lg font-bold mb-4">Add Category</h3>
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Enter category name"
              className="w-full border p-2 rounded mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-3 py-1 rounded bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCategory}
                className="px-3 py-1 rounded bg-green-500 text-white"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CategoryPage;
