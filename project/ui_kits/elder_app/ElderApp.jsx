// ElderApp.jsx — mounts the elder/wisdom-provider app inside an iOS frame.

function ElderApp() {
  const [tab, setTab] = React.useState('home');
  return (
    <IOSDevice width={390} height={812} dark={false}>
      <div style={{ position: 'relative', width: '100%', height: '100%', background: '#FFF8F0', overflow: 'hidden' }}>
        {tab === 'home'   && <HomeView onScheduleVisit={() => {}} onMyStories={() => setTab('bank')} />}
        {tab === 'bank'   && <WisdomBankView />}
        {tab === 'redeem' && <RedeemView />}
        <ElderTabBar tab={tab} setTab={setTab} />
      </div>
    </IOSDevice>
  );
}

const elderRoot = ReactDOM.createRoot(document.getElementById('app'));
elderRoot.render(<ElderApp />);
