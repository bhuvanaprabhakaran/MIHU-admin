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

interface Category {
  _id: string;
  categoryName: string;
  subcategories: string[];
}

const SubcategoryPage = ({ className }: { className?: string }) => {
  const [data, setData] = useState<Category[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("");
  const [selectedParentCategoryId, setSelectedParentCategoryId] = useState<string>("");
  const [oldSubcategoryName, setOldSubcategoryName] = useState<string>("");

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

  // Add Subcategory
  const handleAdd = () => {
    setSelectedSubcategory("");
    setSelectedParentCategoryId("");
    setIsAddModalOpen(true);
  };

  const handleAddSubcategory = async () => {
    if (!selectedSubcategory || !selectedParentCategoryId) return;

    const parentCat = data.find(cat => cat._id === selectedParentCategoryId);
    if (!parentCat) return;

    const updatedSubcategories = [...parentCat.subcategories, selectedSubcategory];

    await fetch(`${BASE_URL}/category/${selectedParentCategoryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subcategories: updatedSubcategories }),
    });

    setIsAddModalOpen(false);
    fetchData();
  };

  // Edit Subcategory
  const handleEdit = (cat: Category, sub: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory(sub);
    setOldSubcategoryName(sub); 
    setSelectedParentCategoryId(cat._id);
    setIsEditModalOpen(true);
  };

const handleSaveEdit = async () => {
  if (!selectedCategory || !selectedSubcategory) return;

  const oldCategoryId = selectedCategory._id;

  // If parent category changed
  if (oldCategoryId !== selectedParentCategoryId) {
    // Remove old subcategory from old category
    const updatedOldSubs = selectedCategory.subcategories.filter(
      sub => sub !== oldSubcategoryName
    );
    await fetch(`${BASE_URL}/category/${oldCategoryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subcategories: updatedOldSubs }),
    });

    // Add new/renamed subcategory to new category
    const newCategory = data.find(cat => cat._id === selectedParentCategoryId);
    const updatedNewSubs = [...(newCategory?.subcategories || []), selectedSubcategory];
    await fetch(`${BASE_URL}/category/${selectedParentCategoryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subcategories: updatedNewSubs }),
    });
  } else {
    // Parent not changed, just update name
    const updatedSubs = selectedCategory.subcategories.map(sub =>
      sub === oldSubcategoryName ? selectedSubcategory : sub
    );

    await fetch(`${BASE_URL}/category/${oldCategoryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subcategories: updatedSubs }),
    });
  }

  setIsEditModalOpen(false);
  fetchData();
};


  // Delete Subcategory
  const handleDelete = (cat: Category, sub: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory(sub);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedCategory || !selectedSubcategory) return;

    const updatedSubs = selectedCategory.subcategories.filter(sub => sub !== selectedSubcategory);

    await fetch(`${BASE_URL}/category/${selectedCategory._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subcategories: updatedSubs }),
    });

    setIsDeleteModalOpen(false);
    fetchData();
  };

  return (
    <>
      <Breadcrumb pageName="Subcategory" />

      <div
        className={cn(
          "grid rounded-[10px] bg-white px-7.5 pb-4 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card",
          className
        )}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-body-2xlg font-bold text-dark dark:text-white">
            Subcategories
          </h2>
          <button
            onClick={handleAdd}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Add Subcategory
          </button>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="border-none uppercase [&>th]:text-center">
              <TableHead className="!text-left">Subcategory Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.map((cat) =>
              cat.subcategories.map((sub: string, index: number) => (
                <TableRow
                  key={`${cat._id}-${index}`}
                  className="text-base font-medium text-dark dark:text-white"
                >
                  <TableCell className="!text-left">{sub}</TableCell>
                  <TableCell>{cat.categoryName}</TableCell>
                  <TableCell className="flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(cat, sub)}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat, sub)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black">
            <h3 className="text-lg font-bold mb-4">Add Subcategory</h3>
            <select
              value={selectedParentCategoryId}
              onChange={(e) => setSelectedParentCategoryId(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            >
              <option value="">Select Category</option>
              {data.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.categoryName}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={selectedSubcategory}
              onChange={(e) => setSelectedSubcategory(e.target.value)}
              placeholder="Enter subcategory name"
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
                onClick={handleAddSubcategory}
                className="px-3 py-1 rounded bg-green-500 text-white"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && selectedCategory && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black">
            <h3 className="text-lg font-bold mb-4">Edit Subcategory</h3>
            <select
              value={selectedParentCategoryId}
              onChange={(e) => setSelectedParentCategoryId(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            >
              {data.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.categoryName}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={selectedSubcategory}
              onChange={(e) => setSelectedSubcategory(e.target.value)}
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
                onClick={handleSaveEdit}
                className="px-3 py-1 rounded bg-blue-500 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && selectedCategory && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black text-center">
            <h3 className="text-lg font-bold mb-4">Delete Subcategory</h3>
            <p className="mb-4">
              Are you sure you want to delete <strong>{selectedSubcategory}</strong>?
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
    </>
  );
};

export default SubcategoryPage;
