"use client";

import { useState } from "react";
import { Property } from "@/types/property";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  property: Property;
  onCardClick: (property: Property) => void;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
}

export function PropertyCard({
  property,
  onCardClick,
  onWishlistToggle,
  isWishlisted,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWishlistToggle(property.id);
  };

  return (
    <div
      className="group cursor-pointer hover-lift"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onCardClick(property)}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-all duration-200">
        {/* Image Carousel */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-400"
            style={{
              transform: isHovered ? "scale(1.03)" : "scale(1)",
              filter: "saturate(1.05) contrast(1.02)",
            }}
          />

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-150"
          >
            <Heart
              className={`w-5 h-5 transition-all duration-150 ${
                isWishlisted
                  ? "fill-[#FF385C] text-[#FF385C] scale-110"
                  : "text-[#1A1A1A]"
              }`}
            />
          </button>

          {/* Superhost Badge */}
          {property.host.isSuperhost && (
            <Badge className="absolute top-3 left-3 bg-white text-[#1A1A1A] font-semibold border-0">
              Superhost
            </Badge>
          )}

          {/* Carousel Navigation */}
          {property.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                onClick={handlePrevImage}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                onClick={handleNextImage}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>

              {/* Dot Indicators */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {property.images.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      index === currentImageIndex
                        ? "w-6 bg-white"
                        : "w-1.5 bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Card Content */}
        <div className="p-4 space-y-2">
          {/* Location & Rating */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-semibold text-base text-[#1A1A1A] truncate">
                {property.location}
              </h3>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="w-4 h-4 fill-[#1A1A1A] text-[#1A1A1A]" />
              <span className="text-sm font-semibold text-[#1A1A1A]">
                {property.rating}
              </span>
              <span className="text-sm text-[#717171]">
                ({property.reviewCount})
              </span>
            </div>
          </div>

          {/* Title */}
          <p className="text-sm text-[#717171] line-clamp-1">{property.title}</p>

          {/* Property Details */}
          <p className="text-sm text-[#717171]">
            {property.guests} guests · {property.bedrooms} bedrooms · {property.beds} beds
          </p>

          {/* Price */}
          <div className="pt-2">
            <p className="text-[#1A1A1A]">
              <span className="font-semibold text-base">${property.price}</span>
              <span className="text-sm text-[#717171]"> / night</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
