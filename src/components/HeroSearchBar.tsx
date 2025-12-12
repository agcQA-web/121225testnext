"use client";

import { useState } from "react";
import { Search, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";

interface HeroSearchBarProps {
  onSearch: (location: string, checkIn: Date | undefined, checkOut: Date | undefined, guests: number) => void;
}

export function HeroSearchBar({ onSearch }: HeroSearchBarProps) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(1);
  const [guestsOpen, setGuestsOpen] = useState(false);

  const handleSearch = () => {
    onSearch(location, checkIn, checkOut, guests);
  };

  return (
    <div className="sticky top-6 z-50 mx-auto max-w-4xl px-6 animate-in fade-in duration-200">
      <div className="bg-white/92 backdrop-blur-xl rounded-full shadow-lg border border-[#EBEBEB] p-2 flex items-center gap-2">
        {/* Location Input */}
        <div className="flex-1 flex items-center gap-3 px-4 py-2 hover:bg-gray-50 rounded-full transition-colors">
          <Search className="w-5 h-5 text-[#717171]" />
          <div className="flex-1">
            <label className="text-xs font-semibold text-[#1A1A1A] block">Where</label>
            <Input
              type="text"
              placeholder="Search destinations"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border-0 p-0 h-auto text-sm focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-[#717171]"
            />
          </div>
        </div>

        <div className="w-px h-8 bg-[#EBEBEB]" />

        {/* Check In */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex-1 flex items-center gap-3 px-4 py-2 hover:bg-gray-50 rounded-full transition-colors text-left">
              <Calendar className="w-5 h-5 text-[#717171]" />
              <div className="flex-1">
                <label className="text-xs font-semibold text-[#1A1A1A] block">Check in</label>
                <span className="text-sm text-[#717171]">
                  {checkIn ? format(checkIn, "MMM dd") : "Add dates"}
                </span>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={checkIn}
              onSelect={setCheckIn}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <div className="w-px h-8 bg-[#EBEBEB]" />

        {/* Check Out */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex-1 flex items-center gap-3 px-4 py-2 hover:bg-gray-50 rounded-full transition-colors text-left">
              <Calendar className="w-5 h-5 text-[#717171]" />
              <div className="flex-1">
                <label className="text-xs font-semibold text-[#1A1A1A] block">Check out</label>
                <span className="text-sm text-[#717171]">
                  {checkOut ? format(checkOut, "MMM dd") : "Add dates"}
                </span>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={checkOut}
              onSelect={setCheckOut}
              initialFocus
              disabled={(date) => checkIn ? date < checkIn : false}
            />
          </PopoverContent>
        </Popover>

        <div className="w-px h-8 bg-[#EBEBEB]" />

        {/* Guests */}
        <Popover open={guestsOpen} onOpenChange={setGuestsOpen}>
          <PopoverTrigger asChild>
            <button className="flex-1 flex items-center gap-3 px-4 py-2 hover:bg-gray-50 rounded-full transition-colors text-left">
              <Users className="w-5 h-5 text-[#717171]" />
              <div className="flex-1">
                <label className="text-xs font-semibold text-[#1A1A1A] block">Who</label>
                <span className="text-sm text-[#717171]">
                  {guests} {guests === 1 ? "guest" : "guests"}
                </span>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#1A1A1A]">Guests</p>
                  <p className="text-sm text-[#717171]">Ages 13 or above</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center font-semibold">{guests}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setGuests(Math.min(16, guests + 1))}
                    disabled={guests >= 16}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          className="bg-[#FF385C] hover:bg-[#E31C5F] text-white rounded-full h-12 px-8 font-semibold transition-all duration-200"
        >
          <Search className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
