import React from 'react'
import type { InventoryItem } from '../types'

interface Props {
  inventory: InventoryItem[]
  onEdit: (item: InventoryItem) => void
  onDelete: (id: number) => void
}

const InventoryTable: React.FC<Props> = ({
  inventory,
  onEdit,
  onDelete
}) => {
  console.log('InventoryTable rendered')

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Item Name</th>
          <th>Room</th>
          <th>Category</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {inventory.map(item => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.itemName}</td>
            <td>{item.itemRoom}</td>
            <td>{item.itemCategory}</td>
            <td>
              <button onClick={() => onEdit(item)}>Edit</button>
              <button onClick={() => onDelete(item.id)}>Delete</button>
            </td>
          </tr>
        ))}

        {inventory.length === 0 && (
          <tr>
            <td colSpan={5}>No inventory found</td>
          </tr>
        )}
      </tbody>
    </table>gddbbd                                                                                                                  
  )
}

export default React.memo(InventoryTable)