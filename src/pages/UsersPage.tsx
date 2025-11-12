import { useState } from "react";
import Navbar from "../components/Navbar";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import Sidebar from "../components/Sidebar";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, createUser, updateUser, deleteUser } from "../services/userService";
import type { User } from "../services/userService";

export default function UsersPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);

  const queryClient = useQueryClient();

  // Fetch all users
  const { data: users = [], isLoading, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  // Mutation: Add user
  const addUserMutation = useMutation({
    mutationFn: (user: Omit<User, "id">) => createUser(user),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"]}),
  });

  // Mutation: Update user
  const updateUserMutation = useMutation({
    mutationFn: (user: User) => updateUser(user.id, user),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"]}),
  });

  // Mutation: Delete user
  const deleteUserMutation = useMutation({
    mutationFn: (id: string) => deleteUser(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"]}),
  });

  // Handlers
  const handleAddUser = () => {
    setUserToEdit(null);
    setIsFormOpen(true);
  };

  const handleSubmitUser = (user: Omit<User, "id">) => {
    if (userToEdit) {
      updateUserMutation.mutate({ ...user, id: userToEdit.id });
    } else {
      addUserMutation.mutate(user);
    }
    setIsFormOpen(false);
  };

  const handleEditUser = (user: User) => {
    setUserToEdit(user);
    setIsFormOpen(true);
  };

  const handleDeleteUser = (id: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (confirmed) deleteUserMutation.mutate(id);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-6 flex-1">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">User List</h2>
            <button
              onClick={handleAddUser}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              + Add User
            </button>
          </div>

          {isLoading && <p>Loading users...</p>}
          {isError && <p>Error: {(error as Error).message}</p>}

          {!isLoading && !isError && (
            <UserTable users={users} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          )}

          {isFormOpen && (
            <UserForm
              userToEdit={userToEdit}
              onSubmit={handleSubmitUser}
              onCancel={() => setIsFormOpen(false)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
