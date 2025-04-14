export interface StringMap {
  [index: string]: string;
}

export type Holding = {
  kind: string;
  size: number;
  traits: string[];
  description: string[];
  benefits: string[];
};

export type Attribute = {
  left: string;
  right: string;
  bonus: number;
};

export enum CharacterType {
  PlayerCharacter,
  NPC,
  Enemy,
}

export type Character = {
  kind: CharacterType;
  location: string;
  socialClass: string;
  fightingSkill: number;
  traits: string[];
  station: number;
  aggCon: Attribute;
  strQui: Attribute;
  worEmp: Attribute;
  holdings: Holding[];
  wealth: number;
};

export enum CardType {
  Character,
  Holding,
}

export type Card =
  | {
      kind: CardType.Character;
      id: number;
      character: Character;
    }
  | { kind: CardType.Holding; id: number; holding: Holding };

export type State = {
  currentId: number;
  cards: Card[];
};
