import { useState } from 'react';

// program（番組データ）と onAddCorner（コーナー追加関数）をPropsで受け取る
function ProgramItem({ program, onAddCorner }) {
  // この部品の中だけで使う、新しいコーナー名入力用のState
  const [newCornerName, setNewCornerName] = useState('');

  // 「コーナー追加」ボタンが押されたときの処理
  const handleAddClick = () => {
    if (newCornerName.trim() === '') {
      alert('コーナー名を入力してください。');
      return;
    }
    // 親から渡された onAddCorner 関数を呼び出す
    // どの番組に(program.id)、どのコーナー名を追加するか(newCornerName)を伝える
    onAddCorner(program.id, newCornerName);
    setNewCornerName(''); // 入力欄をクリア
  };

  return (
    <li>
      <strong>{program.name}</strong> ({program.email})
      <p>コーナー: {program.corners.join(', ')}</p>

      {/* コーナー追加用の入力欄とボタン */}
      <div className="add-corner-form">
        <input
          type="text"
          value={newCornerName}
          onChange={(e) => setNewCornerName(e.target.value)}
          placeholder="新しいコーナー名"
        />
        <button onClick={handleAddClick}>コーナーを追加</button>
      </div>
    </li>
  );
}

export default ProgramItem;