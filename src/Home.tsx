
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import './Home.css'
import type { InventoryItem } from './types';
import InventoryTable from './components/InventoryTable';
import { inventoryReducer } from './inventoryReducer';
import initialInventory from './data/inventory.json'


function Home() {

  // Individual states
  const [itemName, setItemName] = useState('')
  const [itemRoom, setItemRoom] = useState('')
  const [itemCategory, setItemCategory] = useState('Electronics')

   const [inventory,dispatch] = useReducer(
     inventoryReducer,
     initialInventory,
     () =>{
        const savedInventory = localStorage.getItem("inventory");
        return savedInventory ? JSON.parse(savedInventory) : initialInventory
     }
   )


   useEffect(() => {
    localStorage.setItem('inventory',JSON.stringify(inventory));
  },[inventory]);


  const [editingItem, setEditingItem] =
    useState<InventoryItem | null>(null)

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery,setDebouncedQuery] = useState('');
  const previousSearchRef = useRef('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  //UseEffect to reset timer depend on search QUery
  useEffect(()=>{
    const timer = window.setTimeout(()=>{
        setDebouncedQuery(searchQuery);
    }, 500);

    return () => {
      console.log("cleartimeout");
      
      clearTimeout(timer);
    }
    
  },[searchQuery]);

  // Add or Update Item
  const handleSubmit = (e:React.FormEvent) => {
      e.preventDefault();
      if(!itemName || !itemRoom || !itemCategory){
        return;
      }

      if(editingItem !== null ){

        dispatch({
          type:'EDIT_ITEM',
          payload : {
            id : editingItem.id,
            itemName,
            itemRoom,
            itemCategory

          }

        })
        setEditingItem(null);
      }else{
        const newItem : InventoryItem ={
            id :inventory.length> 0 ? Math.max(...inventory.map(item => item.id)) +1 : 1,
            itemName,
            itemRoom,
            itemCategory
        }
        dispatch({
          type : 'ADD_ITEM',
          payload : newItem
          
        });
        

      }
      handleClear();
   
  }

  // Edit Item
  const handleEdit = (item: InventoryItem) => {
    setEditingItem(item)

    setItemName(item.itemName)
    setItemRoom(item.itemRoom)
    setItemCategory(item.itemCategory)
  }

  // Clear Inputs
  const handleClear = useCallback(() => {
    setItemName('')
    setItemRoom('')
    setItemCategory('Electronics')
    setEditingItem(null)
  },[]);

  // Delete Single Item
  const handleDelete = useCallback((id: number) => {
     dispatch({
      type : 'DELETE_ITEM',
      payload : id
     })

    if (editingItem?.id === id) {
      handleClear()
    }
  },[editingItem,handleClear]);

  // Delete All Items
  const handleDeleteAll = () => {
    if (window.confirm('Are you sure you want to delete all items?')) {
      dispatch({
        type : 'DELETE_ALL'
      })
      handleClear()
    }
  }

  // Search Input
  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const previousSearch = previousSearchRef.current;
    console.log("previousSearch " + previousSearch);
    console.log("current Search" + value);

    previousSearchRef.current = value;

    setSearchQuery(value);

  }

  // Search and Filter Inventory
  const filteredInventory = useMemo(() => {
    
    const query = debouncedQuery.toLowerCase().trim();
    if(!query){
       return inventory;
    }
    return inventory.filter(item => 
      item.itemName.toLowerCase().includes(query) ||
      item.itemRoom.toLowerCase().includes(query) ||
      item.itemCategory.toLowerCase().includes(query) 
    );


  },[inventory,debouncedQuery]);
  
  return (
    <div className="container">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Inventory Management</h1>
          <p>Manage your inventory items efficiently.</p>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Total Items</h3>
          <p>{inventory.length}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Rooms</h3>
          <p>{new Set(inventory.map(item => item.itemRoom)).size}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Categories</h3>
          <p>{new Set(inventory.map(item => item.itemCategory)).size}</p>
        </div>

      </div>

      {/* Add / Update Item */}
      <div className="content-section">

        <div className="section-header">
          <div>
            <h2>
              {editingItem ? 'Edit Inventory Item' : 'Add New Item'}
            </h2>
            <p>Enter your inventory details.</p>
          </div>
        </div>

        <div className="form">

          <input
            type="text"
            placeholder="Enter Item Name"
            value={itemName}
            onChange={e => setItemName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Room"
            value={itemRoom}
            onChange={e => setItemRoom(e.target.value)}
          />

          <select
            value={itemCategory}
            onChange={e => setItemCategory(e.target.value)}
          >
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Clothing">Clothing</option>
            <option value="Other">Other</option>
          </select>

          <button
            type="button"
            className="primary-btn"
            onClick={handleSubmit}
          >
            {editingItem ? 'Update Item' : 'Add Item'}
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={handleClear}
          >
            Clear
          </button>

        </div>
      </div>

      {/* Inventory List */}
      <div className="content-section">

        <div className="section-header">
          <div>
            <h2>Inventory Items</h2>
            <p>Search, filter and manage your items.</p>
          </div>

          <button
            type="button"
            className="delete-all"
            onClick={handleDeleteAll}
            disabled={inventory.length === 0}
          >
            Delete All Items
          </button>
        </div>

        {/* Search and Filter */}
        <div className="toolbar">

          <input
            type="search"
            placeholder="Search item name or room..."
            value={searchQuery}
            onChange={handleSearch}
          />

          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Clothing">Clothing</option>
            <option value="Other">Other</option>
          </select>

        </div>

         <InventoryTable
          inventory={filteredInventory}
          onEdit={handleEdit}
          onDelete={handleDelete}
      />


      </div>

    </div>
  )
}

export default Home
