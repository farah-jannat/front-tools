import { Component } from "react";
import Profile from "./components/profile";
import Interest from "./components/interest";
import Settings from "./components/settings";

export const tabForm = [
  {
    name: "profile",
    component: Profile,
  },
  {
    name: "interest",
    component: Interest,
  },
  {
    name: "settings",
    component: Settings,
  },
];
