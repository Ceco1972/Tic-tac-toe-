import React from 'react';

export default function Log({ turns = [], players = {} }) {
  
    return (
    <aside id="log">
      <h2>Moves</h2>
      <ol>
        {turns.map((turn, index) => {
          const symbol = turn.player;
          const playerName = players && players[symbol] ? players[symbol] : symbol;
          // render minimal move info; adjust structure to match your UI if needed
          return (
            <li key={index}>
              {playerName} ({symbol}) — row: {turn.square.row}, col: {turn.square.col}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}