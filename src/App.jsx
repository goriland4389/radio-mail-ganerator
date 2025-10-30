import { useLocalStorage } from "./hooks/useLocalStorage";
import Settings from "./components/Settings";
import ProgramManager from "./components/ProgramManager";
import MailGenerator from "./components/MailGenerator";
import "./App.css";

function App() {

  const [radioName, setRadioName] = useLocalStorage('radioName', '');
  const [address, setAddress] = useLocalStorage('address', '');
  const [realName, setRealName] = useLocalStorage('realName', '');

  const [programs, setPrograms] = useLocalStorage('programs', []);

  // コーナーを追加する関数
  const handleAddCorner = (programId, cornerName) => {
    // programs 配列を map でループ処理
    const updatedPrograms = programs.map(program => {
      // もし、現在の program の id が、コーナーを追加したい programId と一致したら
      if (program.id === programId) {
        // 新しいコーナーを追加した「新しい corners 配列」を作る
        const updatedCorners = [...program.corners, cornerName];
        // 元の program オブジェクトをコピーし、corners だけを新しい配列で上書きした
        // 「新しい program オブジェクト」を返す
        return { ...program, corners: updatedCorners };
      } else {
        // IDが一致しない場合は、元の program オブジェクトをそのまま返す
        return program;
      }
    });
    // State更新関数（setPrograms）に、更新後の「新しい programs 配列」を渡す
    setPrograms(updatedPrograms);
  };

  return (
    <div className="app-container">
      <h1>ラジオメール作成ツール</h1>

      <MailGenerator 
        radioName={radioName} 
        address={address} 
        realName={realName} 
        programs={programs} 
      />

      <hr/>

      {/* Settingsコンポーネントをここで呼び出す */}
      <Settings 
      radioName={radioName} setRadioName={setRadioName}
      address={address} setAddress={setAddress}
      realName={realName} setRealName={setRealName}
      />

      <hr />{/* 区切り線を追加 */}

      {/* 2. ProgramManager コンポーネントを呼び出す */}
      <ProgramManager 
      programs={programs}
      setPrograms={setPrograms}
      onAddCorner={handleAddCorner}
      />
    </div>
  );
}

export default App;
