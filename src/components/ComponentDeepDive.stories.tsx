import type { Meta, StoryObj } from "@storybook/react";
import { ComponentDeepDive } from "./ComponentDeepDive";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const meta = {
  title: "Components/ComponentDeepDive",
  component: ComponentDeepDive,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ComponentDeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicShowcase: Story = {
  args: {
    title: "Button Component",
    description: "A simple button component showcase",
    component: (
      <Button className="bg-[#FF385C] hover:bg-[#E31C5F] text-white px-6 py-3 rounded-lg">
        Click Me
      </Button>
    ),
  },
};

export const FullDocumentation: Story = {
  args: {
    title: "Badge Component",
    description: "A versatile badge component with multiple variants and comprehensive documentation",
    component: (
      <Badge className="bg-[#FF385C] text-white px-4 py-2 text-sm">
        Featured
      </Badge>
    ),
    code: `import { Badge } from "@/components/ui/badge";

export function Example() {
  return (
    <Badge variant="default">
      Featured
    </Badge>
  );
}`,
    props: [
      {
        name: "variant",
        type: "string",
        description: "The visual style variant of the badge",
        required: false,
        defaultValue: "default",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes to apply",
        required: false,
      },
      {
        name: "children",
        type: "React.ReactNode",
        description: "The content to display inside the badge",
        required: true,
      },
    ],
    variants: [
      {
        name: "Default",
        component: <Badge>Default</Badge>,
      },
      {
        name: "Secondary",
        component: <Badge variant="secondary">Secondary</Badge>,
      },
      {
        name: "Outline",
        component: <Badge variant="outline">Outline</Badge>,
      },
      {
        name: "Destructive",
        component: <Badge variant="destructive">Destructive</Badge>,
      },
    ],
    usage: `The Badge component is used to highlight important information or status indicators.

Import the component:
import { Badge } from "@/components/ui/badge";

Basic usage:
<Badge>New</Badge>

With variants:
<Badge variant="secondary">In Progress</Badge>
<Badge variant="outline">Draft</Badge>

Custom styling:
<Badge className="bg-[#FF385C] text-white">Featured</Badge>`,
  },
};

export const WithVariantsOnly: Story = {
  args: {
    title: "Input Component Variants",
    description: "Explore different states and sizes of the input component",
    component: (
      <Input 
        placeholder="Enter your email" 
        className="w-full max-w-md"
      />
    ),
    variants: [
      {
        name: "Default",
        component: <Input placeholder="Default input" className="w-64" />,
      },
      {
        name: "With Value",
        component: <Input value="user@example.com" className="w-64" />,
      },
      {
        name: "Disabled",
        component: <Input placeholder="Disabled" disabled className="w-64" />,
      },
      {
        name: "With Error",
        component: (
          <Input 
            placeholder="Error state" 
            className="w-64 border-red-500 focus:ring-red-500" 
          />
        ),
      },
      {
        name: "Large Size",
        component: (
          <Input 
            placeholder="Large input" 
            className="w-64 h-12 text-lg" 
          />
        ),
      },
      {
        name: "Small Size",
        component: (
          <Input 
            placeholder="Small input" 
            className="w-64 h-8 text-sm" 
          />
        ),
      },
    ],
  },
};

export const PropsDocumentationFocus: Story = {
  args: {
    title: "Search Bar Component",
    description: "A comprehensive search bar with location, dates, and guest selection",
    component: (
      <div className="flex items-center gap-4 bg-white p-4 rounded-full shadow-lg border border-[#EBEBEB] max-w-3xl">
        <Input placeholder="Where to?" className="border-0 focus:ring-0" />
        <div className="h-8 w-px bg-[#EBEBEB]" />
        <Input placeholder="Check in" type="date" className="border-0 focus:ring-0" />
        <div className="h-8 w-px bg-[#EBEBEB]" />
        <Input placeholder="Check out" type="date" className="border-0 focus:ring-0" />
        <div className="h-8 w-px bg-[#EBEBEB]" />
        <Input placeholder="Guests" type="number" className="border-0 focus:ring-0" />
        <Button className="bg-[#FF385C] hover:bg-[#E31C5F] text-white rounded-full px-6">
          Search
        </Button>
      </div>
    ),
    code: `import { SearchBar } from "@/components/SearchBar";

export function Example() {
  return (
    <SearchBar
      onSearch={(params) => console.log(params)}
      placeholder="Where to?"
      showDatePicker
      showGuestSelector
    />
  );
}`,
    props: [
      {
        name: "onSearch",
        type: "(params: SearchParams) => void",
        description: "Callback function triggered when the search button is clicked",
        required: true,
      },
      {
        name: "placeholder",
        type: "string",
        description: "Placeholder text for the location input field",
        required: false,
        defaultValue: "Where to?",
      },
      {
        name: "showDatePicker",
        type: "boolean",
        description: "Whether to display the date picker inputs",
        required: false,
        defaultValue: "true",
      },
      {
        name: "showGuestSelector",
        type: "boolean",
        description: "Whether to display the guest count selector",
        required: false,
        defaultValue: "true",
      },
      {
        name: "defaultLocation",
        type: "string",
        description: "Default location value to pre-populate",
        required: false,
      },
      {
        name: "minGuests",
        type: "number",
        description: "Minimum number of guests allowed",
        required: false,
        defaultValue: "1",
      },
      {
        name: "maxGuests",
        type: "number",
        description: "Maximum number of guests allowed",
        required: false,
        defaultValue: "16",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes for custom styling",
        required: false,
      },
    ],
    usage: `The SearchBar component is the primary entry point for property discovery.

Key Features:
- Location autocomplete with suggestions
- Date range picker with calendar overlay
- Guest count selector with increment/decrement controls
- Real-time validation and error handling
- Responsive design for mobile and desktop

Implementation Example:
const handleSearch = (params) => {
  // params contains: location, checkIn, checkOut, guests
  fetchProperties(params);
};

<SearchBar 
  onSearch={handleSearch}
  defaultLocation="San Francisco"
  minGuests={1}
  maxGuests={10}
/>`,
  },
};
