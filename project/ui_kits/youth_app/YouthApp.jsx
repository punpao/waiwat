// YouthApp.jsx — mounts the youth/volunteer app inside an iOS frame.

function YouthApp() {
  const [tab, setTab] = React.useState('map');
  const [arRevealed, setArRevealed] = React.useState(false);
  const [showUpload, setShowUpload] = React.useState(false);

  React.useEffect(() => { if (tab !== 'ar') setArRevealed(false); }, [tab]);

  return (
    <IOSDevice width={390} height={812} dark={true}>
      <div style={{ position: 'relative', width: '100%', height: '100%', background: '#20305E', overflow: 'hidden' }}>
        {tab === 'map'  && <MapView onOpenSpot={() => { setTab('ar'); setTimeout(() => setArRevealed(true), 300); }} onUpload={() => setShowUpload(true)} />}
        {tab === 'ar'   && <ARScanView revealed={arRevealed} onTrigger={() => setArRevealed(true)} onDismiss={() => setArRevealed(false)} />}
        {tab === 'jobs' && <JobsView />}
        <YouthTabBar tab={tab} setTab={setTab} />
        {showUpload && <UploadView onClose={() => setShowUpload(false)} />}
      </div>
    </IOSDevice>
  );
}

const youthRoot = ReactDOM.createRoot(document.getElementById('app'));
youthRoot.render(<YouthApp />);
