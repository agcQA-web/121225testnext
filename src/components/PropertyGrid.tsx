"use client";

import { Property } from "@/types/property";
import { PropertyCard } from "./PropertyCard";

interface PropertyGridProps {
  properties: Property[];
  onCardClick: (property: Property) => void;
  onWishlistToggle: (propertyId: string) => void;
  wishlistedIds: Set<string>;
}

export function PropertyGrid({
  properties,
  onCardClick,
  onWishlistToggle,
  wishlistedIds,
}: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center space-y-4 max-w-md">
          <h3 className="font-display font-semibold text-2xl text-[#1A1A1A]">
            No properties found
          </h3>
          <p className="text-[#717171]">
            Try adjusting your filters or search criteria to find more properties.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
      {properties.map((property, index) => (
        <div
          key={property.id}
          className="animate-in fade-in slide-in-from-bottom-4"
          style={{
            animationDelay: `${index * 50}ms`,
            animationFillMode: "backwards",
          }}
        >
          <PropertyCard
            property={property}
            onCardClick={onCardClick}
            onWishlistToggle={onWishlistToggle}
            isWishlisted={wishlistedIds.has(property.id)}
          />
        </div>
      ))}
    </div>
  );
}
