import type { Meta, StoryObj } from "@storybook/react-vite";

import { CapacityExample } from "../components/CapacityExample";
import { RoomPlan } from "../components/RoomPlan";

const meta: Meta = { title: "Beratung", globals: { backgrounds: { value: "sage" } } };
export default meta;

type Story = StoryObj;

export const Kapazitaet: Story = { name: "Kapazitätsbeispiel", render: () => <CapacityExample onTake={() => {}} /> };
export const PlanTeamBlock: Story = { name: "Raumplan mit TeamBlock 4", render: () => <div style={{ maxWidth: 600 }}><RoomPlan variant="teamblock" /></div> };
export const PlanBench: Story = { name: "Raumplan mit Creative Bench", render: () => <div style={{ maxWidth: 600 }}><RoomPlan variant="bench" /></div> };
