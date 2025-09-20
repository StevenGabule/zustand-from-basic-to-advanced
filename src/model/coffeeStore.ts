import { type StateCreator } from "zustand";
import type {
  CoffeeType,
  GetCoffeeListReqParams,
  OrderCoffeeRes,
  OrderItem,
} from "../types/coffeeTypes";
import { devtools, persist } from "zustand/middleware";
import axios from "axios";
import { create } from "../helpers/create";

const BASE_URL = "https://purpleschool.ru/coffee-api";

type CoffeeState = {
  coffeeList?: CoffeeType[];
  controller?: AbortController;
  cart?: OrderItem[];
  address?: string;
  params?: GetCoffeeListReqParams;
};

type CoffeeActions = {
  getCoffeeList: (params?: GetCoffeeListReqParams) => void;
  addToCart: (item: CoffeeType) => void;
  clearCart: () => void;
  orderCoffee: () => void;
  setAddress: (address: string) => void;
  setParams: (params?: GetCoffeeListReqParams) => void;
};

const coffeeSlice: StateCreator<
  CoffeeState & CoffeeActions,
  [["zustand/devtools", never], ["zustand/persist", unknown]]
> = (set, get) => ({
  coffeeList: undefined,
  controller: undefined,
  cart: undefined,
  address: undefined,
  params: {
    text: undefined,
  },
  setParams: (newParams) => {
    const { getCoffeeList, params } = get();
    set({ params: { ...params, ...newParams } }, false, "setParams");
    getCoffeeList(params);
  },
  addToCart: (item: CoffeeType) => {
    const { cart } = get();
    const { id, name, subTitle } = item;
    const preparedItem: OrderItem = {
      id,
      name: `${name} ${subTitle}`,
      size: "L",
      quantity: 1,
    };
    set({ cart: cart ? [...cart, preparedItem] : [preparedItem] });
  },
  clearCart: () => {
    set({ cart: undefined });
  },
  orderCoffee: async () => {
    const { cart, address, clearCart } = get();
    try {
      const { data } = await axios.post<OrderCoffeeRes>(BASE_URL + "order", {
        address,
        orderItems: cart,
      });
      if (data.success) {
        alert(data.message);
        clearCart();
      }
    } catch (error) {
      console.error(error);
    }
  },
  setAddress: (address: string) => {
    set({ address });
  },
  getCoffeeList: async (params) => {
    const { controller } = get();
    if (controller) {
      controller.abort();
    }

    const newController = new AbortController();
    set({ controller: newController });
    const { signal } = newController;

    try {
      const { data } = await axios.get(BASE_URL, { params, signal });
      set({ coffeeList: data });
    } catch (error) {
      if (axios.isCancel(error)) {
        return;
      }
      console.error(error);
    }
  },
});

export const useCoffeeStore = create<CoffeeState & CoffeeActions>()(
  devtools(
    persist(coffeeSlice, {
      name: "coffeeStore",
      partialize: (state) => ({ cart: state.cart, address: state.address }),
    }),
    {
      name: "coffeeStore",
    }
  )
);

export const getCoffeeList = (params?: GetCoffeeListReqParams) =>
  useCoffeeStore.getState().getCoffeeList(params);
