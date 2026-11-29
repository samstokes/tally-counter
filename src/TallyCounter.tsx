import { useLayoutEffect, useRef, useState } from 'preact/hooks';

type Player = { id: number; name: string; count: number };

type PlayerCounterProps = {
  player: Player;
  onIncrement: (playerId: number, value: number) => void;
  onReset: (playerId: number) => void;
  onRemove: (playerId: number) => void;
  onRename: (playerId: number, name: string) => void;
};

const PlayerName = ({ name, onRename }: { name: string; onRename: (name: string) => void }) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const inputRef = useRef<HTMLInputElement>(null);
  // Set when editing ends via Enter/Escape, so the blur fired as the input
  // unmounts doesn't commit (or re-commit) the draft.
  const doneRef = useRef(false);

  useLayoutEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const startEditing = () => {
    setDraft(name);
    doneRef.current = false;
    setEditing(true);
  };

  const commit = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    const trimmed = draft.trim();
    if (trimmed && trimmed !== name) onRename(trimmed);
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={draft}
        onInput={(e) => setDraft(e.currentTarget.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          else if (e.key === 'Escape') {
            doneRef.current = true;
            setEditing(false);
          }
        }}
        aria-label="Player name"
        className="flex-1 min-w-0 mr-2 text-xl font-bold border border-gray-300 rounded-lg px-2 py-0.5"
      />
    );
  }

  return (
    <button
      onClick={startEditing}
      title="Edit name"
      className="flex-1 min-w-0 mr-2 flex items-center gap-2 text-left group"
    >
      <h2 className="text-xl font-bold truncate">{name}</h2>
      <span aria-hidden="true" className="text-gray-400 group-hover:text-gray-600">✎</span>
      <span className="sr-only">Edit name</span>
    </button>
  );
};

const PlayerCounter = ({ player, onIncrement, onReset, onRemove, onRename }: PlayerCounterProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <PlayerName name={player.name} onRename={(name) => onRename(player.id, name)} />
          <button 
            onClick={() => onRemove(player.id)}
            className="text-red-500 hover:text-red-700"
          >
            ✕
          </button>
        </div>
        
        {/* Counter Display */}
        <div className="bg-gray-50 rounded-lg mb-4 p-2">
          <div className="text-4xl font-bold text-center py-3">{player.count}</div>
        </div>
        
        {/* Main Control Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <button
            onClick={() => onIncrement(player.id, -1)}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-2 rounded-lg text-2xl transition-colors"
          >
            -1
          </button>
          <button
            onClick={() => onIncrement(player.id, 1)}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-2 rounded-lg text-2xl transition-colors"
          >
            +1
          </button>
        </div>
        
        {/* Secondary Control Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onIncrement(player.id, -5)}
            className="bg-red-400 hover:bg-red-500 text-white font-semibold py-2 px-2 rounded-lg text-lg transition-colors"
          >
            -5
          </button>
          <button
            onClick={() => onIncrement(player.id, 5)}
            className="bg-green-400 hover:bg-green-500 text-white font-semibold py-2 px-2 rounded-lg text-lg transition-colors"
          >
            +5
          </button>
        </div>
        
        {/* Reset Button */}
        <div className="mt-3">
          <button
            onClick={() => onReset(player.id)}
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-2 rounded-lg text-sm transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export const TallyCounter = () => {
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Player 1', count: 0 },
    { id: 2, name: 'Player 2', count: 0 }
  ]);
  const [nextId, setNextId] = useState(3);
  const [newPlayerName, setNewPlayerName] = useState('');

  const handleIncrement = (playerId: number, value: number) => {
    setPlayers(prevPlayers =>
      prevPlayers.map(player =>
        player.id === playerId
          ? { ...player, count: player.count + value }
          : player
      )
    );
  };

  const handleReset = (playerId: number) => {
    setPlayers(prevPlayers =>
      prevPlayers.map(player =>
        player.id === playerId
          ? { ...player, count: 0 }
          : player
      )
    );
  };

  const handleResetAll = () => {
    setPlayers(prevPlayers =>
      prevPlayers.map(player => ({ ...player, count: 0 }))
    );
  };

  const handleAddPlayer = () => {
    if (newPlayerName.trim()) {
      setPlayers(prevPlayers => [
        ...prevPlayers,
        { id: nextId, name: newPlayerName.trim(), count: 0 }
      ]);
      setNextId(nextId + 1);
      setNewPlayerName('');
    }
  };

  const handleRenamePlayer = (playerId: number, name: string) => {
    setPlayers(prevPlayers =>
      prevPlayers.map(player =>
        player.id === playerId ? { ...player, name } : player
      )
    );
  };

  const handleRemovePlayer = (playerId: number) => {
    setPlayers(prevPlayers =>
      prevPlayers.filter(player => player.id !== playerId)
    );
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Game Score Tracker</h1>
        
        {/* Add New Player */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-2">Add New Player</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={newPlayerName}
                onInput={(e) => setNewPlayerName(e.currentTarget.value)}
                placeholder="Player name"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
              />
              <button
                onClick={handleAddPlayer}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg"
              >
                Add
              </button>
            </div>
          </div>
        </div>
        
        {/* Player Counters */}
        {players.map(player => (
          <PlayerCounter
            key={player.id}
            player={player}
            onIncrement={handleIncrement}
            onReset={handleReset}
            onRemove={handleRemovePlayer}
            onRename={handleRenamePlayer}
          />
        ))}
        
        {/* Reset All Button */}
        {players.length > 0 && (
          <button
            onClick={handleResetAll}
            className="w-full bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 px-4 rounded-lg mb-6"
          >
            Reset All Counters
          </button>
        )}
      </div>
    </div>
  );
};

