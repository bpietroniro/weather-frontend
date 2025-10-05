import { Container } from "@mantine/core";
import Inputs from "./Inputs";

export function Header() {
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
        {/* TODO Logo */}

        <Inputs />
      </Container>
    </header>
  );
}
