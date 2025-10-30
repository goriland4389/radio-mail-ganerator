import { useState } from 'react';
import ProgramItem from './ProgramItem';

function ProgramManager({ programs, setPrograms, onAddCorner }) {
  
  // 2. 新しく追加する番組の入力欄用
  const [newProgramName, setNewProgramName] = useState('');
  const [newProgramEmail, setNewProgramEmail] = useState('');

  // 3. 「追加」ボタンが押されたときの処理
  const handleAddProgram = () => {
    if (!newProgramName || !newProgramEmail) {
      alert("番組名とメールアドレスを入力してください。");
      return;
    }

    // 新しい番組オブジェクトを作成
    const newProgram = {
      id: Date.now(), // IDは現在時刻を使ってユニークにする
      name: newProgramName,
      email: newProgramEmail,
      corners: [] // コーナーリストは最初は空
    };

    // スプレッド構文で、既存のリストに新しい番組を追加
    setPrograms([...programs, newProgram]);

    // 入力欄をクリア
    setNewProgramName('');
    setNewProgramEmail('');
  };

  return (
    <div className="program-manager-box">
      <h2>番組管理</h2>

      {/* 番組追加フォーム */}
      <div className="add-program-form">
        <input
          type="text"
          value={newProgramName}
          onChange={(e) => setNewProgramName(e.target.value)}
          placeholder="番組名"
        />
        <input
          type="email"
          value={newProgramEmail}
          onChange={(e) => setNewProgramEmail(e.target.value)}
          placeholder="番組のメールアドレス"
        />
        
        <button onClick={handleAddProgram}>番組を追加</button>
      </div>


      {/* 番組リスト表示 */}
      <h3>登録済み番組リスト</h3>
      <ul>
        {programs.map(program => (
          <ProgramItem
            key={program.id}
            program={program}
            onAddCorner={onAddCorner}
            />
        ))}
      </ul>
    </div>
  );
}

export default ProgramManager;