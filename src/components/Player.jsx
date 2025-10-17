import React from 'react';
import { useState } from 'react';

export default function Player({ symbol, name, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing) => !editing);
  }

  function handleChange(event) {
    if (typeof onChangeName === 'function') {
      onChangeName(symbol, event.target.value);
    }
  }

  let editablePlayerName = <span className='player-name'>{name}</span>

  if (isEditing) {
    editablePlayerName = <input type = 'text' required value={name} onChange={handleChange}/>
  }

  return (
    <li className={isActive ? 'active' : ''}>
      <div className="player-symbol">{symbol}</div>
      <div className="player-name">
        {editablePlayerName}
      </div>
      <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  );
}