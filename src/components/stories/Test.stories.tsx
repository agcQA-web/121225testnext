import type { Meta, StoryObj } from "@storybook/react";
import { Test } from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Content to render inside the Test component",
    },
    className: {
      control: "text",
      description: "Additional CSS classes to apply",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Header 1
        </h1>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Header 1
        </h1>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Header 1
        </h1>
      </div>
    ),
  },
};

export const WithCustomClassName: Story = {
  args: {
    className: "bg-[#FDFBF7] p-4 rounded-lg border border-[#EBEBEB]",
    children: (
      <p className="text-[#484848]">Content with custom styling</p>
    ),
  },
};

export const Empty: Story = {
  args: {
    children: null,
  },
};
