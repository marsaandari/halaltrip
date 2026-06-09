import { Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Restaurant } from "@/lib/restaurants";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${
            index < rating
              ? "fill-black text-black"
              : "fill-none text-black/25"
          }`}
        />
      ))}
    </div>
  );
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Card className="overflow-hidden border-none bg-transparent shadow-none">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
        <div
          className="h-full w-full"
          style={{ backgroundColor: restaurant.imageColor }}
          role="img"
          aria-label={`${restaurant.name} photo placeholder`}
        />
        {restaurant.halalCertified && (
          <Badge className="absolute right-3 top-3 border-none bg-halal-badge px-3 py-1 font-serif text-sm font-normal text-black shadow-sm">
            Halal Certified
          </Badge>
        )}
      </div>

      <div className="mt-4 flex items-end justify-between gap-4">
        <div className="space-y-2">
          <h3 className="font-serif text-xl font-bold text-black">
            {restaurant.name}
          </h3>
          <StarRating rating={restaurant.rating} />
        </div>

        <Button
          className="shrink-0 rounded-full bg-halal-blue px-6 py-2 font-serif text-base font-normal text-white hover:bg-halal-blue/90"
        >
          Book Now
        </Button>
      </div>
    </Card>
  );
}
