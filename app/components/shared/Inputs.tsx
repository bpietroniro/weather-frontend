import { Flex, Group, NumberInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";

import "@mantine/dates/styles.css";
import "@mantine/core/styles/NumberInput.css";

export default function Inputs() {
  return (
    <Flex p="md" gap="md" justify="center" align="flex-start" visibleFrom="xs">
      <DateTimePicker
        radius="md"
        label="Datetime"
        placeholder="Pick date and time"
        timePickerProps={{
          withDropdown: true,
          popoverProps: {
            withinPortal: false,
          },
        }}
        styles={{
          input: {
            background: "rgba(255,255,255,0.1)",
            borderColor: "rgba(255,255,255,0.2)",
          },
        }}
      />
      <NumberInput
        radius="md"
        label="Latitude"
        styles={{
          input: {
            background: "rgba(255,255,255,0.1)",
            borderColor: "rgba(255,255,255,0.2)",
          },
        }}
      />
      <NumberInput
        radius="md"
        label="Longitude"
        styles={{
          input: {
            background: "rgba(255,255,255,0.1)",
            borderColor: "rgba(255,255,255,0.2)",
          },
        }}
      />
    </Flex>
  );
}
