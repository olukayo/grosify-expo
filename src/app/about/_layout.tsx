import { Stack } from "expo-router";
import React from "react";
import { ClerkProvider } from "@clerk/expo";
import {tokenCache} from "@clerk/expo/token-cache";


const _layout = () => {
  return (

      <Stack screenOptions={{ headerShown: false }} />

  );
};

export default _layout;
