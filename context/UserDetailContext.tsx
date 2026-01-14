"use client";

import { createContext } from "react";

export const UserDetailsContext = createContext({
  userDetail: null,
  setUserDetail: (_value: any) => {},
});
