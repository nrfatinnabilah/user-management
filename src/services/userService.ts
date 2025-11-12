// src/services/userService.ts
export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  status?: string;
};

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const USERS_ENDPOINT = `${BASE_URL}/users`;

// export const getUsers = async (): Promise<User[]> => {
//   const response = await fetch(USERS_ENDPOINT);
//   if (!response.ok) throw new Error("Failed to fetch users");
//   return response.json();
// };
export const getUsers = async (id: string) => {
  const response = await fetch (`${BASE_URL}/users/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
}

export const createUser = async (userData: any) => {
  const response = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify(userData),
  });
  if (!response.ok){
    throw new Error('Failed to create user');
  }
  return response.json();
}

export const updateUser = async (id: string, userData: any) => {
  const response = await fetch(`${BASE_URL}/user/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    throw new Error('Failed to update user');
  }
  return response.json();
};


export const deleteUser = async (id: string) => {
  const response = await fetch(`${BASE_URL}/user/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete user');
  }
  return response.json();
};

