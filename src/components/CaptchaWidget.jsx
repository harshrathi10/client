import React, { useEffect, useState } from 'react';

const CaptchaWidget = React.memo(() => {
    const [status, setStatus] = useState('Initializing...');

    useEffect(() => {
        const initCaptchaWhenReady = () => {
            if (window.InitCaptcha) {
                try {
                    console.log('CyberSiARA script loaded. Initializing...');
                    window.InitCaptcha('TEST-CYBERSIARA');
                    setStatus('Ready (Script Loaded)');
                } catch (error) {
                    console.error('InitCaptcha failed:', error);
                    setStatus(`Error: ${error.message}`);
                }
            } else {
                const jqStatus = window.jQuery ? 'jQuery Loaded' : 'jQuery MISSING';
                setStatus(`Waiting for script... (${jqStatus})`);
                console.warn('InitCaptcha not found yet, retrying...');
            }
        };

        let attempts = 0;
        const intervalId = setInterval(() => {
            attempts++;
            if (window.InitCaptcha) {
                initCaptchaWhenReady();
                clearInterval(intervalId);
            } else if (attempts > 20) {
                setStatus('Timeout: Script not loaded. Check network/blocker.');
                clearInterval(intervalId);
            }
        }, 500);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div style={{ margin: '1rem 0' }}>
            <div className="SiaraShield"></div>
            <small style={{ color: '#888', display: 'block', marginTop: '5px' }}>
                Status: {status}
            </small>
        </div>
    );
});

CaptchaWidget.displayName = 'CaptchaWidget';

export default CaptchaWidget;
