"use client";

import { useEffect, useState } from "react";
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

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  type: string;
  preperedLanguage: string;
}

export default function UserData({ className }: { className?: string }) {
  const [data, setData] = useState<User[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<User>({
    _id: "",
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    type: "user",
    preperedLanguage: "",
  });

  const BASE_URL = "http://13.53.46.74:5000/api";
  const fetchData = async () => {
    const res = await fetch(`${BASE_URL}/users`, { cache: "no-store" });
    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setFormData({
      _id: "",
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      type: "user",
      preperedLanguage: "",
    });
    setIsAddModalOpen(true);
  };

  const handleSaveAdd = async () => {
    await fetch(`${BASE_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setIsAddModalOpen(false);
    fetchData();
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setFormData(user);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedUser) return;
    await fetch(`${BASE_URL}/users/${selectedUser._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setIsEditModalOpen(false);
    fetchData();
  };

  const handleDelete = (user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedUser) return;
    await fetch(`${BASE_URL}/users/${selectedUser._id}`, {
      method: "DELETE",
    });
    setIsDeleteModalOpen(false);
    fetchData();
  };

  return (
    <div className={cn("grid rounded-[10px] bg-white px-7.5 pb-4 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card", className)}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-body-2xlg font-bold text-dark dark:text-white">User List</h2>
        <button onClick={handleAdd} className="bg-green-500 text-white px-4 py-2 rounded">Add User</button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="border-none uppercase [&>th]:text-center">
            <TableHead className="!text-left">First Name</TableHead>
            <TableHead>Last Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Mobile</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Language</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((user) => (
            <TableRow key={user._id} className="text-center text-base font-medium text-dark dark:text-white">
              <TableCell className="!text-left">{user.firstName}</TableCell>
              <TableCell>{user.lastName}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.mobile}</TableCell>
              <TableCell>{user.type}</TableCell>
              <TableCell>{user.preperedLanguage}</TableCell>
              <TableCell className="flex gap-2 justify-center">
                <button onClick={() => handleEdit(user)} className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(user)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Add / Edit Modal */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black">
            <h3 className="text-lg font-bold mb-4">{isAddModalOpen ? "Add User" : "Edit User"}</h3>
            <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className="w-full border p-2 rounded mb-2" />
            <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="w-full border p-2 rounded mb-2" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full border p-2 rounded mb-2" />
            <input name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Mobile" className="w-full border p-2 rounded mb-2" />
            <select name="type" value={formData.type} onChange={handleChange} className="w-full border p-2 rounded mb-2">
              <option value="user">User</option>
              <option value="buisness">Business</option>
            </select>
            <input name="preperedLanguage" value={formData.preperedLanguage} onChange={handleChange} placeholder="Language" className="w-full border p-2 rounded mb-4" />

            <div className="flex justify-end gap-2">
              <button onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }} className="px-3 py-1 rounded bg-gray-300">Cancel</button>
              <button onClick={isAddModalOpen ? handleSaveAdd : handleSaveEdit} className="px-3 py-1 rounded bg-blue-500 text-white">Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black text-center">
            <h3 className="text-lg font-bold mb-4">Delete User</h3>
            <p className="mb-4">Are you sure you want to delete <strong>{selectedUser.firstName}</strong>?</p>
            <div className="flex justify-center gap-2">
              <button onClick={() => setIsDeleteModalOpen(false)} className="px-3 py-1 rounded bg-gray-300">Cancel</button>
              <button onClick={confirmDelete} className="px-3 py-1 rounded bg-red-500 text-white">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
