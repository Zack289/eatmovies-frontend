import { createContext, useContext, useState, ReactNode } from "react";

interface AddMediaContextValue {
  addOpen: boolean;
  setAddOpen: (value: boolean) => void;
}

const AddMediaContext = createContext<AddMediaContextValue | undefined>(undefined);

export const AddMediaProvider = ({ children }: { children: ReactNode }) => {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <AddMediaContext.Provider value={{ addOpen, setAddOpen }}>
      {children}
    </AddMediaContext.Provider>
  );
};

export const useAddMedia = () => {
  const ctx = useContext(AddMediaContext);
  if (!ctx) {
    console.error("useAddMedia must be used within AddMediaProvider");
    // Return a fallback to prevent errors
    return { addOpen: false, setAddOpen: () => {} };
  }
  return ctx;
};
