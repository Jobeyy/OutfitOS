import NavBar from "@/components/NavBar";
import ClosetView from "@/components/ClosetView";

export default function ClosetPage() {
  return (
    <main className="h-screen bg-background text-text overflow-hidden">
      <NavBar />

       This is the scroll container 
      <div className="h-[calc(100vh-64px)] overflow-y-auto overflow-x-hidden px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Your Closet</h1>
            <p className="text-text/70">
              Upload clothing items and keep everything organized for outfit generation.
            </p>
          </div>

          <ClosetView />
        </div>
      </div>
    </main>
  );
}
