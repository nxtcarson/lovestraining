// ==UserScript==
// @name         Instant Course Complete
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Auto complete courses by waiting for SCORM API
// @author       You
// @match        https://loves.plateau.com/learning/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    
    const maxWaitTime = 15000; // Wait up to 15 seconds
    const interval = 500;    // Check every 0.5 seconds
    let timer = null;

    const executeExploit = () => {
        if (window.API && typeof window.API.LMSInitialize === 'function') {
            if(timer) {
                clearInterval(timer);
                timer = null; // Ensure it only runs once
            }
            try {
                window.API.LMSInitialize('');
                window.API.LMSSetValue('cmi.core.lesson_status', 'completed');
                window.API.LMSSetValue('cmi.core.score.raw', '100');
                window.API.LMSSetValue('cmi.core.score.min', '0');
                window.API.LMSSetValue('cmi.core.score.max', '100');
                window.API.LMSSetValue('cmi.core.exit', 'normal');
                window.API.LMSSetValue('cmi.core.session_time', '00:01:00');
                window.API.LMSCommit('');
                window.API.LMSFinish('');
                
                setTimeout(() => {
                    const allButtons = document.querySelectorAll('button, input[type="button"], input[type="submit"]');
                    for (let btn of allButtons) {
                        const text = (btn.textContent || btn.value || '').toLowerCase();
                        if (text.includes('verify') || text.includes('complete') || text.includes('finish')) {
                            btn.click();
                            break;
                        }
                    }
                }, 2000);
            } catch (error) {
                // Fail silently
            }
        }
    };

    // Start checking for the API
    timer = setInterval(executeExploit, interval);

    // Stop checking after the max wait time
    setTimeout(() => {
        if (timer) {
            clearInterval(timer);
        }
    }, maxWaitTime);

})(); 