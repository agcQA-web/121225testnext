"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Waves, Mountain, Building2, TreePine, Sparkles } from "lucide-react";

interface FilterSidebarProps {
  onFilterChange: (filters: {
    categories: string[];
    priceRange: [number, number];
    amenities: string[];
    propertyTypes: string[];
  }) => void;
}

const categories = [
  { id: "beachfront", label: "Beachfront", icon: Waves },
  { id: "cabins", label: "Cabins", icon: Mountain },
  { id: "trending", label: "Trending", icon: Sparkles },
  { id: "urban", label: "Urban", icon: Building2 },
  { id: "nature", label: "Nature", icon: TreePine },
  { id: "luxury", label: "Luxury", icon: Home },
];

const amenitiesList = [
  "WiFi",
  "Kitchen",
  "Pool",
  "Parking",
  "Air Conditioning",
  "Heating",
  "Workspace",
  "Gym",
  "Hot Tub",
  "Fireplace",
];

const propertyTypesList = [
  "Villa",
  "Cabin",
  "Apartment",
  "House",
  "Loft",
  "Penthouse",
  "Treehouse",
  "Farmhouse",
];

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>([]);

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter((c) => c !== categoryId)
      : [...selectedCategories, categoryId];
    setSelectedCategories(newCategories);
    applyFilters(newCategories, priceRange, selectedAmenities, selectedPropertyTypes);
  };

  const handlePriceChange = (value: number[]) => {
    const newRange: [number, number] = [value[0], value[1]];
    setPriceRange(newRange);
    applyFilters(selectedCategories, newRange, selectedAmenities, selectedPropertyTypes);
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter((a) => a !== amenity)
      : [...selectedAmenities, amenity];
    setSelectedAmenities(newAmenities);
    applyFilters(selectedCategories, priceRange, newAmenities, selectedPropertyTypes);
  };

  const handlePropertyTypeToggle = (type: string) => {
    const newTypes = selectedPropertyTypes.includes(type)
      ? selectedPropertyTypes.filter((t) => t !== type)
      : [...selectedPropertyTypes, type];
    setSelectedPropertyTypes(newTypes);
    applyFilters(selectedCategories, priceRange, selectedAmenities, newTypes);
  };

  const applyFilters = (
    categories: string[],
    price: [number, number],
    amenities: string[],
    types: string[]
  ) => {
    onFilterChange({
      categories,
      priceRange: price,
      amenities,
      propertyTypes: types,
    });
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 1000]);
    setSelectedAmenities([]);
    setSelectedPropertyTypes([]);
    onFilterChange({
      categories: [],
      priceRange: [0, 1000],
      amenities: [],
      propertyTypes: [],
    });
  };

  return (
    <div className="w-80 bg-white rounded-2xl shadow-sm border border-[#EBEBEB] p-6 space-y-8 sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto">
      {/* Categories */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-lg text-[#1A1A1A]">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategories.includes(category.id);
            return (
              <Badge
                key={category.id}
                variant={isSelected ? "default" : "outline"}
                className={`cursor-pointer px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? "bg-[#FF385C] hover:bg-[#E31C5F] text-white border-[#FF385C]"
                    : "bg-white hover:bg-gray-50 text-[#484848] border-[#EBEBEB]"
                }`}
                onClick={() => handleCategoryToggle(category.id)}
              >
                <Icon className="w-4 h-4 mr-2" />
                {category.label}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-lg text-[#1A1A1A]">Price Range</h3>
        <div className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={handlePriceChange}
            max={1000}
            step={10}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#484848]">${priceRange[0]}</span>
            <span className="text-[#717171]">per night</span>
            <span className="text-[#484848]">${priceRange[1]}+</span>
          </div>
        </div>
      </div>

      {/* Property Types */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-lg text-[#1A1A1A]">Property Type</h3>
        <div className="space-y-3">
          {propertyTypesList.map((type) => (
            <div key={type} className="flex items-center space-x-3">
              <Checkbox
                id={`type-${type}`}
                checked={selectedPropertyTypes.includes(type)}
                onCheckedChange={() => handlePropertyTypeToggle(type)}
                className="border-[#EBEBEB]"
              />
              <label
                htmlFor={`type-${type}`}
                className="text-sm text-[#484848] cursor-pointer flex-1"
              >
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-lg text-[#1A1A1A]">Amenities</h3>
        <div className="space-y-3">
          {amenitiesList.map((amenity) => (
            <div key={amenity} className="flex items-center space-x-3">
              <Checkbox
                id={`amenity-${amenity}`}
                checked={selectedAmenities.includes(amenity)}
                onCheckedChange={() => handleAmenityToggle(amenity)}
                className="border-[#EBEBEB]"
              />
              <label
                htmlFor={`amenity-${amenity}`}
                className="text-sm text-[#484848] cursor-pointer flex-1"
              >
                {amenity}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={clearFilters}
      >
        Clear All Filters
      </Button>
    </div>
  );
}
