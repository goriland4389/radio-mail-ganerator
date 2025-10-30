import { useState } from 'react';

// App.jsxから全ての情報をPropsで受け取ります
function MailGenerator({ radioName, address, realName, programs }) {
  // このコンポーネント内で一時的に使うState
  const [selectedProgramId, setSelectedProgramId] = useState('');
  const [selectedCorner, setSelectedCorner] = useState('');
  const [mailBody, setMailBody] = useState('');

  // ★重要：選択中の番組オブジェクトをIDから見つけ出す
  const selectedProgram = programs.find(p => p.id === Number(selectedProgramId));

  // Gmailを生成する関数
  const handleGenerateMail = () => {
    if (!selectedProgram) {
      alert("番組を選択してください。");
      return;
    }

    // メールの件名と本文を組み立てる
    const subject = `${selectedCorner}`;
    const body = `

    ${mailBody}

    ----------------
    ラジオネーム:${radioName}
    住所: ${address}
    氏名: ${realName}
        `;

    // Gmailの作成画面を開く
    const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${selectedProgram.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
  };

  return (
    <div className="mail-generator-box">
      <h2>メール作成</h2>
      
      {/* 1. 番組ドロップダウン */}
      <select onChange={(e) => setSelectedProgramId(e.target.value)} value={selectedProgramId}>
        <option value="">番組を選択してください</option>
        {programs.map(program => (
          <option key={program.id} value={program.id}>
            {program.name}
          </option>
        ))}
      </select>

      {/* 2. コーナードロップダウン (番組が選ばれた時だけ表示) */}
      {selectedProgram && (
        <select onChange={(e) => setSelectedCorner(e.target.value)} value={selectedCorner}>
          <option value="">コーナーを選択してください</option>
          <option value="ふつおた">ふつおた</option>

          {selectedProgram.corners.map(corner => (
                <option key={corner} value={corner}>
                  {corner}
                </option>
              ))}
          
        </select>
      )}

      {/* 3. 本文入力欄 */}
      <textarea
        rows="10"
        value={mailBody}
        onChange={(e) => setMailBody(e.target.value)}
        placeholder="ここにメール本文（ネタ）を入力..."
      />

      {/* 4. 生成ボタン */}
      <button onClick={handleGenerateMail}>Gmailを作成</button>
    </div>
  );
}

export default MailGenerator;