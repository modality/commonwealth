import { Box } from "@mui/material";
import Masonry from "@mui/lab/Masonry";
import { Card as Card, CardType } from "../types";
import { useToolContext } from "../context";
import CharacterCard from "../components/CharacterCard";
import HoldingCard from "../components/HoldingCard";

interface CardContainerProps {
  card: Card;
}

function CardContainer({ card }: CardContainerProps) {
  return card.kind == CardType.Character ? (
    <CharacterCard card={card} />
  ) : card.kind == CardType.Holding ? (
    <HoldingCard card={card} />
  ) : (
    <></>
  );
}

export default function CardDisplay() {
  const { state } = useToolContext();

  // Photo by <a href="https://unsplash.com/@abject?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">benjamin lehman</a> on <a href="https://unsplash.com/photos/red-textile-in-close-up-image-NxCaLqgs7GU?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>

  return (
    <Box
      sx={{
        maxWidth: "100%",
        width: "100%",
        paddingTop: 17,
      }}
    >
      <Masonry spacing={2} columns={{ xs: 1, sm: 2, md: 3 }} sequential>
        {state.cards.map((card) => (
          <CardContainer key={`cc-${card.id}`} card={card} />
        ))}
      </Masonry>
    </Box>
  );
}
