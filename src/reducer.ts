import { produce } from "immer";
import { State, Card, CardType } from "./types";
import {
  rollEnemy,
  rollHolding,
  rollNPC,
  rollPlayerCharacter,
} from "./commonwealth";

export type Action =
  | { type: "addCharacter" }
  | { type: "addEnemy" }
  | { type: "addNPC" }
  | { type: "addHolding" }
  | { type: "deleteCard"; id: number }
  | { type: "clearState" };

export const initialState: State = {
  currentId: 0,
  cards: [],
};

export function deleteItem<T>(list: T[], index: number): T[] {
  if (index < 0 || index > list.length - 1) {
    return list;
  }
  const copy = [...list];
  copy.splice(index, 1);
  return copy;
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "addCharacter":
      return produce(state, (draft) => {
        const character = rollPlayerCharacter();
        const nextId = state.currentId + 1;
        const characterCard: Card = {
          kind: CardType.Character,
          id: nextId,
          character,
        };
        draft.currentId = nextId;
        draft.cards.push(characterCard);
      });
    case "addEnemy":
      return produce(state, (draft) => {
        const enemy = rollEnemy();
        const nextId = state.currentId + 1;
        const enemyCard: Card = {
          kind: CardType.Character,
          id: nextId,
          character: enemy,
        };
        draft.currentId = nextId;
        draft.cards.push(enemyCard);
      });
    case "addNPC":
      return produce(state, (draft) => {
        const character = rollNPC();
        const nextId = state.currentId + 1;
        const npcCard: Card = {
          kind: CardType.Character,
          id: nextId,
          character,
        };
        draft.currentId = nextId;
        draft.cards.push(npcCard);
      });
    case "addHolding":
      return produce(state, (draft) => {
        const holding = rollHolding(0, true);
        const nextId = state.currentId + 1;
        const holdingCard: Card = {
          kind: CardType.Holding,
          id: nextId,
          holding,
        };
        draft.currentId = nextId;
        draft.cards.push(holdingCard);
      });
    case "deleteCard":
      return produce(state, (draft) => {
        const cards = state.cards.filter((c) => c.id == action.id);
        for (const card of cards) {
          const idx = state.cards.indexOf(card);
          if (idx > -1) {
            draft.cards = deleteItem(draft.cards, idx);
          }
        }
      });
    case "clearState":
      return initialState;
  }
}
