import { createContext, useReducer } from "react";

export const ShowroomContext = createContext();

const initialState = {
  cars: [
    { name: "BMW M4", price: "₹1.20 Cr" },
    { name: "Tesla Model S", price: "₹1.50 Cr" },
    { name: "Audi R8", price: "₹2.30 Cr" }
  ]
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_CAR":
      return {
        ...state,
        cars: [...state.cars, action.payload]
      };

    default:
      return state;
  }
}

export function ShowroomProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ShowroomContext.Provider value={{ state, dispatch }}>
      {children}
    </ShowroomContext.Provider>
  );
}