import type { Route } from "./+types/home";
import { Box, Card, Code, Container, Grid } from "@mantine/core";
import { useEffect, useState } from "react";
import { fetchCurrentWeather } from "~/lib/weather";
import { fetchCurrentAirQuality } from "~/lib/air";
import type { CurrentWeather } from "~/types/OpenWeatherAPI/weather";

import "@mantine/core/styles/Grid.css";
import "@mantine/core/styles/Card.css";

import mockAQIData from "~/mocks/WaqiAPI/sampleCurrentAQI.json";
import mockCurrentWeatherData from "~/mocks/OpenWeatherAPI/sampleCurrentWeather.json";
import { Header } from "~/components/shared/Header";
import BasicCard from "~/components/shared/BasicCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const [weatherData, setWeatherData] = useState<{ current: CurrentWeather }>(
    mockCurrentWeatherData,
  ); // TODO add full response type
  const [airQualityData, setAirQualityData] = useState<any>(mockAQIData); // TODO add type

  useEffect(() => {
    const getWeather = async () => {
      try {
        const res = await fetchCurrentWeather(41.9287812, -74.0023702);
        setWeatherData(res);
      } catch (e) {
        console.log(e);
      }
    };

    const getAirQuality = async () => {
      try {
        const res = await fetchCurrentAirQuality(41.9287812, -74.0023702);
        setAirQualityData(res);
      } catch (e) {
        console.log(e);
      }
    };

    getWeather();
    getAirQuality();
  }, []);

  return (
    <Box
      p={60}
      bg="linear-gradient(180deg, var(--mantine-color-blue-3) 0%, var(--mantine-color-cyan-3) 100%)"
    >
      <Header />

      <Container mt="lg">
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, xs: 3 }}>
            <BasicCard
              label="current weather"
              datum={`${mockCurrentWeatherData.current.temp}℉`}
              details={mockCurrentWeatherData.current.weather[0].description}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, xs: 8 }}>
            <Card
              withBorder={true}
              padding="xl"
              shadow="xs"
              radius="md"
              bg="rgba(255,255,255,0.1)"
              styles={{
                root: {
                  borderColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              thing
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 12, xs: 8 }}>
            <Card
              withBorder={true}
              padding="xl"
              shadow="xs"
              radius="md"
              bg="rgba(255,255,255,0.1)"
              styles={{
                root: {
                  borderColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              thing
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 12, xs: 4 }}>
            <Card
              withBorder={true}
              padding="xl"
              shadow="xs"
              radius="md"
              bg="rgba(255,255,255,0.1)"
              styles={{
                root: {
                  borderColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              thing
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 12, xs: 3 }}>
            <Card
              withBorder={true}
              padding="xl"
              shadow="xs"
              radius="md"
              bg="rgba(255,255,255,0.1)"
              styles={{
                root: {
                  borderColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              thing
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 12, xs: 3 }}>
            <Card
              withBorder={true}
              padding="xl"
              shadow="xs"
              radius="md"
              bg="rgba(255,255,255,0.1)"
              styles={{
                root: {
                  borderColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              thing
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 12, xs: 6 }}>
            <Card
              withBorder={true}
              padding="xl"
              shadow="xs"
              radius="md"
              bg="rgba(255,255,255,0.1)"
              styles={{
                root: {
                  borderColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              thing
            </Card>
          </Grid.Col>
        </Grid>
      </Container>
      {/* <Code block>{JSON.stringify(weatherData?.current, null, 2)}</Code>
      <Code block>{JSON.stringify(airQualityData, null, 2)}</Code> */}
    </Box>
  );
}
