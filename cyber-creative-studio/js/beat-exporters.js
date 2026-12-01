/**
 * 💾 CYBER BEAT PRO EXPORTERS MODULE (v4.0)
 * 1. Studio HD WAV Exporter (1:1 identical with live Multi-Synth, Reverb, Delay, Sidechain & Mastering)
 * 2. Multi-Stem WAV Exporter (Drums, Bass, Melody, Chords & FX)
 * 3. Standard MIDI (.mid Format 1) Multi-Track Exporter (FL Studio / Ableton / Logic compatible)
 * 4. 9:16 Vertical Audio-Reactive Music Video Reel Recorder (TikTok / Reels / Shorts)
 */
(function (global) {
    'use strict';

    class BeatExporters {
        /**
         * Determine category for stem filtering & muting.
         */
        static getStemCategory(track) {
            if (!track) return 'fx';
            const id = track.id || '';
            if (['kick', 'snare', 'hihat_c', 'hihat_o', 'cowbell', 'clap'].includes(id)) return 'drums';
            if (id === 'bass') return 'bass';
            if (id === 'lead_high' || id === 'lead_mid') return 'melody';
            return 'fx'; // lead_low (pad/chords), sfx_laser, sfx_impact
        }

        /**
         * Render full song or single stem offline using the EXACT same BeatSynthEngine graph as live playback.
         */
        static async renderSongOffline(engine, stemFilter = null) {
            const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
            if (!OfflineCtx) throw new Error('OfflineAudioContext not supported in this browser.');

            const sequence = engine.getExportSequence();
            const stepDur = (60 / engine.bpm) / 4;
            const totalSteps = sequence.length * 16;
            const tailSeconds = 2.4; // Let reverb & delay tails ring naturally
            const duration = Math.max(2, totalSteps * stepDur + tailSeconds);
            const sampleRate = 44100;

            const offlineCtx = new OfflineCtx(2, Math.ceil(sampleRate * duration), sampleRate);
            const graph = engine.synthEngine.createAudioGraph(offlineCtx, {
                filterCutoff: engine.filterCutoff,
                filterQ: engine.filterQ,
                reverbWet: engine.reverbWet,
                delayWet: engine.delayWet,
                bpm: engine.bpm,
                masteringProfile: stemFilter ? 'off' : engine.masteringProfile
            });
            graph.output.connect(offlineCtx.destination);

            const swingSec = ((engine.swing || 0) / 100) * (stepDur * 0.48);

            let globalStep = 0;
            for (let b = 0; b < sequence.length; b++) {
                const patIdx = sequence[b];
                const patternTracks = engine.patterns[patIdx] || engine.patterns[0];
                const hasSolo = patternTracks.some(t => t.isSolo);

                for (let s = 0; s < 16; s++) {
                    const effectiveStep = engine.isReversed ? (15 - s) : s;
                    const swingOffset = (s % 2 === 1) ? swingSec : 0;
                    const t = globalStep * stepDur + swingOffset + 0.02;

                    for (let ti = 0; ti < patternTracks.length; ti++) {
                        const track = patternTracks[ti];
                        const val = track.steps[effectiveStep];
                        if (!val) continue;
                        if (hasSolo && !track.isSolo) continue;
                        if (track.isMuted) continue;

                        const cat = BeatExporters.getStemCategory(track);
                        if (engine.stemMutes && engine.stemMutes[cat]) continue;
                        if (stemFilter && cat !== stemFilter) continue;

                        const velocity = val === 2 ? 1.28 : 0.92;
                        engine.synthEngine.playTrackStep(graph, track, t, effectiveStep, {
                            drumKit: engine.drumKit,
                            sidechain: stemFilter ? 0 : engine.sidechainAmount,
                            bpm: engine.bpm,
                            velocity,
                            brightness: engine.moodBrightness || 1.0
                        });
                    }
                    globalStep++;
                }
            }

            return await offlineCtx.startRendering();
        }

        static bufferToWave(abuffer) {
            const numOfChan = abuffer.numberOfChannels;
            const len = abuffer.length;
            const length = len * numOfChan * 2 + 44;
            const buffer = new ArrayBuffer(length);
            const view = new DataView(buffer);
            const channels = [];
            let pos = 0;

            const setUint16 = (data) => { view.setUint16(pos, data, true); pos += 2; };
            const setUint32 = (data) => { view.setUint32(pos, data, true); pos += 4; };

            setUint32(0x46464952); // RIFF
            setUint32(length - 8);
            setUint32(0x45564157); // WAVE
            setUint32(0x20746d66); // fmt 
            setUint32(16);
            setUint16(1); // PCM
            setUint16(numOfChan);
            setUint32(abuffer.sampleRate);
            setUint32(abuffer.sampleRate * 2 * numOfChan);
            setUint16(numOfChan * 2);
            setUint16(16);
            setUint32(0x61746164); // data
            setUint32(length - pos - 4);

            for (let i = 0; i < numOfChan; i++) channels.push(abuffer.getChannelData(i));

            let offset = 0;
            while (pos < length) {
                for (let i = 0; i < numOfChan; i++) {
                    let sample = Math.max(-1, Math.min(1, channels[i][offset]));
                    sample = (sample < 0 ? sample * 32768 : sample * 32767) | 0;
                    view.setInt16(pos, sample, true);
                    pos += 2;
                }
                offset++;
            }
            return new Blob([buffer], { type: 'audio/wav' });
        }

        static triggerDownload(blob, filename) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
                if (a.remove) a.remove();
                URL.revokeObjectURL(url);
            }, 2500);
        }

        static async exportFullSongWAV(engine) {
            if (typeof window.guardPremium === 'function' && !window.guardPremium(null, 'Export Full Song WAV HD')) return;
            const btn = document.getElementById('btn-beat-export');
            const prevHtml = btn ? btn.innerHTML : '';
            if (btn) btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + (window.I18N ? window.I18N.t('btn_exporting_audio') : 'RENDERING WAV...');

            try {
                const rendered = await BeatExporters.renderSongOffline(engine, null);
                const wavBlob = BeatExporters.bufferToWave(rendered);
                const safeGenre = (engine.currentGenre || 'cyber').replace(/[^a-z0-9_-]/gi, '');
                BeatExporters.triggerDownload(wavBlob, `CyberBeat-${safeGenre}-${engine.bpm}bpm-${Date.now()}.wav`);
                engine.showToast('💾 ' + (window.I18N ? window.I18N.t('msg_wav_exported') : 'Studio HD WAV exported with Mastering & FX!'));
            } catch (err) {
                console.error('WAV export error:', err);
                engine.showToast('❌ WAV export error: ' + err.message);
            } finally {
                if (btn && prevHtml) btn.innerHTML = prevHtml;
            }
        }

        static async exportStemsWAV(engine) {
            if (typeof window.guardPremium === 'function' && !window.guardPremium(null, 'Export Individual Stems (WAV)')) return;
            const btn = document.getElementById('btn-beat-export-stems');
            const prevHtml = btn ? btn.innerHTML : '';
            if (btn) btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> STEMS...';

            const stems = ['drums', 'bass', 'melody', 'fx'];
            const safeGenre = (engine.currentGenre || 'cyber').replace(/[^a-z0-9_-]/gi, '');

            try {
                for (let i = 0; i < stems.length; i++) {
                    const st = stems[i];
                    engine.showToast(`🎚️ Rendering stem ${i + 1}/4: ${st.toUpperCase()}...`);
                    const rendered = await BeatExporters.renderSongOffline(engine, st);
                    const wavBlob = BeatExporters.bufferToWave(rendered);
                    BeatExporters.triggerDownload(wavBlob, `CyberBeat-${safeGenre}-${engine.bpm}bpm-STEM-${st.toUpperCase()}.wav`);
                    await new Promise(r => setTimeout(r, 350));
                }
                engine.showToast('✅ All 4 Studio Stems (Drums, Bass, Melody, Chords/FX) exported!');
            } catch (err) {
                console.error('Stems export error:', err);
                engine.showToast('❌ Stems export error: ' + err.message);
            } finally {
                if (btn && prevHtml) btn.innerHTML = prevHtml;
            }
        }

        // ══════════════════════════════════════════════════════════════
        // 🎼 STANDARD MIDI (.MID FORMAT 1) MULTI-TRACK EXPORTER
        // ══════════════════════════════════════════════════════════════

        static freqToMidi(freq) {
            if (!freq || freq < 16) return 60;
            return Math.max(24, Math.min(108, Math.round(69 + 12 * Math.log2(freq / 440))));
        }

        static encodeVLQ(value) {
            let v = Math.max(0, Math.floor(value));
            const bytes = [v & 0x7F];
            while ((v >>= 7) > 0) {
                bytes.push((v & 0x7F) | 0x80);
            }
            return bytes.reverse();
        }

        static strToBytes(str) {
            const arr = [];
            for (let i = 0; i < str.length; i++) arr.push(str.charCodeAt(i) & 0x7F);
            return arr;
        }

        static buildMidiTrackChunk(events) {
            // events: Array of { tick, bytes }
            events.sort((a, b) => a.tick - b.tick);
            const body = [];
            let lastTick = 0;
            for (let i = 0; i < events.length; i++) {
                const ev = events[i];
                const delta = Math.max(0, ev.tick - lastTick);
                lastTick = ev.tick;
                body.push(...BeatExporters.encodeVLQ(delta), ...ev.bytes);
            }
            // End of Track meta event
            body.push(0x00, 0xFF, 0x2F, 0x00);

            const len = body.length;
            return [
                0x4D, 0x54, 0x72, 0x6B, // MTrk
                (len >> 24) & 0xFF, (len >> 16) & 0xFF, (len >> 8) & 0xFF, len & 0xFF,
                ...body
            ];
        }

        static exportMIDI(engine) {
            if (typeof window.guardPremium === 'function' && !window.guardPremium(null, 'Export Pro MIDI (.mid)')) return;

            try {
                const PPQ = 480;
                const stepTicks = PPQ / 4; // 120 ticks per 16th note
                const swingTicks = Math.round(((engine.swing || 0) / 100) * (stepTicks * 0.45));
                const sequence = engine.getExportSequence();
                const tempoMicro = Math.round(60000000 / engine.bpm);

                const tracksChunks = [];

                // Track 0: Tempo & Meta Track
                const metaEvents = [
                    { tick: 0, bytes: [0xFF, 0x03, ...BeatExporters.encodeVLQ(14), ...BeatExporters.strToBytes('IA Code Studio')] },
                    { tick: 0, bytes: [0xFF, 0x51, 0x03, (tempoMicro >> 16) & 0xFF, (tempoMicro >> 8) & 0xFF, tempoMicro & 0xFF] },
                    { tick: 0, bytes: [0xFF, 0x58, 0x04, 0x04, 0x02, 0x18, 0x08] } // 4/4
                ];
                tracksChunks.push(BeatExporters.buildMidiTrackChunk(metaEvents));

                // Track 1: Drums (GM Channel 10 -> status 0x99 / 0x89)
                const drumMap = { kick: 36, snare: 38, hihat_c: 42, hihat_o: 46, cowbell: 56, clap: 39 };
                const drumEvents = [
                    { tick: 0, bytes: [0xFF, 0x03, 5, ...BeatExporters.strToBytes('Drums')] }
                ];

                let globalStep = 0;
                sequence.forEach(patIdx => {
                    const patternTracks = engine.patterns[patIdx] || engine.patterns[0];
                    const hasSolo = patternTracks.some(t => t.isSolo);
                    for (let s = 0; s < 16; s++) {
                        const eff = engine.isReversed ? (15 - s) : s;
                        const tick = globalStep * stepTicks + (s % 2 === 1 ? swingTicks : 0);
                        patternTracks.forEach(tr => {
                            if (drumMap[tr.id] === undefined) return;
                            const val = tr.steps[eff];
                            if (!val || tr.isMuted || (hasSolo && !tr.isSolo)) return;
                            const vel = val === 2 ? 120 : 94;
                            const note = drumMap[tr.id];
                            drumEvents.push({ tick, bytes: [0x99, note, vel] });
                            drumEvents.push({ tick: tick + 80, bytes: [0x89, note, 0] });
                        });
                        globalStep++;
                    }
                });
                tracksChunks.push(BeatExporters.buildMidiTrackChunk(drumEvents));

                // Tracks 2-5: Melodic Tracks
                const melodySpecs = [
                    { id: 'bass', name: 'Bass', ch: 0, prog: 38, lenTicks: stepTicks * 2 - 15 },
                    { id: 'lead_high', name: 'Lead High', ch: 1, prog: 81, lenTicks: stepTicks * 2 - 15 },
                    { id: 'lead_mid', name: 'Chords / Mid', ch: 2, prog: 4, lenTicks: stepTicks * 2 - 15 },
                    { id: 'lead_low', name: 'Pad / Harmony', ch: 3, prog: 89, lenTicks: stepTicks * 4 - 20 }
                ];

                melodySpecs.forEach(spec => {
                    const evs = [
                        { tick: 0, bytes: [0xFF, 0x03, spec.name.length, ...BeatExporters.strToBytes(spec.name)] },
                        { tick: 0, bytes: [0xC0 | spec.ch, spec.prog] }
                    ];
                    let gStep = 0;
                    sequence.forEach(patIdx => {
                        const patternTracks = engine.patterns[patIdx] || engine.patterns[0];
                        const hasSolo = patternTracks.some(t => t.isSolo);
                        const tr = patternTracks.find(t => t.id === spec.id);
                        for (let s = 0; s < 16; s++) {
                            const eff = engine.isReversed ? (15 - s) : s;
                            if (tr && tr.steps[eff] && !tr.isMuted && (!hasSolo || tr.isSolo)) {
                                const tick = gStep * stepTicks + (s % 2 === 1 ? swingTicks : 0);
                                const freq = (tr.stepFreqs && tr.stepFreqs[eff]) || tr.freq || 220;
                                const note = BeatExporters.freqToMidi(freq);
                                const vel = tr.steps[eff] === 2 ? 118 : 92;
                                evs.push({ tick, bytes: [0x90 | spec.ch, note, vel] });
                                evs.push({ tick: tick + spec.lenTicks, bytes: [0x80 | spec.ch, note, 0] });
                            }
                            gStep++;
                        }
                    });
                    tracksChunks.push(BeatExporters.buildMidiTrackChunk(evs));
                });

                const numTracks = tracksChunks.length;
                const header = [
                    0x4D, 0x54, 0x68, 0x64, // MThd
                    0x00, 0x00, 0x00, 0x06, // header length
                    0x00, 0x01,             // format 1 (multi-track)
                    (numTracks >> 8) & 0xFF, numTracks & 0xFF,
                    (PPQ >> 8) & 0xFF, PPQ & 0xFF
                ];

                const allBytes = [...header];
                tracksChunks.forEach(chunk => allBytes.push(...chunk));
                const midiBlob = new Blob([new Uint8Array(allBytes)], { type: 'audio/midi' });
                const safeGenre = (engine.currentGenre || 'cyber').replace(/[^a-z0-9_-]/gi, '');
                BeatExporters.triggerDownload(midiBlob, `CyberBeat-${safeGenre}-${engine.bpm}bpm-${Date.now()}.mid`);
                engine.showToast('🎼 ' + (window.I18N ? window.I18N.t('msg_midi_exported') : 'Multi-track MIDI (.mid) exported for FL Studio / Ableton!'));
            } catch (err) {
                console.error('MIDI export error:', err);
                engine.showToast('❌ MIDI export failed: ' + err.message);
            }
        }

        // ══════════════════════════════════════════════════════════════
        // 🎬 9:16 VERTICAL AUDIO-REACTIVE MUSIC VIDEO REEL RECORDER
        // ══════════════════════════════════════════════════════════════

        static async exportMusicReel9x16(engine) {
            if (engine._isRecordingReel) return;
            if (typeof MediaRecorder === 'undefined') {
                engine.showToast('❌ MediaRecorder is not supported in this browser.');
                return;
            }

            engine.initAudioContext();
            if (engine.audioCtx && engine.audioCtx.state === 'suspended') {
                await engine.audioCtx.resume();
            }

            const btn = document.getElementById('btn-beat-export-reel');
            const prevHtml = btn ? btn.innerHTML : '';
            engine._isRecordingReel = true;

            const canvas = document.createElement('canvas');
            canvas.width = 720;
            canvas.height = 1280;
            const ctx = canvas.getContext('2d');

            // Create MediaStream destination tapped cleanly from master output
            const streamDest = engine.audioCtx.createMediaStreamDestination();
            engine.masterGraph.output.connect(streamDest);

            // Start playback cleanly from beginning of arrangement
            const wasPlaying = engine.isPlaying;
            if (!wasPlaying) {
                engine.play(true);
            } else {
                engine.currentArrangeIndex = 0;
                engine.currentPatternIndex = engine.arrangement[0] || 0;
                engine.currentStep = 0;
            }

            const videoStream = canvas.captureStream(30);
            const combinedStream = new MediaStream([
                ...videoStream.getVideoTracks(),
                ...streamDest.stream.getAudioTracks()
            ]);

            const mimeCandidates = [
                'video/webm;codecs=vp9,opus',
                'video/webm;codecs=vp8,opus',
                'video/webm'
            ];
            const mimeType = mimeCandidates.find(m => MediaRecorder.isTypeSupported(m)) || '';
            const recorder = new MediaRecorder(combinedStream, mimeType ? { mimeType, videoBitsPerSecond: 4500000 } : undefined);
            const chunks = [];

            recorder.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) chunks.push(e.data);
            };

            const durationMs = 15000; // Crisp 15s social Reel showcase
            const startTime = performance.now();
            const particles = Array.from({ length: 55 }, () => ({
                x: Math.random() * 720,
                y: Math.random() * 1280,
                r: 1.5 + Math.random() * 3.5,
                vy: -0.6 - Math.random() * 1.8,
                hue: Math.random() > 0.5 ? '#00f2fe' : '#ff007f'
            }));

            const genreLabel = (engine.GENRES && engine.GENRES[engine.currentGenre])
                ? engine.GENRES[engine.currentGenre].name
                : (engine.currentGenre || 'CYBER SYNTH').toUpperCase();
            const isPremium = typeof window.isUserPremium === 'function' && window.isUserPremium();

            let rafId = null;
            const drawFrame = () => {
                const elapsed = performance.now() - startTime;
                const progress = Math.min(1, elapsed / durationMs);

                if (btn) {
                    const secLeft = Math.max(0, Math.ceil((durationMs - elapsed) / 1000));
                    btn.innerHTML = `<i class="fa-solid fa-circle" style="color:#ff0055;"></i> REC REEL (${secLeft}s)`;
                }

                const w = 720, h = 1280;
                // Background deep gradient
                const bg = ctx.createLinearGradient(0, 0, 0, h);
                bg.addColorStop(0, '#040614');
                bg.addColorStop(0.5, '#0b102c');
                bg.addColorStop(1, '#120520');
                ctx.fillStyle = bg;
                ctx.fillRect(0, 0, w, h);

                // Fetch real-time FFT + Waveform
                const binCount = engine.analyser ? engine.analyser.frequencyBinCount : 64;
                const freqData = new Uint8Array(binCount);
                const timeData = new Uint8Array(binCount);
                if (engine.analyser) {
                    engine.analyser.getByteFrequencyData(freqData);
                    engine.analyser.getByteTimeDomainData(timeData);
                }
                const bassEnergy = (freqData[0] + freqData[1] + freqData[2] + freqData[3]) / (4 * 255);

                // Animated Perspective Neon Floor Grid
                const horizonY = h * 0.68;
                ctx.strokeStyle = `rgba(0, 242, 254, ${0.18 + bassEnergy * 0.35})`;
                ctx.lineWidth = 1.5;
                for (let i = -8; i <= 8; i++) {
                    ctx.beginPath();
                    ctx.moveTo(w / 2 + i * 24, horizonY);
                    ctx.lineTo(w / 2 + i * 165, h);
                    ctx.stroke();
                }
                const scroll = ((elapsed * (engine.bpm / 60) * 0.08) % 1);
                for (let row = 0; row < 10; row++) {
                    const t = (row + scroll) / 10;
                    const y = horizonY + Math.pow(t, 1.8) * (h - horizonY);
                    ctx.beginPath();
                    ctx.moveTo(0, y);
                    ctx.lineTo(w, y);
                    ctx.stroke();
                }

                // Floating reactive particles
                particles.forEach(p => {
                    p.y += p.vy * (1 + bassEnergy * 3.2);
                    if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
                    ctx.fillStyle = p.hue;
                    ctx.globalAlpha = 0.4 + bassEnergy * 0.5;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r * (1 + bassEnergy * 0.7), 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.globalAlpha = 1;

                // Central Circular Audio-Reactive Core + Radial Spectrum
                const cx = w / 2, cy = h * 0.44;
                const baseRadius = 115 + bassEnergy * 46;

                const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseRadius * 2.1);
                glow.addColorStop(0, 'rgba(255, 0, 127, 0.55)');
                glow.addColorStop(0.5, 'rgba(0, 242, 254, 0.25)');
                glow.addColorStop(1, 'transparent');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(cx, cy, baseRadius * 2.1, 0, Math.PI * 2);
                ctx.fill();

                const bars = 48;
                for (let i = 0; i < bars; i++) {
                    const angle = (i / bars) * Math.PI * 2 - Math.PI / 2 + elapsed * 0.0004;
                    const val = freqData[Math.floor((i / bars) * Math.min(binCount, 48))] / 255;
                    const barLen = 18 + val * 155;
                    const x1 = cx + Math.cos(angle) * baseRadius;
                    const y1 = cy + Math.sin(angle) * baseRadius;
                    const x2 = cx + Math.cos(angle) * (baseRadius + barLen);
                    const y2 = cy + Math.sin(angle) * (baseRadius + barLen);
                    ctx.strokeStyle = i % 2 === 0 ? '#00f2fe' : '#ff007f';
                    ctx.lineWidth = 6;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(x1, y1);
                    ctx.lineTo(x2, y2);
                    ctx.stroke();
                }

                // Inner Core Circle
                ctx.fillStyle = '#070b1e';
                ctx.strokeStyle = '#00f2fe';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.arc(cx, cy, baseRadius - 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                // BPM & Key inside core
                ctx.fillStyle = '#ffffff';
                ctx.textAlign = 'center';
                ctx.font = '900 44px Orbitron, sans-serif';
                ctx.fillText(String(engine.bpm), cx, cy + 6);
                ctx.fillStyle = '#00f2fe';
                ctx.font = '700 18px Orbitron, sans-serif';
                ctx.fillText(`BPM • ${engine.rootKey} ${engine.scaleType.toUpperCase()}`, cx, cy + 36);

                // Neon Oscilloscope Ribbon
                ctx.strokeStyle = '#ffb703';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                const waveY = h * 0.78;
                for (let i = 0; i < binCount; i++) {
                    const x = (i / (binCount - 1)) * (w - 80) + 40;
                    const v = (timeData[i] - 128) / 128;
                    const y = waveY + v * 95;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();

                // Top Header HUD
                ctx.fillStyle = '#00f2fe';
                ctx.font = '800 22px Orbitron, sans-serif';
                ctx.fillText('CYBER BEAT & FULL SYNTH STUDIO', cx, 110);
                ctx.fillStyle = '#ffffff';
                ctx.font = '900 34px Orbitron, sans-serif';
                ctx.fillText(genreLabel.slice(0, 26), cx, 158);

                // Active Section Pill
                const secNames = ['INTRO', 'VERSE', 'DROP', 'OUTRO'];
                const activeSec = secNames[engine.currentPatternIndex] || 'LIVE';
                ctx.fillStyle = 'rgba(255, 0, 127, 0.25)';
                ctx.strokeStyle = '#ff007f';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(cx - 110, 184, 220, 42, 21);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#ffffff';
                ctx.font = '800 18px Orbitron, sans-serif';
                ctx.fillText('● SECTION: ' + activeSec, cx, 211);

                // Progress bar at bottom
                ctx.fillStyle = 'rgba(255,255,255,0.14)';
                ctx.fillRect(60, h - 140, w - 120, 8);
                const progGrad = ctx.createLinearGradient(60, 0, w - 60, 0);
                progGrad.addColorStop(0, '#00f2fe');
                progGrad.addColorStop(1, '#ff007f');
                ctx.fillStyle = progGrad;
                ctx.fillRect(60, h - 140, (w - 120) * progress, 8);

                // Branding Watermark (subtle for premium, clear for free viral sharing)
                ctx.fillStyle = isPremium ? 'rgba(255,255,255,0.45)' : '#ffffff';
                ctx.font = '800 22px Orbitron, sans-serif';
                ctx.fillText('⚡ CREATED WITH IA-CODESTUDIO.COM', cx, h - 75);
                if (!isPremium) {
                    ctx.fillStyle = '#00f2fe';
                    ctx.font = '600 16px Inter, sans-serif';
                    ctx.fillText('Free Browser Synth Workstation • Try it live!', cx, h - 42);
                }

                if (elapsed < durationMs && engine._isRecordingReel) {
                    rafId = requestAnimationFrame(drawFrame);
                } else if (recorder.state === 'recording') {
                    recorder.stop();
                }
            };

            recorder.onstop = () => {
                if (rafId) cancelAnimationFrame(rafId);
                try { engine.masterGraph.output.disconnect(streamDest); } catch (e) {}
                combinedStream.getTracks().forEach(t => t.stop());
                engine._isRecordingReel = false;
                if (!wasPlaying && engine.isPlaying) engine.stop();
                if (btn && prevHtml) btn.innerHTML = prevHtml;

                if (chunks.length > 0) {
                    const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
                    BeatExporters.triggerDownload(blob, `CyberBeat-Reel-9x16-${engine.bpm}bpm-${Date.now()}.webm`);
                    engine.showToast('🎬 ' + (window.I18N ? window.I18N.t('msg_reel_exported') : '9:16 Music Video Reel exported! Ready for TikTok & Reels!'));
                }
            };

            recorder.start(250);
            engine.showToast('🎬 Recording 15s 9:16 Audio-Reactive Music Reel...');
            drawFrame();
        }
    }

    global.BeatExporters = BeatExporters;
})(window);
