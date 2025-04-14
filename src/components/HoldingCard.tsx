import { Box, Divider, Typography } from "@mui/material";
import { CardType, Card } from "../types";
import BaseCard from "./BaseCard";

interface HoldingCardProps {
  card: Card & { kind: CardType.Holding };
}

function HoldingDescription({ card }: HoldingCardProps) {
  const description = card.holding.description.map((d, index) => (
    <span key={`${card.id}-d-${index}`}>
      {d}
      <br />
    </span>
  ));
  return (
    <Box>
      <Typography variant="body2">{description}</Typography>
    </Box>
  );
}

export default function HoldingCard({ card }: HoldingCardProps) {
  const title = `H${card.holding.size} ${card.holding.kind}`;
  const subheader = card.holding.traits.join(", ");
  const clipboard = [
    `${card.holding.kind}`,
    `H${card.holding.size}`,
    card.holding.traits.join(", "),
  ]
    .filter((s) => s != "")
    .join(", ");

  return (
    <BaseCard
      overline="Holding"
      title={title}
      subheader={subheader}
      clipboard={clipboard}
      cardId={card.id}
      tint="holding"
    >
      {card.holding.traits.length > 0 && (
        <>
          <Divider sx={{ mt: 1, mb: 1 }}>
            <Typography variant="subtitle2" color="text.secondary">
              Traits
            </Typography>
          </Divider>
          <HoldingDescription card={card} />
        </>
      )}
    </BaseCard>
  );
}
