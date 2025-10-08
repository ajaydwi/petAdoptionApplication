import { createContext } from "react";

export const FormContext = createContext({
  adopterName: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  phone: "(555) 123-4567",
  petName: "Buddy",
  petBreed: "Golden Retriever",
  petType: "Dog",
});
