import { Box, Divider, Stack, Typography } from "@mui/material";
import { CardType, Card, CharacterType } from "../types";
import BaseCard from "./BaseCard";

interface CharacterCardProps {
  card: Card & { kind: CardType.Character };
}

function CharacterStats({ card }: CharacterCardProps) {
  return (
    <Box>
      <Typography variant="body2">
        Fighting Skill {card.character.fightingSkill}
      </Typography>
    </Box>
  );
}

function CharacterHoldings({ card }: CharacterCardProps) {
  const holdings = card.character.holdings.map((h, index) => {
    const name = [h.kind, ...h.traits].join(", ");
    const benefits = [`H${h.size}`, ...h.benefits].join(", ");
    return (
      <span key={`${card.id}-h-${index}`}>
        {name} - {benefits}
        <br />
      </span>
    );
  });
  return (
    <Box>
      <Typography variant="body2">
        <span>{card.character.wealth}c</span>
        <br />
        {holdings}
      </Typography>
    </Box>
  );
}

export default function CharacterCard({ card }: CharacterCardProps) {
  const traits =
    card.character.kind == CharacterType.PlayerCharacter
      ? [...card.character.traits].join(", ")
      : [...card.character.traits, `at ${card.character.location}`].join(", ");

  let overline = "NPC";
  let tint = undefined;

  switch (card.character.kind) {
    case CharacterType.Enemy:
      overline = "Enemy";
      tint = "enemy";
      break;
    case CharacterType.PlayerCharacter:
      overline = "Character";
      break;
    case CharacterType.NPC:
      overline = "NPC";
      tint = "npc";
      break;
  }

  const title = `S${card.character.station} ${card.character.socialClass}`;
  const clipboard = [
    `${card.character.socialClass}`,
    `S${card.character.station}`,
    `Fighting skill ${card.character.fightingSkill}`,
    traits,
  ]
    .filter((s) => s != "")
    .join(", ");

  return (
    <BaseCard
      overline={overline}
      title={title}
      subheader={traits}
      clipboard={clipboard}
      cardId={card.id}
      tint={tint}
    >
      <Divider sx={{ mt: 1, mb: 1 }}>
        <Typography variant="subtitle2" color="text.secondary">
          Attributes
        </Typography>
      </Divider>
      <CharacterStats card={card} />
      <Divider sx={{ mt: 1, mb: 1 }}>
        <Typography variant="subtitle2" color="text.secondary">
          Holdings
        </Typography>
      </Divider>
      <CharacterHoldings card={card} />
    </BaseCard>
  );
}
