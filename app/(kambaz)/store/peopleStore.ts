"use client";

import { create } from "zustand";
import usersJson from "../database/users.json";
import type { User } from "../account/AccountContext";

type PeopleStore = {
  users: User[];
  addUser: (user: User) => void;
};

export const usePeopleStore = create<PeopleStore>((set) => ({
  users: usersJson,
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),
}));
