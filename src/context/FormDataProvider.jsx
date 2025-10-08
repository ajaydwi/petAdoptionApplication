import { useState } from "react";
import { FormContext } from "./FormContext";

export default function FormDataProvider({ children }) {
  const [data, setData] = useState([
    {
      adopterName: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "(555) 123-4567",
      petName: "Buddy",
      petBreed: "Golden Retriever",
      petType: "Dog",
    },
  ]);

  return <FormContext value={{ data, setData }}>{children}</FormContext>;
}
