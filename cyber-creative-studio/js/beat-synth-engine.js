/**
 * 🎛️ CYBER BEAT PRO MULTI-SYNTH & DRUM AUDIO ENGINE (v4.0)
 * Shared 1:1 synthesis engine for BOTH Live Web Audio playback and Offline WAV/Stem rendering.
 * Features:
 * - 5 authentic procedural Drum Kits (808/909/Retro Gated/Phonk/Lo-Fi) using real noise buffers & resonant filtering
 * - 8 distinct Synth Engines (SuperSaw, Reese Bass, Sub 808 Glide, Acid 303, FM Rhodes, Warm Pad, Pluck/Koto, 8-Bit Pulse)
 * - Generated Stereo Convolution Reverb + Stereo Ping-Pong Dub Delay + Sidechain Ducking + Zero-Leak FX Bus
 * - 5-Profile Studio Mastering Chain (Clean, Radio Hit, Club Sub-Boost, Cosmic IMAX, Vintage Tape)
 */
(function (global) {
    'use strict';

    const DRUM_KITS = {
        cyber_808: {
            label: '🌆 Cyber 808 Punch',
            kickStart: 165, kickEnd: 34, kickDecay: 0.24, kickDrive: 0.25, kickClick: 0.35,
            snareTone: 205, snareNoiseFreq: 1800, snareDecay: 0.19, snareGate: 0.35,
            hatTone: 8400, hatDecayC: 0.042, hatDecayO: 0.22,
            clapFreq: 1250, cowbellDrive: 0.2
        },
        retro_80s: {
            label: '🏎️ 80s Gated Linn',
            kickStart: 145, kickEnd: 42, kickDecay: 0.20, kickDrive: 0.12, kickClick: 0.45,
            snareTone: 185, snareNoiseFreq: 1450, snareDecay: 0.29, snareGate: 0.65,
            hatTone: 7600, hatDecayC: 0.05, hatDecayO: 0.26,
            clapFreq: 1100, cowbellDrive: 0.1
        },
        phonk_trap: {
            label: '🥋 Phonk / Trap 808',
            kickStart: 135, kickEnd: 30, kickDecay: 0.38, kickDrive: 0.62, kickClick: 0.4,
            snareTone: 230, snareNoiseFreq: 2400, snareDecay: 0.15, snareGate: 0.2,
            hatTone: 9800, hatDecayC: 0.032, hatDecayO: 0.17,
            clapFreq: 1550, cowbellDrive: 0.72
        },
        club_909: {
            label: '🚀 Club 909 Electro',
            kickStart: 175, kickEnd: 38, kickDecay: 0.19, kickDrive: 0.22, kickClick: 0.55,
            snareTone: 215, snareNoiseFreq: 2100, snareDecay: 0.17, snareGate: 0.25,
            hatTone: 9200, hatDecayC: 0.038, hatDecayO: 0.24,
            clapFreq: 1400, cowbellDrive: 0.15
        },
        lofi_warm: {
            label: '🌴 Dusty Lo-Fi / Cinematic',
            kickStart: 115, kickEnd: 36, kickDecay: 0.26, kickDrive: 0.08, kickClick: 0.15,
            snareTone: 165, snareNoiseFreq: 1050, snareDecay: 0.18, snareGate: 0.18,
            hatTone: 5200, hatDecayC: 0.036, hatDecayO: 0.18,
            clapFreq: 880, cowbellDrive: 0.05
        }
    };

    const SYNTH_PATCHES = {
        supersaw: { label: '⚡ SuperSaw Lead', role: 'lead' },
        reese_bass: { label: '🔥 Reese Cyber Bass', role: 'bass' },
        sub_808: { label: '💥 808 Sub Glide', role: 'bass' },
        acid_303: { label: '🎛️ Acid 303 Squelch', role: 'bass' },
        fm_rhodes: { label: '🎹 FM Electric Piano', role: 'keys' },
        warm_pad: { label: '🌌 Cosmic Analog Pad', role: 'pad' },
        pluck_koto: { label: '⚔️ Neon Koto Pluck', role: 'pluck' },
        chiptune_pulse: { label: '👾 8-Bit Arcade Pulse', role: 'lead' }
    };

    class BeatSynthEngine {
        constructor() {
            this._noiseCache = new WeakMap();
            this._irCache = new WeakMap();
            this._driveCurves = new Map();
        }

        getDrumKits() {
            return DRUM_KITS;
        }

        getSynthPatches() {
            return SYNTH_PATCHES;
        }

        getNoiseBuffer(ctx) {
            let buf = this._noiseCache.get(ctx);
            if (buf) return buf;
            const length = Math.floor(ctx.sampleRate * 1.5);
            buf = ctx.createBuffer(2, length, ctx.sampleRate);
            for (let ch = 0; ch < 2; ch++) {
                const data = buf.getChannelData(ch);
                for (let i = 0; i < length; i++) {
                    data[i] = Math.random() * 2 - 1;
                }
            }
            this._noiseCache.set(ctx, buf);
            return buf;
        }

        getReverbImpulse(ctx, seconds = 2.1, decay = 2.6) {
            let buf = this._irCache.get(ctx);
            if (buf) return buf;
            const rate = ctx.sampleRate;
            const len = Math.floor(rate * seconds);
            buf = ctx.createBuffer(2, len, rate);
            for (let ch = 0; ch < 2; ch++) {
                const data = buf.getChannelData(ch);
                let lp = 0;
                for (let i = 0; i < len; i++) {
                    const env = Math.pow(1 - i / len, decay);
                    const white = Math.random() * 2 - 1;
                    // Gentle lowpass damping so reverb sounds warm, never harsh
                    lp = lp * 0.62 + white * 0.38;
                    data[i] = lp * env;
                }
            }
            this._irCache.set(ctx, buf);
            return buf;
        }

        getDriveCurve(amount = 0.4) {
            const key = Math.round(amount * 100);
            if (this._driveCurves.has(key)) return this._driveCurves.get(key);
            const samples = 1024;
            const curve = new Float32Array(samples);
            const k = Math.max(0.5, amount * 35);
            for (let i = 0; i < samples; i++) {
                const x = (i * 2) / samples - 1;
                curve[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
            }
            this._driveCurves.set(key, curve);
            return curve;
        }

        getBitcrushCurve(steps = 5) {
            const key = 'crush_' + steps;
            if (this._driveCurves.has(key)) return this._driveCurves.get(key);
            const n = 512;
            const curve = new Float32Array(n);
            for (let i = 0; i < n; i++) {
                const x = (i * 2) / n - 1;
                curve[i] = Math.round(x * steps) / steps;
            }
            this._driveCurves.set(key, curve);
            return curve;
        }

        /**
         * Build a complete, leak-free Studio Bus & Mastering Graph on any AudioContext or OfflineAudioContext.
         */
        createAudioGraph(ctx, options = {}) {
            const filterCutoff = options.filterCutoff || 3800;
            const filterQ = options.filterQ || 1.2;
            const reverbWet = options.reverbWet !== undefined ? options.reverbWet : 0.24;
            const delayWet = options.delayWet !== undefined ? options.delayWet : 0.14;
            const bpm = options.bpm || 128;
            const masteringProfile = options.masteringProfile || 'radio';

            // Stem Buses
            const drumBus = ctx.createGain();
            const bassBus = ctx.createGain();
            const synthBus = ctx.createGain();
            const fxBus = ctx.createGain();

            // Sidechain ducking nodes (triggered when kick hits)
            const bassDuck = ctx.createGain();
            const synthDuck = ctx.createGain();
            bassBus.connect(bassDuck);
            synthBus.connect(synthDuck);

            // Pre-master mix bus
            const mixBus = ctx.createGain();
            mixBus.gain.value = 0.88;
            drumBus.connect(mixBus);
            bassDuck.connect(mixBus);
            synthDuck.connect(mixBus);
            fxBus.connect(mixBus);

            // Live Resonant Master Lowpass Filter (DJ Filter + Kaoss X + Tape Stop)
            const masterFilter = ctx.createBiquadFilter();
            masterFilter.type = 'lowpass';
            masterFilter.frequency.value = Math.min(18000, Math.max(120, filterCutoff));
            masterFilter.Q.value = filterQ;

            // Optional Bitcrusher parallel path (controlled via crushWet gain, zero leaks!)
            const crushShaper = ctx.createWaveShaper();
            crushShaper.curve = this.getBitcrushCurve(4);
            const crushWet = ctx.createGain();
            crushWet.gain.value = 0.0;
            const dryGain = ctx.createGain();
            dryGain.gain.value = 1.0;

            const postFxBus = ctx.createGain();

            mixBus.connect(masterFilter);
            masterFilter.connect(dryGain);
            dryGain.connect(postFxBus);

            masterFilter.connect(crushShaper);
            crushShaper.connect(crushWet);
            crushWet.connect(postFxBus);

            // Shared Studio Convolution Reverb Send (zero leaks)
            const reverbSend = ctx.createGain();
            reverbSend.gain.value = reverbWet;
            const convolver = ctx.createConvolver();
            convolver.buffer = this.getReverbImpulse(ctx, 2.0, 2.5);
            const reverbHP = ctx.createBiquadFilter();
            reverbHP.type = 'highpass';
            reverbHP.frequency.value = 260;

            // Feed synths, fx, and light drums into reverb
            const drumRevSend = ctx.createGain();
            drumRevSend.gain.value = 0.14;
            drumBus.connect(drumRevSend);
            drumRevSend.connect(reverbSend);
            synthDuck.connect(reverbSend);
            fxBus.connect(reverbSend);
            reverbSend.connect(reverbHP);
            reverbHP.connect(convolver);
            convolver.connect(postFxBus);

            // Shared Tempo-Synced Dub Delay Send (dotted 8th note, zero leaks)
            const delaySend = ctx.createGain();
            delaySend.gain.value = delayWet;
            const delayNode = ctx.createDelay(2.0);
            delayNode.delayTime.value = Math.min(1.5, (60 / bpm) * 0.75);
            const delayFilter = ctx.createBiquadFilter();
            delayFilter.type = 'bandpass';
            delayFilter.frequency.value = 1350;
            delayFilter.Q.value = 0.9;
            const delayFeedback = ctx.createGain();
            delayFeedback.gain.value = 0.42;

            synthDuck.connect(delaySend);
            fxBus.connect(delaySend);
            delaySend.connect(delayNode);
            delayNode.connect(delayFilter);
            delayFilter.connect(delayFeedback);
            delayFeedback.connect(delayNode);
            delayFilter.connect(postFxBus);

            // Studio Auto-Mastering Rack
            const lowShelf = ctx.createBiquadFilter();
            lowShelf.type = 'lowshelf';
            const midPeak = ctx.createBiquadFilter();
            midPeak.type = 'peaking';
            midPeak.frequency.value = 2400;
            midPeak.Q.value = 0.9;
            const highShelf = ctx.createBiquadFilter();
            highShelf.type = 'highshelf';

            const tapeWarmth = ctx.createWaveShaper();
            tapeWarmth.curve = this.getDriveCurve(0.08);
            tapeWarmth.oversample = '2x';

            const compressor = ctx.createDynamicsCompressor();
            compressor.knee.value = 10;

            const masterGain = ctx.createGain();
            masterGain.gain.value = 1.0;

            postFxBus.connect(lowShelf);
            lowShelf.connect(midPeak);
            midPeak.connect(highShelf);
            highShelf.connect(tapeWarmth);
            tapeWarmth.connect(compressor);
            compressor.connect(masterGain);

            let panner8D = null;
            if (typeof ctx.createStereoPanner === 'function') {
                panner8D = ctx.createStereoPanner();
                masterGain.connect(panner8D);
            }

            const graph = {
                ctx,
                drumBus,
                bassBus,
                synthBus,
                fxBus,
                bassDuck,
                synthDuck,
                mixBus,
                masterFilter,
                crushWet,
                dryGain,
                postFxBus,
                reverbSend,
                delaySend,
                delayNode,
                delayFeedback,
                lowShelf,
                midPeak,
                highShelf,
                tapeWarmth,
                compressor,
                masterGain,
                panner8D,
                output: panner8D || masterGain
            };

            this.applyMasteringProfile(graph, masteringProfile);
            return graph;
        }

        applyMasteringProfile(graph, profile = 'radio') {
            if (!graph) return;
            const { lowShelf, midPeak, highShelf, compressor, masterGain } = graph;
            const p = (profile === 'scifi') ? 'imax' : profile;

            if (p === 'radio') {
                lowShelf.frequency.value = 95; lowShelf.gain.value = 2.0;
                midPeak.gain.value = 1.2;
                highShelf.frequency.value = 8500; highShelf.gain.value = 3.0;
                compressor.threshold.value = -18; compressor.ratio.value = 6;
                compressor.attack.value = 0.004; compressor.release.value = 0.18;
                masterGain.gain.value = 1.12;
            } else if (p === 'club') {
                lowShelf.frequency.value = 72; lowShelf.gain.value = 5.2;
                midPeak.gain.value = -0.5;
                highShelf.frequency.value = 9000; highShelf.gain.value = 2.2;
                compressor.threshold.value = -16; compressor.ratio.value = 5.5;
                compressor.attack.value = 0.006; compressor.release.value = 0.22;
                masterGain.gain.value = 1.15;
            } else if (p === 'imax') {
                lowShelf.frequency.value = 85; lowShelf.gain.value = 2.6;
                midPeak.gain.value = 0.6;
                highShelf.frequency.value = 10000; highShelf.gain.value = 4.2;
                compressor.threshold.value = -16; compressor.ratio.value = 4;
                compressor.attack.value = 0.01; compressor.release.value = 0.28;
                masterGain.gain.value = 1.08;
            } else if (p === 'tape') {
                lowShelf.frequency.value = 125; lowShelf.gain.value = 3.4;
                midPeak.gain.value = 0.8;
                highShelf.frequency.value = 5800; highShelf.gain.value = -3.6;
                compressor.threshold.value = -15; compressor.ratio.value = 3.5;
                compressor.attack.value = 0.012; compressor.release.value = 0.22;
                masterGain.gain.value = 1.05;
            } else {
                // Bypass / Clean
                lowShelf.gain.value = 0;
                midPeak.gain.value = 0;
                highShelf.gain.value = 0;
                compressor.threshold.value = -3; compressor.ratio.value = 1.5;
                compressor.attack.value = 0.01; compressor.release.value = 0.2;
                masterGain.gain.value = 0.95;
            }
        }

        triggerSidechain(graph, time, amount = 0.55, bpm = 128) {
            if (!graph || amount <= 0.02) return;
            const duckDepth = Math.max(0.18, 1 - amount * 0.78);
            const releaseDur = Math.min(0.32, (60 / bpm) * 0.62);
            [graph.bassDuck, graph.synthDuck].forEach((node, idx) => {
                if (!node) return;
                const d = idx === 0 ? duckDepth : Math.min(0.92, duckDepth + 0.14);
                try {
                    node.gain.cancelScheduledValues(time);
                    node.gain.setValueAtTime(1.0, time);
                    node.gain.linearRampToValueAtTime(d, time + 0.008);
                    node.gain.exponentialRampToValueAtTime(1.0, time + releaseDur);
                } catch (e) {}
            });
        }

        /**
         * Trigger any track instrument cleanly on live or offline graph.
         */
        playTrackStep(graph, track, time, stepIndex, opts = {}) {
            if (!graph || !graph.ctx || !track) return;
            const vol = (track.volume !== undefined ? track.volume : 1.0) * (opts.velocity || 1.0);
            if (vol <= 0.005) return;

            const kit = DRUM_KITS[opts.drumKit || 'cyber_808'] || DRUM_KITS.cyber_808;
            const id = track.id;

            if (id === 'kick') {
                this.playKick(graph.ctx, graph.drumBus, time, vol, kit);
                if (opts.sidechain > 0) {
                    this.triggerSidechain(graph, time, opts.sidechain, opts.bpm || 128);
                }
            } else if (id === 'snare') {
                this.playSnare(graph.ctx, graph.drumBus, time, vol, kit);
            } else if (id === 'hihat_c') {
                this.playHiHat(graph.ctx, graph.drumBus, time, vol, false, kit);
            } else if (id === 'hihat_o') {
                this.playHiHat(graph.ctx, graph.drumBus, time, vol, true, kit);
            } else if (id === 'cowbell') {
                this.playCowbell(graph.ctx, graph.drumBus, time, vol, kit);
            } else if (id === 'clap') {
                this.playClap(graph.ctx, graph.drumBus, time, vol, kit);
            } else if (track.type === 'melody') {
                const freq = opts.freq || (track.stepFreqs && track.stepFreqs[stepIndex]) || track.freq || 220;
                const patch = track.synth || opts.synth || (id === 'bass' ? 'reese_bass' : (id === 'lead_low' ? 'warm_pad' : 'supersaw'));
                const dest = (id === 'bass') ? graph.bassBus : graph.synthBus;
                const stepDur = (60 / (opts.bpm || 128)) / 4;
                const dur = opts.dur || (id === 'lead_low' ? stepDur * 3.6 : (id === 'bass' ? stepDur * 1.9 : stepDur * 1.7));
                this.playSynth(graph.ctx, dest, time, freq, dur, vol, patch, opts);
            } else if (id === 'sfx_laser') {
                this.playLaserSFX(graph.ctx, graph.fxBus, time, vol);
            } else if (id === 'sfx_impact') {
                this.playImpactSFX(graph.ctx, graph.fxBus, time, vol);
            }
        }

        // ══════════════════════════════════════════════════════════════
        // 🥁 REAL PROCEDURAL DRUM SYNTHESIS (NOISE + BODY + SATURATION)
        // ══════════════════════════════════════════════════════════════

        playKick(ctx, dest, t, vol = 1.0, kit = DRUM_KITS.cyber_808) {
            const bodyOsc = ctx.createOscillator();
            const bodyGain = ctx.createGain();
            bodyOsc.type = 'sine';
            bodyOsc.frequency.setValueAtTime(kit.kickStart, t);
            bodyOsc.frequency.exponentialRampToValueAtTime(kit.kickEnd, t + 0.065);
            bodyOsc.frequency.exponentialRampToValueAtTime(Math.max(24, kit.kickEnd * 0.85), t + kit.kickDecay);

            bodyGain.gain.setValueAtTime(0.001, t);
            bodyGain.gain.linearRampToValueAtTime(0.95 * vol, t + 0.004);
            bodyGain.gain.exponentialRampToValueAtTime(0.001, t + kit.kickDecay);

            let out = bodyGain;
            if (kit.kickDrive > 0.05) {
                const shaper = ctx.createWaveShaper();
                shaper.curve = this.getDriveCurve(kit.kickDrive);
                bodyGain.connect(shaper);
                out = shaper;
            }
            bodyOsc.connect(bodyGain);
            out.connect(dest);
            bodyOsc.start(t);
            bodyOsc.stop(t + kit.kickDecay + 0.03);

            // Punchy transient click
            if (kit.kickClick > 0.05) {
                const clickOsc = ctx.createOscillator();
                const clickGain = ctx.createGain();
                clickOsc.type = 'triangle';
                clickOsc.frequency.setValueAtTime(1600, t);
                clickOsc.frequency.exponentialRampToValueAtTime(140, t + 0.018);
                clickGain.gain.setValueAtTime(0.45 * kit.kickClick * vol, t);
                clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.02);
                clickOsc.connect(clickGain);
                clickGain.connect(dest);
                clickOsc.start(t);
                clickOsc.stop(t + 0.025);
            }
        }

        playSnare(ctx, dest, t, vol = 1.0, kit = DRUM_KITS.cyber_808) {
            // 1. Snare shell tonal punch
            const osc = ctx.createOscillator();
            const oscGain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(kit.snareTone, t);
            osc.frequency.exponentialRampToValueAtTime(kit.snareTone * 0.45, t + 0.09);
            oscGain.gain.setValueAtTime(0.58 * vol, t);
            oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
            osc.connect(oscGain);
            oscGain.connect(dest);
            osc.start(t);
            osc.stop(t + 0.13);

            // 2. Real Snare Wires (Filtered White Noise with optional 80s Gated Snap)
            const noise = ctx.createBufferSource();
            noise.buffer = this.getNoiseBuffer(ctx);
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(kit.snareNoiseFreq, t);
            bp.Q.value = 0.7;

            const hp = ctx.createBiquadFilter();
            hp.type = 'highpass';
            hp.frequency.setValueAtTime(650, t);

            const nGain = ctx.createGain();
            const peak = 0.68 * vol;
            nGain.gain.setValueAtTime(peak, t);
            if (kit.snareGate > 0.45) {
                // Iconic 80s gated snare envelope
                nGain.gain.setValueAtTime(peak * 0.75, t + kit.snareDecay * 0.65);
                nGain.gain.exponentialRampToValueAtTime(0.001, t + kit.snareDecay);
            } else {
                nGain.gain.exponentialRampToValueAtTime(0.001, t + kit.snareDecay);
            }

            noise.connect(bp);
            bp.connect(hp);
            hp.connect(nGain);
            nGain.connect(dest);
            noise.start(t);
            noise.stop(t + kit.snareDecay + 0.02);
        }

        playHiHat(ctx, dest, t, vol = 1.0, isOpen = false, kit = DRUM_KITS.cyber_808) {
            const dur = isOpen ? kit.hatDecayO : kit.hatDecayC;

            // 1. Metallic Noise Shimmer
            const noise = ctx.createBufferSource();
            noise.buffer = this.getNoiseBuffer(ctx);
            const hp = ctx.createBiquadFilter();
            hp.type = 'highpass';
            hp.frequency.setValueAtTime(kit.hatTone * 0.75, t);
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(kit.hatTone, t);
            bp.Q.value = 0.9;

            const nGain = ctx.createGain();
            nGain.gain.setValueAtTime((isOpen ? 0.34 : 0.24) * vol, t);
            nGain.gain.exponentialRampToValueAtTime(0.001, t + dur);

            noise.connect(hp);
            hp.connect(bp);
            bp.connect(nGain);
            nGain.connect(dest);
            noise.start(t);
            noise.stop(t + dur + 0.02);

            // 2. Subtle TR-808 Inharmonic Metal Overtones (3 ratios)
            const ratios = [2.0, 3.16, 4.16];
            const metalGain = ctx.createGain();
            metalGain.gain.setValueAtTime((isOpen ? 0.08 : 0.05) * vol, t);
            metalGain.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.85);
            const metalHP = ctx.createBiquadFilter();
            metalHP.type = 'highpass';
            metalHP.frequency.setValueAtTime(6000, t);
            metalGain.connect(metalHP);
            metalHP.connect(dest);

            ratios.forEach(r => {
                const o = ctx.createOscillator();
                o.type = 'square';
                o.frequency.setValueAtTime(320 * r * 3.2, t);
                o.connect(metalGain);
                o.start(t);
                o.stop(t + dur + 0.01);
            });
        }

        playClap(ctx, dest, t, vol = 1.0, kit = DRUM_KITS.cyber_808) {
            // Real TR-808/909 Clap: 3 staggered micro-bursts of bandpass noise + tail
            const offsets = [0, 0.011, 0.022, 0.032];
            offsets.forEach((off, idx) => {
                const noise = ctx.createBufferSource();
                noise.buffer = this.getNoiseBuffer(ctx);
                const bp = ctx.createBiquadFilter();
                bp.type = 'bandpass';
                bp.frequency.setValueAtTime(kit.clapFreq + idx * 90, t + off);
                bp.Q.value = 1.6;

                const g = ctx.createGain();
                const isTail = idx === offsets.length - 1;
                const d = isTail ? 0.14 : 0.024;
                g.gain.setValueAtTime((isTail ? 0.48 : 0.36) * vol, t + off);
                g.gain.exponentialRampToValueAtTime(0.001, t + off + d);

                noise.connect(bp);
                bp.connect(g);
                g.connect(dest);
                noise.start(t + off);
                noise.stop(t + off + d + 0.02);
            });
        }

        playCowbell(ctx, dest, t, vol = 1.0, kit = DRUM_KITS.cyber_808) {
            // Iconic TR-808 / Phonk Cowbell: dual square oscillators (540Hz + 800Hz) + bandpass + overdrive
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            osc1.type = 'square';
            osc2.type = 'square';
            osc1.frequency.setValueAtTime(540, t);
            osc2.frequency.setValueAtTime(800, t);

            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(740, t);
            bp.Q.value = 2.6;

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.46 * vol, t + 0.003);
            env.gain.exponentialRampToValueAtTime(0.09 * vol, t + 0.055);
            env.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

            osc1.connect(bp);
            osc2.connect(bp);
            bp.connect(env);

            if (kit.cowbellDrive > 0.2) {
                const drive = ctx.createWaveShaper();
                drive.curve = this.getDriveCurve(kit.cowbellDrive);
                env.connect(drive);
                drive.connect(dest);
            } else {
                env.connect(dest);
            }

            osc1.start(t); osc2.start(t);
            osc1.stop(t + 0.24); osc2.stop(t + 0.24);
        }

        // ══════════════════════════════════════════════════════════════
        // 🎹 8 DISTINCT PRO SYNTHESIZER ENGINES
        // ══════════════════════════════════════════════════════════════

        playSynth(ctx, dest, t, freq, dur = 0.28, vol = 0.8, patch = 'supersaw', opts = {}) {
            if (!freq || freq < 18) return;
            const brightness = opts.brightness !== undefined ? opts.brightness : 1.0;

            switch (patch) {
                case 'reese_bass':
                    this._synthReeseBass(ctx, dest, t, freq, dur, vol, brightness);
                    break;
                case 'sub_808':
                    this._synthSub808(ctx, dest, t, freq, dur, vol, brightness);
                    break;
                case 'acid_303':
                    this._synthAcid303(ctx, dest, t, freq, dur, vol, brightness);
                    break;
                case 'fm_rhodes':
                    this._synthFMRhodes(ctx, dest, t, freq, dur, vol, brightness);
                    break;
                case 'warm_pad':
                    this._synthWarmPad(ctx, dest, t, freq, dur, vol, brightness);
                    break;
                case 'pluck_koto':
                    this._synthPluckKoto(ctx, dest, t, freq, dur, vol, brightness);
                    break;
                case 'chiptune_pulse':
                    this._synthChiptune(ctx, dest, t, freq, dur, vol);
                    break;
                case 'supersaw':
                default:
                    this._synthSuperSaw(ctx, dest, t, freq, dur, vol, brightness);
                    break;
            }
        }

        _synthSuperSaw(ctx, dest, t, freq, dur, vol, brightness) {
            const detunes = [-12, 0, 12];
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            const peakCut = Math.min(12000, Math.max(900, freq * 8.5 * brightness));
            filter.frequency.setValueAtTime(peakCut, t);
            filter.frequency.exponentialRampToValueAtTime(Math.max(420, peakCut * 0.3), t + dur);
            filter.Q.value = 1.8;

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.24 * vol, t + 0.012);
            env.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.06);

            detunes.forEach((d, idx) => {
                const osc = ctx.createOscillator();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, t);
                osc.detune.setValueAtTime(d, t);
                if (typeof ctx.createStereoPanner === 'function' && idx !== 1) {
                    const pan = ctx.createStereoPanner();
                    pan.pan.value = idx === 0 ? -0.45 : 0.45;
                    osc.connect(pan);
                    pan.connect(filter);
                } else {
                    osc.connect(filter);
                }
                osc.start(t);
                osc.stop(t + dur + 0.08);
            });

            filter.connect(env);
            env.connect(dest);
        }

        _synthReeseBass(ctx, dest, t, freq, dur, vol, brightness) {
            const f = freq > 160 ? freq / 2 : freq;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(Math.min(2800, 680 * brightness + 220), t);
            filter.frequency.exponentialRampToValueAtTime(220, t + dur);
            filter.Q.value = 2.6;

            const drive = ctx.createWaveShaper();
            drive.curve = this.getDriveCurve(0.32);

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.42 * vol, t + 0.012);
            env.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.05);

            [-16, 16].forEach(det => {
                const osc = ctx.createOscillator();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(f, t);
                osc.detune.setValueAtTime(det, t);
                osc.connect(filter);
                osc.start(t);
                osc.stop(t + dur + 0.07);
            });

            // Clean sub foundation
            const sub = ctx.createOscillator();
            const subG = ctx.createGain();
            sub.type = 'sine';
            sub.frequency.setValueAtTime(f, t);
            subG.gain.setValueAtTime(0.38 * vol, t);
            subG.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.04);
            sub.connect(subG);
            subG.connect(dest);
            sub.start(t);
            sub.stop(t + dur + 0.06);

            filter.connect(drive);
            drive.connect(env);
            env.connect(dest);
        }

        _synthSub808(ctx, dest, t, freq, dur, vol, brightness) {
            const f = freq > 150 ? freq / 2 : freq;
            const d = Math.max(dur, 0.34);
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            // Punchy 808 pitch glide attack
            osc.frequency.setValueAtTime(f * 1.9, t);
            osc.frequency.exponentialRampToValueAtTime(f, t + 0.032);

            const tri = ctx.createOscillator();
            tri.type = 'triangle';
            tri.frequency.setValueAtTime(f, t);
            const triG = ctx.createGain();
            triG.gain.value = 0.28 * brightness;

            const drive = ctx.createWaveShaper();
            drive.curve = this.getDriveCurve(0.45);

            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(340 + 300 * brightness, t);

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.68 * vol, t + 0.008);
            env.gain.exponentialRampToValueAtTime(0.001, t + d);

            osc.connect(drive);
            tri.connect(triG);
            triG.connect(drive);
            drive.connect(lp);
            lp.connect(env);
            env.connect(dest);

            osc.start(t); tri.start(t);
            osc.stop(t + d + 0.03); tri.stop(t + d + 0.03);
        }

        _synthAcid303(ctx, dest, t, freq, dur, vol, brightness) {
            const osc = ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, t);

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            const top = Math.min(6200, Math.max(1200, freq * 14 * brightness));
            filter.frequency.setValueAtTime(top, t);
            filter.frequency.exponentialRampToValueAtTime(Math.max(180, freq * 1.8), t + dur * 0.72);
            filter.Q.value = 9.5;

            const drive = ctx.createWaveShaper();
            drive.curve = this.getDriveCurve(0.35);

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.34 * vol, t + 0.006);
            env.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.04);

            osc.connect(filter);
            filter.connect(drive);
            drive.connect(env);
            env.connect(dest);

            osc.start(t);
            osc.stop(t + dur + 0.06);
        }

        _synthFMRhodes(ctx, dest, t, freq, dur, vol, brightness) {
            const d = Math.max(dur * 1.45, 0.45);
            // Carrier
            const carrier = ctx.createOscillator();
            carrier.type = 'sine';
            carrier.frequency.setValueAtTime(freq, t);

            // Modulator 1: Warm electric tine (2x harmonic)
            const mod = ctx.createOscillator();
            mod.type = 'sine';
            mod.frequency.setValueAtTime(freq * 2.0, t);
            const modGain = ctx.createGain();
            modGain.gain.setValueAtTime(freq * 1.35 * brightness, t);
            modGain.gain.exponentialRampToValueAtTime(0.01, t + 0.14);

            // Modulator 2: Bell attack sparkle (7x)
            const bell = ctx.createOscillator();
            bell.type = 'sine';
            bell.frequency.setValueAtTime(freq * 7.0, t);
            const bellGain = ctx.createGain();
            bellGain.gain.setValueAtTime(freq * 0.35 * brightness, t);
            bellGain.gain.exponentialRampToValueAtTime(0.01, t + 0.045);

            mod.connect(modGain);
            modGain.connect(carrier.frequency);
            bell.connect(bellGain);
            bellGain.connect(carrier.frequency);

            const warmLP = ctx.createBiquadFilter();
            warmLP.type = 'lowpass';
            warmLP.frequency.setValueAtTime(2800 * brightness + 600, t);

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.36 * vol, t + 0.008);
            env.gain.exponentialRampToValueAtTime(0.11 * vol, t + d * 0.45);
            env.gain.exponentialRampToValueAtTime(0.001, t + d);

            carrier.connect(warmLP);
            warmLP.connect(env);
            env.connect(dest);

            carrier.start(t); mod.start(t); bell.start(t);
            carrier.stop(t + d + 0.04); mod.stop(t + 0.18); bell.stop(t + 0.07);
        }

        _synthWarmPad(ctx, dest, t, freq, dur, vol, brightness) {
            const d = Math.max(dur * 1.5, 0.72);
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(Math.max(450, 900 * brightness), t);
            filter.frequency.linearRampToValueAtTime(Math.min(4800, 2100 * brightness), t + d * 0.4);
            filter.frequency.exponentialRampToValueAtTime(520, t + d);
            filter.Q.value = 1.0;

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.22 * vol, t + Math.min(0.14, d * 0.25));
            env.gain.exponentialRampToValueAtTime(0.001, t + d);

            const voices = [
                { type: 'triangle', detune: -9, pan: -0.55, ratio: 1 },
                { type: 'sawtooth', detune: 9, pan: 0.55, ratio: 1 },
                { type: 'sine', detune: 0, pan: 0, ratio: 0.5 }
            ];

            voices.forEach(v => {
                const o = ctx.createOscillator();
                o.type = v.type;
                o.frequency.setValueAtTime(freq * v.ratio, t);
                o.detune.setValueAtTime(v.detune, t);
                if (typeof ctx.createStereoPanner === 'function' && v.pan !== 0) {
                    const p = ctx.createStereoPanner();
                    p.pan.value = v.pan;
                    o.connect(p);
                    p.connect(filter);
                } else {
                    o.connect(filter);
                }
                o.start(t);
                o.stop(t + d + 0.05);
            });

            filter.connect(env);
            env.connect(dest);
        }

        _synthPluckKoto(ctx, dest, t, freq, dur, vol, brightness) {
            const d = Math.min(0.45, Math.max(dur, 0.22));
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            osc1.type = 'sawtooth';
            osc2.type = 'triangle';
            osc1.frequency.setValueAtTime(freq, t);
            osc2.frequency.setValueAtTime(freq * 2.0, t);

            // Sharp string pluck pitch bend settle
            osc1.frequency.setValueAtTime(freq * 1.018, t);
            osc1.frequency.exponentialRampToValueAtTime(freq, t + 0.025);

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(Math.min(9500, freq * 12 * brightness), t);
            filter.frequency.exponentialRampToValueAtTime(Math.max(380, freq * 1.6), t + d * 0.65);
            filter.Q.value = 3.2;

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.001, t);
            env.gain.linearRampToValueAtTime(0.36 * vol, t + 0.003);
            env.gain.exponentialRampToValueAtTime(0.001, t + d);

            osc1.connect(filter);
            osc2.connect(filter);
            filter.connect(env);
            env.connect(dest);

            osc1.start(t); osc2.start(t);
            osc1.stop(t + d + 0.03); osc2.stop(t + d + 0.03);
        }

        _synthChiptune(ctx, dest, t, freq, dur, vol) {
            const d = Math.min(0.28, dur);
            const osc = ctx.createOscillator();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, t);
            // Tiny 8-bit octave sparkle blip at attack
            osc.frequency.setValueAtTime(freq * 2, t);
            osc.frequency.setValueAtTime(freq, t + 0.018);

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.22 * vol, t);
            env.gain.setValueAtTime(0.18 * vol, t + d * 0.7);
            env.gain.exponentialRampToValueAtTime(0.001, t + d);

            osc.connect(env);
            env.connect(dest);
            osc.start(t);
            osc.stop(t + d + 0.02);
        }

        // ══════════════════════════════════════════════════════════════
        // 🚀 MUSICAL SFX VOICES
        // ══════════════════════════════════════════════════════════════

        playLaserSFX(ctx, dest, t, vol = 0.8) {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(1180, t);
            osc.frequency.exponentialRampToValueAtTime(110, t + 0.22);

            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1800, t);
            filter.frequency.exponentialRampToValueAtTime(320, t + 0.22);
            filter.Q.value = 3.0;

            gain.gain.setValueAtTime(0.26 * vol, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(dest);
            osc.start(t);
            osc.stop(t + 0.24);
        }

        playImpactSFX(ctx, dest, t, vol = 0.9) {
            // Sub boom
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(125, t);
            osc.frequency.exponentialRampToValueAtTime(26, t + 0.75);
            gain.gain.setValueAtTime(0.72 * vol, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.78);
            osc.connect(gain);
            gain.connect(dest);
            osc.start(t);
            osc.stop(t + 0.8);

            // Airy noise sweep tail
            const noise = ctx.createBufferSource();
            noise.buffer = this.getNoiseBuffer(ctx);
            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(4200, t);
            lp.frequency.exponentialRampToValueAtTime(240, t + 0.65);
            const nGain = ctx.createGain();
            nGain.gain.setValueAtTime(0.28 * vol, t);
            nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.68);
            noise.connect(lp);
            lp.connect(nGain);
            nGain.connect(dest);
            noise.start(t);
            noise.stop(t + 0.72);
        }
    }

    global.BeatSynthEngine = BeatSynthEngine;
})(window);
