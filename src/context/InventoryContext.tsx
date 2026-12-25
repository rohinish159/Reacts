import React, { createContext,useContext, useReducer, type ReactNode } from "react";

import type { InventoryItem } from "../types";

import { inventoryReducer,type InventoryAction } from "../inventoryReducer";

interface InventoryContextType {
    inventory : InventoryItem[]
    dispatch :React.Dispatch<InventoryAction>
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

interface InventoryProviderProps {
    children: ReactNode
}

export const InventoryProvider = ({
    children
}:InventoryProviderProps) => {
    const [inventory , dispatch] =useReducer(
        inventoryReducer,
        []
    )

    return (
        <InventoryContext.Provider value={{inventory,dispatch}}>
        {children}
        </InventoryContext.Provider>
    )
}

export const useInventory =() => {
    const context =useContext(InventoryContext);

    if(!context){
        throw new Error("Inventory must be use inside inventory provider ");
        

    }
    return context;

}

