import { RestaurantCard } from "@/components/restaurant-card";
import { restaurants } from "@/lib/restaurants";

export function RestaurantGrid() {
  return (
    <section aria-labelledby="restaurant-finder-heading">
      <h2
        id="restaurant-finder-heading"
        className="mb-8 font-serif text-3xl font-bold text-black md:text-4xl"
      >
        Halal Restaurant Finder
      </h2>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </section>
  );
}
