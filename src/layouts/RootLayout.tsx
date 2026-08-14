import { Outlet } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { AddEditMediaModal } from "@/components/AddEditMediaModal";
import { useAddMedia } from "@/contexts/AddMediaContext";

const RootLayout = () => {
  const { addOpen, setAddOpen } = useAddMedia();

  return (
    <div className="flex min-h-screen flex-col bg-void text-ink">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <AuthModal />
      <AddEditMediaModal open={addOpen} onClose={() => setAddOpen(false)} onSaved={() => {}} />
    </div>
  );
};

export default RootLayout;
