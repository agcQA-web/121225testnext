"use client";

import { useState } from "react";
import { Property } from "@/types/property";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Users,
  Bed,
  Bath,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

interface QuickPreviewModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onCheckAvailability: (property: Property) => void;
}

export function QuickPreviewModal({
  property,
  isOpen,
  onClose,
  onCheckAvailability,
}: QuickPreviewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) return null;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        {/* Image Gallery */}
        <div className="relative aspect-[16/9] bg-gray-100">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
            style={{ filter: "saturate(1.05) contrast(1.02)" }}
          />

          {/* Navigation Buttons */}
          {property.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
                onClick={handlePrevImage}
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
                onClick={handleNextImage}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-[#1A1A1A]/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium">
                {currentImageIndex + 1} / {property.images.length}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="font-display font-bold text-2xl text-[#1A1A1A] mb-2">
                  {property.title}
                </h2>
                <p className="text-[#717171] flex items-center gap-2">
                  {property.location}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-[#1A1A1A] text-[#1A1A1A]" />
                <span className="font-semibold text-[#1A1A1A]">
                  {property.rating}
                </span>
                <span className="text-[#717171]">
                  ({property.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Property Stats */}
            <div className="flex items-center gap-6 text-[#484848]">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#717171]" />
                <span>{property.guests} guests</span>
              </div>
              <div className="flex items-center gap-2">
                <Bed className="w-5 h-5 text-[#717171]" />
                <span>
                  {property.bedrooms} bedrooms · {property.beds} beds
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="w-5 h-5 text-[#717171]" />
                <span>{property.bathrooms} bathrooms</span>
              </div>
            </div>
          </div>

          <div className="border-t border-[#EBEBEB]" />

          {/* Host Info */}
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={property.host.avatar} alt={property.host.name} />
              <AvatarFallback>{property.host.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-[#1A1A1A]">
                Hosted by {property.host.name}
              </p>
              {property.host.isSuperhost && (
                <Badge className="mt-1 bg-[#FF385C] text-white border-0">
                  Superhost
                </Badge>
              )}
            </div>
          </div>

          <div className="border-t border-[#EBEBEB]" />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-display font-semibold text-lg text-[#1A1A1A]">
              About this place
            </h3>
            <p className="text-[#484848] leading-relaxed">
              {property.description}
            </p>
          </div>

          <div className="border-t border-[#EBEBEB]" />

          {/* Amenities */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-lg text-[#1A1A1A]">
              What this place offers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 text-[#484848]"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF385C]" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#EBEBEB]" />

          {/* Price & CTA */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <div>
              <p className="text-[#1A1A1A]">
                <span className="font-display font-bold text-2xl">
                  ${property.price}
                </span>
                <span className="text-[#717171]"> / night</span>
              </p>
            </div>
            <Button
              onClick={() => onCheckAvailability(property)}
              className="bg-[#FF385C] hover:bg-[#E31C5F] text-white px-8 py-6 text-base font-semibold rounded-xl transition-all duration-200"
            >
              Check Availability
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
