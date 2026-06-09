import { RestaurantGrid } from "@/components/restaurant-grid";

export default function HalalTripPage() {
  return (
    <main className="min-h-screen bg-halal-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <header className="mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-black/60">
            Welcome to
          </p>
          <h1 className="font-serif text-4xl font-bold text-black md:text-5xl">
            HalalTrip
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-lg text-black/70">
            Plan your journey with confidence. Browse halal-certified restaurants
            and book your table in seconds.
          </p>
        </header>

        <RestaurantGrid />
      </div>
    </main>
  );
}
