"use client";

import { useState, useMemo } from "react";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { FilterSidebar } from "@/components/FilterSidebar";
import { PropertyGrid } from "@/components/PropertyGrid";
import { QuickPreviewModal } from "@/components/QuickPreviewModal";
import { mockProperties } from "@/data/mockProperties";
import { Property } from "@/types/property";

export default function Page() {
  const [searchLocation, setSearchLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>([]);
  const [wishlistedIds, setWishlistedIds] = useState<Set<string>>(new Set());
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = (
    location: string,
    checkInDate: Date | undefined,
    checkOutDate: Date | undefined,
    guestCount: number
  ) => {
    setSearchLocation(location);
    setCheckIn(checkInDate);
    setCheckOut(checkOutDate);
    setGuests(guestCount);
  };

  const handleFilterChange = (filters: {
    categories: string[];
    priceRange: [number, number];
    amenities: string[];
    propertyTypes: string[];
  }) => {
    setSelectedCategories(filters.categories);
    setPriceRange(filters.priceRange);
    setSelectedAmenities(filters.amenities);
    setSelectedPropertyTypes(filters.propertyTypes);
  };

  const handleWishlistToggle = (propertyId: string) => {
    setWishlistedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  const handleCardClick = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleCheckAvailability = (property: Property) => {
    console.log("Check availability for:", property.title);
    // This would navigate to booking flow in a real app
    setIsModalOpen(false);
  };

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Location filter
      if (
        searchLocation &&
        !property.location.toLowerCase().includes(searchLocation.toLowerCase()) &&
        !property.title.toLowerCase().includes(searchLocation.toLowerCase())
      ) {
        return false;
      }

      // Guest filter
      if (property.guests < guests) {
        return false;
      }

      // Category filter
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.some((cat) =>
          property.category.some((propCat) =>
            propCat.toLowerCase().includes(cat.toLowerCase())
          )
        )
      ) {
        return false;
      }

      // Price filter
      if (property.price < priceRange[0] || property.price > priceRange[1]) {
        return false;
      }

      // Property type filter
      if (
        selectedPropertyTypes.length > 0 &&
        !selectedPropertyTypes.includes(property.propertyType)
      ) {
        return false;
      }

      // Amenities filter
      if (
        selectedAmenities.length > 0 &&
        !selectedAmenities.every((amenity) =>
          property.amenities.includes(amenity)
        )
      ) {
        return false;
      }

      return true;
    });
  }, [
    searchLocation,
    guests,
    selectedCategories,
    priceRange,
    selectedPropertyTypes,
    selectedAmenities,
  ]);

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Hero Search Bar */}
      <div className="pt-6 pb-8">
        <HeroSearchBar onSearch={handleSearch} />
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-10 pb-20">
        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <aside className="hidden lg:block flex-shrink-0">
            <FilterSidebar onFilterChange={handleFilterChange} />
          </aside>

          {/* Property Grid */}
          <main className="flex-1 min-w-0">
            <div className="mb-6">
              <h1 className="font-display font-bold text-3xl text-[#1A1A1A] mb-2">
                {searchLocation
                  ? `Stays in ${searchLocation}`
                  : "Explore amazing places"}
              </h1>
              <p className="text-[#717171]">
                {filteredProperties.length}{" "}
                {filteredProperties.length === 1 ? "property" : "properties"}{" "}
                available
              </p>
            </div>

            <PropertyGrid
              properties={filteredProperties}
              onCardClick={handleCardClick}
              onWishlistToggle={handleWishlistToggle}
              wishlistedIds={wishlistedIds}
            />
          </main>
        </div>
      </div>

      {/* Quick Preview Modal */}
      <QuickPreviewModal
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCheckAvailability={handleCheckAvailability}
      />
    </div>
  );
}
