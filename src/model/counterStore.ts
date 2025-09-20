import { type StateCreator } from "zustand";
import { persist } from "zustand/middleware";
import { create } from "../helpers/create";

type CounterState = {
  counter: number;
  persistedCounter: number;
};

type CounterActions = {
  increment: () => void;
  decrement: () => void;
  changeByAmount: (val: number) => void;
  resetStore: () => void;
};

const initialState = {
  counter: 0,
  persistedCounter: 0,
};

const counterSlice: StateCreator<
  CounterState & CounterActions,
  [["zustand/persist", unknown]]
> = (set, get) => ({
  ...initialState,
  resetStore: () => {
    set(initialState);
  },
  increment: () => {
    const { counter } = get();
    set({ counter: counter + 1 });
  },
  decrement: () => {
    const { counter, persistedCounter } = get();
    set({ counter: counter - 1, persistedCounter: persistedCounter - 1 });
  },
  changeByAmount: (value: number) => {
    const { counter, persistedCounter } = get();
    set({ counter: counter + value, persistedCounter: persistedCounter + 1 });
  },
});

export const useCounterStore = create<CounterState & CounterActions>()(
  persist(counterSlice, {
    name: "counterStore",
    partialize: (state) => ({ persistedCounter: state.persistedCounter }),
  })
);

export const changeByAmount = (value: number) =>
  useCounterStore.getState().changeByAmount(value);
export const getCounter = () => useCounterStore.getState().counter;
// export const counter2 = useCounterStore.getState().counter;
