import {
  createContext,
  useReducer,
  useContext,
  useEffect,
  Dispatch,
} from "react";
import { useLocalStorage } from "@uidotdev/usehooks";
import { State } from "./types";
import { Action, reducer, initialState } from "./reducer";

interface Store {
  state: State;
  dispatch: Dispatch<Action>;
}

export const ToolContext = createContext<Store>({} as Store);

export function ToolProvider({ children }: { children: React.ReactNode }) {
  const [storageState, saveStorage] = useLocalStorage(
    "commonwealth-tools",
    initialState
  );
  const [state, dispatch] = useReducer(reducer, storageState);

  // Autosave after 1.2 seconds of inactivity
  useEffect(() => {
    const handler = setTimeout(() => {
      saveStorage(state);
      console.log("Saved!");
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [state]);

  return (
    <ToolContext.Provider value={{ state, dispatch }}>
      {children}
    </ToolContext.Provider>
  );
}

export function useToolContext() {
  return useContext(ToolContext);
}
