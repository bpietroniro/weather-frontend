import { Card, Text } from "@mantine/core";

interface BasicCardProps {
  label: string;
  datum: string;
  details: string;
}

export default function BasicCard({ label, datum, details }: BasicCardProps) {
  return (
    <Card
      withBorder
      padding="xl"
      shadow="xs"
      radius="md"
      styles={{
        root: {
          borderColor: "rgba(255,255,255,0.2)",
          background: "rgba(255,255,255,0.1)",
        },
      }}
    >
      <Text size="md" styles={{ root: { fontVariantCaps: "small-caps" } }}>
        {label}
      </Text>
      <Text size="xl">{datum}</Text>
      <Text size="sm">{details}</Text>
    </Card>
  );
}
