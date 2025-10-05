import { Card, Text } from "@mantine/core";
import type { ReactNode } from "react";

interface BasicCardProps {
  label: string;
  datum: string;
  details?: string;
  children?: ReactNode;
}

export default function BasicCard({
  label,
  datum,
  details,
  children,
}: BasicCardProps) {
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
          height: "100%",
        },
      }}
    >
      <Text fz="md" styles={{ root: { fontVariantCaps: "small-caps" } }}>
        {label}
      </Text>
      <Text fz="xl">{datum}</Text>
      <Text fz="sm">{details}</Text>
      {children}
    </Card>
  );
}
