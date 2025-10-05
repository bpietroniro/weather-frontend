import {
  Autocomplete,
  Button,
  Flex,
  NumberInput,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";

import "@mantine/dates/styles.css";
import "@mantine/core/styles/NumberInput.css";
import { useState } from "react";

export default function Inputs() {
  const [locationFormat, setLocationFormat] = useState("latlon");

  return (
    <Stack align="center">
      {/* <Text>Choose how to set location:</Text> */}
      <SegmentedControl
        value={locationFormat}
        onChange={setLocationFormat}
        data={[
          { value: "latlon", label: "Coordinates" },
          { value: "zip", label: "Zip / Postal Code" },
          { value: "auto", label: "Auto-detect" },
        ]}
        color="cyan"
        styles={{
          root: {
            background: "rgba(255,255,255,0.2)",
          },
        }}
        withItemsBorders={false}
      />
      <Flex
        direction={{ base: "column", sm: "row" }}
        p="md"
        gap="md"
        justify="center"
        align="flex-end"
        visibleFrom={undefined}
      >
        {locationFormat === "latlon" && <LatLonInputs />}
        {locationFormat === "zip" && <ZipInputs />}
        {locationFormat === "auto" && <GeolocationInput />}
      </Flex>
      <DateTimePicker
        size="xs"
        radius="md"
        label="Timestamp (leave blank for current conditions)"
        clearable
        // description="(leave blank for current conditions)"
        // descriptionProps={{
        //   style: {
        //     display: "inline",
        //     justifyContent: "center",
        //   },
        // }}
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

      <Button variant="gradient" radius="md">
        Get Climate Info
      </Button>
    </Stack>
  );
}

const LatLonInputs = () => {
  return (
    <>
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
    </>
  );
};

const ZipInputs = () => {
  return (
    <>
      <TextInput label="Zip Code" radius="md" />
      <Autocomplete label="Country" radius="md" /> {/* TODO */}
    </>
  );
};

const GeolocationInput = () => {
  return (
    <Stack>
      <Button
        leftSection="📍"
        radius="md"
        variant="outline"
        color="dark"
        size="md"
      >
        Use current location
      </Button>
      <Text></Text>
    </Stack>
  );
};
