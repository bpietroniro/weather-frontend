import { Burger, Container, Flex, Group, NumberInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useDisclosure } from "@mantine/hooks";
import Inputs from "./Inputs";

export function Header() {
  const [opened, { toggle }] = useDisclosure(false);

  return (
    <header>
      <Container
        size="xxl"
        pb={20}
        styles={{
          root: {
            borderBottom: "1px solid",
            borderBottomColor: "rgba(255,255,255,0.3)",
          },
        }}
      >
        {/* Logo */}

        <Inputs />

        <Burger opened={opened} onClick={toggle} hiddenFrom="xs" size="sm" />
      </Container>
    </header>
  );
}
