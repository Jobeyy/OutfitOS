import NavBar from "@/components/NavBar";
//import UploadItemForm from "@/components/UploadItemForm";

export default function HomePage() {
  return (
    <main>
      <NavBar />
      <div className="mx-auto mt-10 max-w-3xl px-6 text-text">
        <h1 className="mb-6 text-4xl font-bold">Welcome to OutfitOS</h1>
        <p className="mb-4 text-lg">
          Mix and match outfits with the power of AI. Start by adding items to your closet and let OutfitOS suggest stylish combinations for any occasion.
        </p>
      </div>
    </main>
  );
}
