import type { InventoryItem } from "./types";
export type InventoryAction =
  { type : 'ADD_ITEM', payload : InventoryItem}
| {type : 'EDIT_ITEM',payload : InventoryItem } 
| {type : 'DELETE_ITEM',payload : number } 
| {type : 'DELETE_ALL' }

export const inventoryReducer = (
    state : InventoryItem[],
    action : InventoryAction
):InventoryItem[]=>{

 switch(action.type){
    case "ADD_ITEM" :
        return [...state,action.payload]
    
    case "EDIT_ITEM" :
        return state.map(item => item.id === action.payload.id ? action.payload : item)

    case 'DELETE_ITEM' :
        return state.filter(item =>item.id == action.payload)
    case 'DELETE_ALL':
        return []
    
    default :
    return state;
 }

}