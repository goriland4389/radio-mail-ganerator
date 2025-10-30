
function Settings({ radioName, setRadioName, address, setAddress, realName, setRealName }) {

    return (
        <div className="setting-box">
            <h2>基本情報設定</h2>

            <input
            type="text"
            value={radioName}
            onChange={(e) => setRadioName(e.target.value)}
            placeholder="ラジオネーム"
            />
            <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="住所"
            />
            <input
            type="text"
            value={realName}
            onChange={(e) => setRealName(e.target.value)}
            placeholder="氏名"
            />
        </div>
    );
}

export default Settings;