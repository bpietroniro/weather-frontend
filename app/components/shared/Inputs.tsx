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
import { fetchCurrentWeather } from "~/lib/weather";

export default function Inputs() {
  const [locationFormat, setLocationFormat] = useState("latlon");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const handleSubmitLatLon = async () => {
    const res = await fetchCurrentWeather(
      parseFloat(latitude),
      parseFloat(longitude),
    );
    // TODO
    console.log(res);
  };

  return (
    <Stack align="center">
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
        {locationFormat === "latlon" && (
          <LatLonInputs
            latitude={latitude}
            setLatitude={setLatitude}
            longitude={longitude}
            setLongitude={setLongitude}
          />
        )}
        {locationFormat === "zip" && <ZipInputs />}
        {locationFormat === "auto" && <GeolocationInput />}
      </Flex>
      <DateTimePicker
        size="xs"
        radius="md"
        label="Timestamp (leave blank for current conditions)"
        clearable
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

      <Button variant="gradient" radius="md" onClick={handleSubmitLatLon}>
        Get Climate Info
      </Button>
    </Stack>
  );
}

interface LatLonInputsProps {} // TODO

const LatLonInputs = ({
  latitude,
  setLatitude,
  longitude,
  setLongitude,
}: LatLonInputsProps) => {
  return (
    <>
      <NumberInput
        value={latitude}
        onChange={setLatitude}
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
        value={longitude}
        onChange={setLongitude}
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

interface ZipInputsProps {} // TODO

const ZipInputs = ({
  zipCode,
  setZipCode,
  countryCode,
  setCountryCode,
}: ZipInputsProps) => {
  return (
    <>
      <TextInput
        value={zipCode}
        onChange={setZipCode}
        label="Zip Code"
        radius="md"
      />
      <Autocomplete
        value={countryCode}
        onChange={setCountryCode}
        label="Country"
        radius="md"
      />{" "}
      {/* TODO */}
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
