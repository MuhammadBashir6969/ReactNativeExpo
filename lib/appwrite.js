import { Client, Avatars, Account } from "react-native-appwrite";

export const client = new Client()
  .setProject("68ec9f2f00152d62ea61")
  .setPlatform("native.dev.bash");

export const account = new Account(client)  
export const avatars = new Avatars(client)
