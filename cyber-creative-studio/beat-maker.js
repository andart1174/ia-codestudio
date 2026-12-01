/**
 * 🎹 CYBER BEAT MAKER & FULL SYNTH STUDIO ENGINE (v4.0 — Pure Music Workstation)
 * - Precision Web Audio Lookahead Scheduler with Swing & Velocity Accents
 * - 5 Procedural Drum Kits + 8 Distinct Synth Engines (via BeatSynthEngine)
 * - Interactive Scale-Lock Piano Roll + 8 Smart Diatonic Chord Pads + Live Record
 * - Flexible Song Arrangement Timeline + Multilingual AI Co-Producer (EN/FR/RO)
 * - Live 2D Mood Morph Pad + Zero-Leak DJ Performance Console & Repaired Audio Lab
 * - 1:1 Studio HD WAV, Individual Stems WAV, Standard MIDI (.mid) & 9:16 Music Video Reel Exporters
 * - 100% Pure Instrumental Music — Zero robotic speech / TTS / microphone overhead.
 */
class BeatMakerEngine {
    constructor() {
        this.synthEngine = new window.BeatSynthEngine();
        this.GENRES = window.BeatPresets.GENRES;
        this.SCALES = window.BeatPresets.SCALES;
        this.NOTE_NAMES = window.BeatPresets.NOTE_NAMES;

        // Core Audio Graph State
        this.audioCtx = null;
        this.masterGraph = null;
        this.analyser = null;
        this.visualizerCanvas = null;
        this.visualizerCtx = null;
        this.isVisualizing = false;
        this.is3DViz = false;

        // Transport & Lookahead Scheduler State
        this.isPlaying = false;
        this.bpm = 134;
        this.swing = 0; // 0 to 60%
        this.currentStep = 0;
        this.currentPatternIndex = 0;
        this.currentArrangeIndex = 0;
        this.arrangement = [0, 1, 2, 3]; // Flexible section sequence: Intro -> Verse -> Drop -> Outro
        this.playMode = 'song'; // 'song' or 'pattern'
        this.patternLoopCount = 0;
        this.loopsPerSection = 2;
        this.nextNoteTime = 0;
        this.schedulerTimer = null;
        this._visualTimers = [];

        // Sound & Mix Parameters
        this.currentGenre = 'darksynth';
        this.drumKit = 'cyber_808';
        this.rootKey = 'C';
        this.scaleType = 'phrygian';
        this.filterCutoff = 3600;
        this.filterQ = 1.8;
        this.reverbWet = 0.28;
        this.delayWet = 0.16;
        this.sidechainAmount = 0.65;
        this.moodBrightness = 1.0;
        this.masteringProfile = 'radio';
        this.is8DEnabled = false;
        this.spatial8DAngle = 0;

        // Live Stems & DJ FX State (Zero-Leak)
        this.stemMutes = { drums: false, bass: false, melody: false, fx: false };
        this.isReversed = false;
        this.isDubDelayActive = false;
        this.isBitcrushActive = false;
        this.isTapeStopping = false;

        // Piano Roll, Smart Chords & Live Record State
        this.activePianoTrackId = 'lead_high';
        this.pianoScaleLockOnly = true;
        this.pianoMode = 'single'; // 'single', 'chord', 'arp'
        this.isLiveRecording = false;
        this._isPianoPainting = false;
        this._pianoPaintValue = 1;
        this.keyboardNotes = [
            { note: 'C4', midi: 60, key: 'A' },
            { note: 'C#4', midi: 61, key: 'W', black: true },
            { note: 'D4', midi: 62, key: 'S' },
            { note: 'D#4', midi: 63, key: 'E', black: true },
            { note: 'E4', midi: 64, key: 'D' },
            { note: 'F4', midi: 65, key: 'F' },
            { note: 'F#4', midi: 66, key: 'T', black: true },
            { note: 'G4', midi: 67, key: 'G' },
            { note: 'G#4', midi: 68, key: 'Y', black: true },
            { note: 'A4', midi: 69, key: 'H' },
            { note: 'A#4', midi: 70, key: 'U', black: true },
            { note: 'B4', midi: 71, key: 'J' },
            { note: 'C5', midi: 72, key: 'K' }
        ];

        // Interactive Canvases State
        this.vinylAngle = 0;
        this.isScratching = false;
        this.scratchCanvas = null;
        this.scratchCtx = null;
        this.kaossCanvas = null;
        this.kaossCtx = null;
        this.kaossTouch = { active: false, x: 0.65, y: 0.72 };
        this.morphCanvas = null;
        this.morphCtx = null;
        this.morphPos = { x: 0.72, y: 0.35, active: false };

        // Tap Tempo
        this.tapHistory = [];

        // Audio Lab State (Repaired)
        this.uploadedAudioBuffer = null;
        this.uploadedAudioStats = null;
        this.sampleSlices = [];
        this.dnaMorphValue = 50;
        this.originalAudioSource = null;
        this.originalAudioGain = null;
        this.isPlayingOriginalAudio = false;
        this.originalAudioStartTime = 0;
        this.originalAudioPauseOffset = 0;

        // Reel Exporter Flag
        this._isRecordingReel = false;

        // Music Vault State
        this.vaultPreviewTimers = [];
        this.activePreviewTrackId = null;
        this.vaultPreviewGraph = null;
        this.builtInVault = window.BeatPresets.createBuiltInVault();

        // Initialize Patterns with Rich Default Darksynth Composition
        const initial = window.BeatPresets.composeGenreArrangement('darksynth', { randomize: false });
        this.patterns = initial.patterns;

        this.init();
    }

    get activeTracks() {
        return this.patterns[this.currentPatternIndex] || this.patterns[0];
    }

    init() {
        this.renderArrangementTimeline();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderSmartChordPads();
        this.renderPianoKeys();
        this.setupDOMBindings();
        this.syncControlsToState();
        this.initMusicVault();
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🔊 AUDIO CONTEXT & LEAK-FREE MASTER STUDIO GRAPH
    // ══════════════════════════════════════════════════════════════════════

    initAudioContext() {
        if (!this.audioCtx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            this.audioCtx = new AudioCtx();
            this.masterGraph = this.synthEngine.createAudioGraph(this.audioCtx, {
                filterCutoff: this.filterCutoff,
                filterQ: this.filterQ,
                reverbWet: this.reverbWet,
                delayWet: this.delayWet,
                bpm: this.bpm,
                masteringProfile: this.masteringProfile
            });
            this.analyser = this.audioCtx.createAnalyser();
            this.analyser.fftSize = 128;
            this.analyser.smoothingTimeConstant = 0.78;
            this.masterGraph.output.connect(this.analyser);
            this.analyser.connect(this.audioCtx.destination);
            this.initVisualizer();
        }
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }
    }

    updateAudioGraphParams() {
        if (!this.masterGraph || !this.audioCtx) return;
        const now = this.audioCtx.currentTime;
        const g = this.masterGraph;
        try {
            g.masterFilter.frequency.setTargetAtTime(Math.min(18000, Math.max(120, this.filterCutoff)), now, 0.025);
            g.masterFilter.Q.setTargetAtTime(Math.min(14, Math.max(0.5, this.filterQ)), now, 0.03);
            g.reverbSend.gain.setTargetAtTime(Math.min(1.0, Math.max(0, this.reverbWet)), now, 0.04);
            const effectiveDelayWet = this.isDubDelayActive ? Math.max(0.52, this.delayWet) : this.delayWet;
            g.delaySend.gain.setTargetAtTime(Math.min(0.95, Math.max(0, effectiveDelayWet)), now, 0.04);
            g.delayNode.delayTime.setTargetAtTime(Math.min(1.5, (60 / this.bpm) * 0.75), now, 0.06);
            g.delayFeedback.gain.setTargetAtTime(this.isDubDelayActive ? 0.66 : 0.38, now, 0.04);
            g.crushWet.gain.setTargetAtTime(this.isBitcrushActive ? 0.65 : 0.0, now, 0.02);
            g.dryGain.gain.setTargetAtTime(this.isBitcrushActive ? 0.45 : 1.0, now, 0.02);
        } catch (e) {}
    }

    // ══════════════════════════════════════════════════════════════════════
    // ⏱️ PRECISION WEB AUDIO LOOKAHEAD SCHEDULER (ROCK-SOLID TIMING + SWING)
    // ══════════════════════════════════════════════════════════════════════

    togglePlay() {
        if (this.isPlaying) this.pause();
        else this.play();
    }

    play(restart = false) {
        this.initAudioContext();
        if (!this.audioCtx) return;
        if (this.isPlaying && !restart) return;

        if (restart) {
            this.currentArrangeIndex = 0;
            this.currentPatternIndex = this.playMode === 'song' ? (this.arrangement[0] || 0) : this.currentPatternIndex;
            this.currentStep = 0;
            this.patternLoopCount = 0;
        }

        this.isPlaying = true;
        this.nextNoteTime = this.audioCtx.currentTime + 0.04;
        this._updatePlayButtonUI();

        if (this.schedulerTimer) clearInterval(this.schedulerTimer);
        this.schedulerTimer = setInterval(() => this._schedulerTick(), 25);
    }

    pause() {
        this.isPlaying = false;
        if (this.schedulerTimer) {
            clearInterval(this.schedulerTimer);
            this.schedulerTimer = null;
        }
        this._visualTimers.forEach(id => clearTimeout(id));
        this._visualTimers = [];
        this.clearPlayheadCursors();
        this._updatePlayButtonUI();
    }

    stop() {
        this.pause();
        this.currentStep = 0;
        this.patternLoopCount = 0;
        this.currentArrangeIndex = 0;
    }

    // Compatibility aliases for app.js (1-Click Trailer) & intro-creator.js (Sync)
    playSong() { this.play(); }
    pauseSong() { this.pause(); }
    changeGenre(genreKey) { this.applyGenreModel(genreKey, true); }
    applyGenrePreset(genreKey) { this.applyGenreModel(genreKey, true); }

    _updatePlayButtonUI() {
        const btn = document.getElementById('btn-beat-play');
        if (!btn) return;
        btn.classList.toggle('is-playing', this.isPlaying);
        btn.innerHTML = this.isPlaying
            ? '<i class="fa-solid fa-pause"></i> ' + (window.I18N ? window.I18N.t('btn_pause_beat') : 'PAUSE')
            : '<i class="fa-solid fa-play"></i> ' + (window.I18N ? window.I18N.t('btn_play_beat') : 'PLAY SONG');
    }

    _schedulerTick() {
        if (!this.isPlaying || !this.audioCtx) return;
        const lookahead = 0.11; // Schedule 110ms ahead for jitter-free precision

        while (this.nextNoteTime < this.audioCtx.currentTime + lookahead) {
            const stepDur = (60 / this.bpm) / 4;
            const swingSec = (this.swing / 100) * (stepDur * 0.48);
            const stepNum = this.currentStep;
            const effectiveStep = this.isReversed ? (15 - stepNum) : stepNum;
            const scheduleTime = this.nextNoteTime + (stepNum % 2 === 1 ? swingSec : 0);
            const patIdx = this.currentPatternIndex;
            const arrIdx = this.currentArrangeIndex;

            this._scheduleAudioStep(patIdx, effectiveStep, scheduleTime);

            // Schedule lightweight visual playhead sync (no DOM rebuilds!)
            const delayMs = Math.max(0, (scheduleTime - this.audioCtx.currentTime) * 1000);
            const tid = setTimeout(() => {
                if (!this.isPlaying) return;
                this.updatePlayheadCursor(effectiveStep);
                this._highlightActiveArrangementBlock(arrIdx, patIdx);
            }, delayMs);
            this._visualTimers.push(tid);
            if (this._visualTimers.length > 48) this._visualTimers.shift();

            // Advance step counter
            this.nextNoteTime += stepDur;
            if (this.currentStep === 15) {
                this.currentStep = 0;
                if (this.playMode === 'song' && this.arrangement.length > 0) {
                    this.patternLoopCount++;
                    if (this.patternLoopCount >= this.loopsPerSection) {
                        this.patternLoopCount = 0;
                        this.currentArrangeIndex = (this.currentArrangeIndex + 1) % this.arrangement.length;
                        const nextPat = this.arrangement[this.currentArrangeIndex];
                        if (nextPat !== this.currentPatternIndex) {
                            this.currentPatternIndex = nextPat;
                            const uiDelay = Math.max(0, (this.nextNoteTime - this.audioCtx.currentTime) * 1000);
                            const swTid = setTimeout(() => {
                                if (!this.isPlaying) return;
                                this._syncPatternTabsUI();
                                this.renderGrid();
                                this.renderPianoRoll();
                            }, uiDelay);
                            this._visualTimers.push(swTid);
                        }
                    }
                }
            } else {
                this.currentStep++;
            }
        }
    }

    _scheduleAudioStep(patternIndex, effectiveStep, time) {
        const tracks = this.patterns[patternIndex] || this.patterns[0];
        const hasSolo = tracks.some(t => t.isSolo);
        const stepData = { kick: false, snare: false, hihat: false, bass: false, synths: false };

        for (let i = 0; i < tracks.length; i++) {
            const track = tracks[i];
            const val = track.steps[effectiveStep];
            if (!val) continue;
            if (hasSolo && !track.isSolo) continue;
            if (track.isMuted) continue;

            const cat = window.BeatExporters.getStemCategory(track);
            if (this.stemMutes && this.stemMutes[cat]) continue;

            const velocity = val === 2 ? 1.28 : 0.92;
            this.synthEngine.playTrackStep(this.masterGraph, track, time, effectiveStep, {
                drumKit: this.drumKit,
                sidechain: this.sidechainAmount,
                bpm: this.bpm,
                velocity,
                brightness: this.moodBrightness
            });

            if (track.id === 'kick') stepData.kick = true;
            else if (track.id === 'snare' || track.id === 'clap') stepData.snare = true;
            else if (track.id.includes('hihat')) stepData.hihat = true;
            else if (track.id === 'bass') stepData.bass = true;
            else stepData.synths = true;
        }

        // 8D Spatial Binaural Orbit Modulation
        if (this.is8DEnabled && this.masterGraph && this.masterGraph.panner8D) {
            this.spatial8DAngle += 0.32;
            this.masterGraph.panner8D.pan.setValueAtTime(Math.sin(this.spatial8DAngle), time);
        }

        // 3D Arena Audio-Reactive Reactor Bridge (Tab 1)
        if (window.introEngine && typeof window.introEngine.reactToAudioStep === 'function') {
            window.introEngine.reactToAudioStep(stepData);
        }
    }

    updatePlayheadCursor(stepIdx) {
        document.querySelectorAll('#sequencer-grid .step-pad').forEach(pad => {
            pad.classList.toggle('playing-cursor', parseInt(pad.dataset.step, 10) === stepIdx);
        });
        document.querySelectorAll('#piano-roll-grid .pr-cell').forEach(cell => {
            cell.classList.toggle('playing-cursor', parseInt(cell.dataset.step, 10) === stepIdx);
        });
    }

    clearPlayheadCursors() {
        document.querySelectorAll('.playing-cursor').forEach(el => el.classList.remove('playing-cursor'));
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🎼 FLEXIBLE SONG ARRANGEMENT TIMELINE
    // ══════════════════════════════════════════════════════════════════════

    getExportSequence() {
        if (this.playMode === 'song' && this.arrangement.length > 0) {
            const seq = [];
            this.arrangement.forEach(patIdx => {
                for (let l = 0; l < this.loopsPerSection; l++) seq.push(patIdx);
            });
            return seq;
        }
        return [this.currentPatternIndex, this.currentPatternIndex, this.currentPatternIndex, this.currentPatternIndex];
    }

    renderArrangementTimeline() {
        const container = document.getElementById('arrangement-blocks-track');
        if (!container) return;
        const labels = ['Intro', 'Verse', 'Drop', 'Outro'];
        const colors = ['#00f2fe', '#a855f7', '#ff007f', '#ffb703'];

        container.innerHTML = '';
        this.arrangement.forEach((patIdx, idx) => {
            const block = document.createElement('div');
            block.className = 'arrange-block' + (idx === this.currentArrangeIndex && this.isPlaying ? ' playing' : '') + (patIdx === this.currentPatternIndex ? ' selected' : '');
            block.style.setProperty('--block-color', colors[patIdx] || '#00f2fe');
            block.dataset.arrIdx = idx;

            const title = document.createElement('span');
            title.className = 'arrange-block-title';
            title.textContent = `${idx + 1}. ${labels[patIdx] || 'Part'}`;
            title.addEventListener('click', () => {
                this.currentArrangeIndex = idx;
                this.selectPattern(patIdx);
            });
            block.appendChild(title);

            if (this.arrangement.length > 1) {
                const del = document.createElement('button');
                del.type = 'button';
                del.className = 'arrange-block-remove';
                del.innerHTML = '&times;';
                del.title = 'Remove section';
                del.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.arrangement.splice(idx, 1);
                    if (this.currentArrangeIndex >= this.arrangement.length) this.currentArrangeIndex = 0;
                    this.renderArrangementTimeline();
                });
                block.appendChild(del);
            }

            container.appendChild(block);
        });
    }

    addArrangementBlock(patIdx) {
        if (this.arrangement.length >= 12) {
            this.showToast('Max 12 sections in Song Timeline.');
            return;
        }
        this.arrangement.push(patIdx);
        this.renderArrangementTimeline();
    }

    _highlightActiveArrangementBlock(arrIdx, patIdx) {
        document.querySelectorAll('.arrange-block').forEach((el, i) => {
            el.classList.toggle('playing', i === arrIdx);
        });
    }

    selectPattern(idx) {
        this.currentPatternIndex = Math.max(0, Math.min(3, idx));
        this._syncPatternTabsUI();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderArrangementTimeline();
    }

    _syncPatternTabsUI() {
        document.querySelectorAll('.pattern-tab[data-pattern]').forEach(t => {
            t.classList.toggle('active', parseInt(t.dataset.pattern, 10) === this.currentPatternIndex);
        });
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🌐 GENRE ENGINE & TRUE MUSICAL AI CO-PRODUCER (EN / FR / RO)
    // ══════════════════════════════════════════════════════════════════════

    applyGenreModel(genreKey, composeFull = true) {
        this.initAudioContext();
        const key = this.GENRES[genreKey] ? genreKey : 'darksynth';
        this.currentGenre = key;
        const composed = window.BeatPresets.composeGenreArrangement(key, { randomize: false });
        const cfg = composed.config;

        this.bpm = cfg.bpm;
        this.filterCutoff = cfg.filter;
        this.filterQ = cfg.filterQ;
        this.swing = cfg.swing;
        this.sidechainAmount = cfg.sidechain;
        this.reverbWet = cfg.reverbWet;
        this.delayWet = cfg.delayWet;
        this.drumKit = cfg.drumKit;
        this.rootKey = composed.rootKey;
        this.scaleType = composed.scaleType;
        this.masteringProfile = cfg.mastering;

        if (composeFull) {
            this.patterns = composed.patterns;
            this.arrangement = [0, 1, 2, 3];
            this.currentPatternIndex = 1; // Jump directly into Verse/Groove so user hears full vibe immediately
            this.currentArrangeIndex = 1;
        } else {
            // Apply sound & drum pattern only to active pattern
            this.patterns[this.currentPatternIndex] = composed.patterns[2];
        }

        if (this.masterGraph) {
            this.synthEngine.applyMasteringProfile(this.masterGraph, this.masteringProfile);
            this.updateAudioGraphParams();
        }

        this.syncControlsToState();
        this.renderArrangementTimeline();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderSmartChordPads();

        if (this.audioCtx && this.masterGraph) {
            const bassTr = this.activeTracks.find(t => t.id === 'bass');
            if (bassTr) {
                this.synthEngine.playTrackStep(this.masterGraph, bassTr, this.audioCtx.currentTime, 0, {
                    drumKit: this.drumKit, bpm: this.bpm, velocity: 1.0, brightness: this.moodBrightness
                });
            }
        }
        this.showToast(`🎵 ${cfg.name} (${this.bpm} BPM • ${this.rootKey} ${this.scaleType})`);
    }

    generateCompleteHitSong(genreKey = null) {
        this.initAudioContext();
        const selectGenre = document.getElementById('beat-select-genre');
        const gKey = genreKey || (selectGenre ? selectGenre.value : this.currentGenre) || 'darksynth';
        const densitySel = document.getElementById('ai-select-density');
        const density = densitySel ? densitySel.value : 'balanced';

        const roots = ['C', 'D', 'D#', 'E', 'F', 'F#', 'G', 'A', 'A#'];
        const chosenRoot = roots[Math.floor(Math.random() * roots.length)];
        const composed = window.BeatPresets.composeGenreArrangement(gKey, {
            rootKey: chosenRoot,
            density,
            randomize: true
        });
        const cfg = composed.config;

        this.currentGenre = gKey;
        // Slight natural BPM variance (±4 BPM) so each song feels truly original
        this.bpm = Math.max(70, Math.min(180, cfg.bpm + Math.floor(Math.random() * 9) - 4));
        this.filterCutoff = cfg.filter;
        this.filterQ = cfg.filterQ;
        this.swing = cfg.swing;
        this.sidechainAmount = cfg.sidechain;
        this.reverbWet = cfg.reverbWet;
        this.delayWet = cfg.delayWet;
        this.drumKit = cfg.drumKit;
        this.rootKey = composed.rootKey;
        this.scaleType = composed.scaleType;
        this.masteringProfile = cfg.mastering;
        this.patterns = composed.patterns;
        this.arrangement = [0, 1, 2, 3];
        this.currentPatternIndex = 0;
        this.currentArrangeIndex = 0;
        this.patternLoopCount = 0;
        this.playMode = 'song';

        if (this.masterGraph) {
            this.synthEngine.applyMasteringProfile(this.masterGraph, this.masteringProfile);
            this.updateAudioGraphParams();
        }

        this.syncControlsToState();
        this.renderArrangementTimeline();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderSmartChordPads();
        this.showToast(`✨ New ${cfg.name} Song Composed (${this.bpm} BPM • ${this.rootKey} ${this.scaleType.toUpperCase()})!`);
    }

    // Replaces old hardcoded AI Auto-Gen with real unique randomized song composition
    aiAutoGenerateFullSong() {
        this.generateCompleteHitSong();
    }

    generateInfiniteUniqueSong(mood = 'surprise', density = 'balanced') {
        const moodToGenres = {
            cyberpunk: ['darksynth', 'techno', 'metal'],
            synthwave: ['synthwave', 'electro_house'],
            phonk: ['phonk', 'trap'],
            cinema: ['cinematic', 'ambient'],
            club: ['electro_house', 'dnb', 'techno'],
            lofi: ['lofi', 'ambient'],
            surprise: Object.keys(this.GENRES)
        };
        const pool = moodToGenres[mood] || moodToGenres.surprise;
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        const sel = document.getElementById('beat-select-genre');
        if (sel) sel.value = chosen;
        const dSel = document.getElementById('ai-select-density');
        if (dSel) dSel.value = density;
        this.generateCompleteHitSong(chosen);
    }

    /**
     * Multilingual Prompt-to-Music Composer (English, French & Romanian!) — 100% Pure Music, Zero Speech!
     */
    composeFromTextPrompt(promptText) {
        if (!promptText) return;
        this.initAudioContext();
        const p = promptText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

        let genre = 'darksynth';
        let scaleOverride = null;
        let density = 'balanced';
        let synthOverride = null;

        if (/phonk|drift|tokyo|car|masin|voiture|jdm|brazil/.test(p)) {
            genre = 'phonk';
        } else if (/lofi|lo-fi|chill|relax|study|ploaie|rain|pluie|café|cafe|calm|linist|doux/.test(p)) {
            genre = 'lofi';
            density = 'sparse';
        } else if (/ambient|space|cosmic|spatiu|espace|galax|planet|dream|vis|reve|meditat/.test(p)) {
            genre = 'ambient';
            density = 'sparse';
        } else if (/cinema|film|epic|trailer|interstellar|zimmer|orchestr|hero|odysse/.test(p)) {
            genre = 'cinematic';
        } else if (/8-bit|8bit|16-bit|16bit|arcade|pixel|retro game|joc|jeu|nintendo|chiptune/.test(p)) {
            genre = 'chiptune';
            density = 'virtuoso';
        } else if (/dnb|drum.?and.?bass|fast|rapid|viteza|vitesse|hyper|warp|jungle/.test(p)) {
            genre = 'dnb';
            density = 'virtuoso';
        } else if (/house|disco|french|club|dans|dance|party|fete|petrecere|festival|edm/.test(p)) {
            genre = 'electro_house';
        } else if (/techno|rave|berlin|berghain|acid|underground|industrial/.test(p)) {
            genre = 'techno';
        } else if (/trap|808|drill|hip.?hop|rap|urban|street|strada/.test(p)) {
            genre = 'trap';
        } else if (/metal|rock|boss|battle|fight|lupta|guerre|combat|samurai|katana|agres/.test(p)) {
            genre = 'metal';
            if (/samurai|katana|japan|japon/.test(p)) {
                scaleOverride = 'japanese';
                synthOverride = 'pluck_koto';
            }
        } else if (/miami|sunset|1984|80s|synthwave|outrun|neon|noapte|night|nuit|retro/.test(p)) {
            genre = 'synthwave';
        }

        // Mood / emotion modifiers in EN/FR/RO
        if (/trist|sad|melancol|dark|intunecat|sombre|horror/.test(p) && !scaleOverride) {
            scaleOverride = 'harmonic_minor';
        } else if (/fericit|happy|joy|heureux|soleil|sun|summer|vara|ete|bright/.test(p) && !scaleOverride) {
            scaleOverride = 'major';
        }
        if (/pian|piano|rhodes|keys|clavier/.test(p)) synthOverride = 'fm_rhodes';
        if (/rapid|fast|vite|energ|intense|virtuos/.test(p)) density = 'virtuoso';
        if (/lent|slow|minimal|simple|soft|usor/.test(p)) density = 'sparse';

        const roots = ['C', 'D', 'E', 'F', 'G', 'A'];
        const chosenRoot = roots[Math.floor(Math.random() * roots.length)];
        const composed = window.BeatPresets.composeGenreArrangement(genre, {
            rootKey: chosenRoot,
            scaleType: scaleOverride || this.GENRES[genre].scaleType,
            density,
            randomize: true
        });

        this.currentGenre = genre;
        this.bpm = composed.config.bpm;
        this.filterCutoff = composed.config.filter;
        this.filterQ = composed.config.filterQ;
        this.swing = composed.config.swing;
        this.sidechainAmount = composed.config.sidechain;
        this.reverbWet = composed.config.reverbWet;
        this.delayWet = composed.config.delayWet;
        this.drumKit = composed.config.drumKit;
        this.rootKey = composed.rootKey;
        this.scaleType = composed.scaleType;
        this.masteringProfile = composed.config.mastering;
        this.patterns = composed.patterns;

        if (synthOverride) {
            this.patterns.forEach(pat => {
                const lh = pat.find(t => t.id === 'lead_high');
                if (lh) lh.synth = synthOverride;
            });
        }

        this.arrangement = [0, 1, 2, 3];
        this.currentPatternIndex = 1;
        this.currentArrangeIndex = 1;
        this.playMode = 'song';

        if (this.masterGraph) {
            this.synthEngine.applyMasteringProfile(this.masterGraph, this.masteringProfile);
            this.updateAudioGraphParams();
        }
        this.syncControlsToState();
        this.renderArrangementTimeline();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderSmartChordPads();
        if (!this.isPlaying) this.play();
        this.showToast(`🚀 Composed "${promptText}" ➔ ${composed.config.name} (${this.rootKey} ${this.scaleType})`);
    }

    rollUniqueMelody() {
        this.initAudioContext();
        const densitySel = document.getElementById('ai-select-density');
        const density = densitySel ? densitySel.value : 'balanced';

        const fresh = window.BeatPresets.composeGenreArrangement(this.currentGenre, {
            rootKey: this.rootKey,
            scaleType: this.scaleType,
            density,
            randomize: true
        });
        const srcPat = fresh.patterns[2]; // Take energetic melodic pattern

        ['bass', 'lead_high', 'lead_mid', 'lead_low'].forEach(id => {
            const target = this.activeTracks.find(t => t.id === id);
            const src = srcPat.find(t => t.id === id);
            if (target && src) {
                target.steps = [...src.steps];
                target.stepFreqs = [...src.stepFreqs];
                target.freq = src.freq;
            }
        });

        this.renderGrid();
        this.renderPianoRoll();
        this.showToast(`🎲 Fresh melody & bassline rolled in ${this.rootKey} ${this.scaleType}!`);
    }

    evolveBeatPattern() {
        this.initAudioContext();
        const scaleLead = window.BeatPresets.getScaleMidiNotes(this.rootKey, this.scaleType, 4, 2);

        const hihatC = this.activeTracks.find(t => t.id === 'hihat_c');
        const snare = this.activeTracks.find(t => t.id === 'snare');
        const kick = this.activeTracks.find(t => t.id === 'kick');
        const leadHigh = this.activeTracks.find(t => t.id === 'lead_high');

        // Dynamic rhythmic evolution (randomized each click!)
        if (hihatC) {
            const rollStart = 12 + Math.floor(Math.random() * 2);
            for (let s = rollStart; s < 16; s++) hihatC.steps[s] = (s === 15 ? 2 : 1);
        }
        if (snare) {
            const ghostStep = [7, 9, 11, 14, 15][Math.floor(Math.random() * 5)];
            snare.steps[ghostStep] = snare.steps[ghostStep] ? 0 : 1;
        }
        if (kick) {
            const syncStep = [2, 3, 6, 10, 14][Math.floor(Math.random() * 5)];
            kick.steps[syncStep] = kick.steps[syncStep] ? 0 : 1;
        }
        if (leadHigh) {
            if (!leadHigh.stepFreqs) leadHigh.stepFreqs = new Array(16).fill(leadHigh.freq || 440);
            for (let i = 0; i < 3; i++) {
                const s = Math.floor(Math.random() * 16);
                leadHigh.steps[s] = leadHigh.steps[s] ? (Math.random() > 0.5 ? 2 : 0) : 1;
                const midi = scaleLead[Math.floor(Math.random() * scaleLead.length)];
                leadHigh.stepFreqs[s] = window.BeatPresets.midiToFreq(midi);
            }
        }

        this.renderGrid();
        this.renderPianoRoll();
        this.showToast('🧬 Pattern evolved with organic groove & scale-locked ornaments!');
    }

    applyChordProgression(presetKey) {
        this.initAudioContext();
        if (presetKey === 'none') return;

        const presets = {
            dark_cyber: { name: 'Dark Cyberpunk (Cm-Ab-Bb-Gm)', root: 'C', scale: 'minor', prog: [0, 5, 6, 4] },
            neon_drive: { name: 'Neon Night Drive (Am-F-C-G)', root: 'A', scale: 'minor', prog: [0, 5, 2, 6] },
            titan_phonk: { name: 'Titan Phonk (D Phrygian)', root: 'D', scale: 'phrygian', prog: [0, 1, 5, 4] },
            heroic_anthem: { name: 'Heroic Anthem (Dm-Bb-F-C)', root: 'D', scale: 'minor', prog: [0, 5, 2, 6] },
            dreamwave: { name: 'Dreamwave Lush (Em-C-G-D)', root: 'E', scale: 'minor', prog: [0, 5, 2, 6] },
            lofi_jazz: { name: 'Lo-Fi Chill (ii-V-I-vi)', root: 'F', scale: 'major', prog: [1, 4, 0, 5] }
        };

        const p = presets[presetKey] || presets.dark_cyber;
        this.rootKey = p.root;
        this.scaleType = p.scale;

        const scaleBass = window.BeatPresets.getScaleMidiNotes(p.root, p.scale, 1, 2);
        const scaleMid = window.BeatPresets.getScaleMidiNotes(p.root, p.scale, 3, 2);
        const scaleHigh = window.BeatPresets.getScaleMidiNotes(p.root, p.scale, 4, 2);
        const degCount = this.SCALES[p.scale].intervals.length;

        const bass = this.activeTracks.find(t => t.id === 'bass');
        const mid = this.activeTracks.find(t => t.id === 'lead_mid');
        const high = this.activeTracks.find(t => t.id === 'lead_high');
        const low = this.activeTracks.find(t => t.id === 'lead_low');

        // ACTUALLY apply all 4 chords across the 4 measures (16 steps)!
        if (bass) { bass.stepFreqs = new Array(16); bass.steps = [2,0,1,0, 2,0,1,0, 2,0,1,0, 2,0,1,0]; }
        if (mid) { mid.stepFreqs = new Array(16); mid.steps = [1,0,0,1, 1,0,0,1, 1,0,0,1, 1,0,1,0]; }
        if (high) { high.stepFreqs = new Array(16); high.steps = [0,0,1,0, 0,0,1,0, 0,0,2,0, 0,0,1,1]; }
        if (low) { low.stepFreqs = new Array(16); low.steps = [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0]; }

        for (let m = 0; m < 4; m++) {
            const deg = p.prog[m] % degCount;
            const fBass = window.BeatPresets.midiToFreq(scaleBass[deg]);
            const fLow = window.BeatPresets.midiToFreq(scaleMid[deg]);
            const fMid = window.BeatPresets.midiToFreq(scaleMid[Math.min(scaleMid.length - 1, deg + 2)]);
            const fHigh = window.BeatPresets.midiToFreq(scaleHigh[Math.min(scaleHigh.length - 1, deg + 4)]);
            for (let s = 0; s < 4; s++) {
                const idx = m * 4 + s;
                if (bass) bass.stepFreqs[idx] = fBass;
                if (low) low.stepFreqs[idx] = fLow;
                if (mid) mid.stepFreqs[idx] = fMid;
                if (high) high.stepFreqs[idx] = fHigh;
            }
        }
        if (bass) bass.freq = bass.stepFreqs[0];
        if (low) low.freq = low.stepFreqs[0];
        if (mid) mid.freq = mid.stepFreqs[0];
        if (high) high.freq = high.stepFreqs[0];

        this.syncControlsToState();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderSmartChordPads();
        this.showToast(`🪄 4-Bar Progression Applied: ${p.name}!`);
    }

    instantRemixGenre(targetGenre) {
        this.initAudioContext();
        const key = this.GENRES[targetGenre] ? targetGenre : 'phonk';
        const g = this.GENRES[key];

        // Preserve user's melody notes across all 4 patterns, transform groove/kit/BPM/bass timbre!
        this.currentGenre = key;
        this.bpm = g.bpm;
        this.drumKit = g.drumKit;
        this.swing = g.swing;
        this.sidechainAmount = g.sidechain;
        this.reverbWet = g.reverbWet;
        this.delayWet = g.delayWet;
        this.filterCutoff = g.filter;
        this.masteringProfile = g.mastering;

        const fresh = window.BeatPresets.composeGenreArrangement(key, { randomize: false });
        this.patterns.forEach((pat, pIdx) => {
            const srcPat = fresh.patterns[pIdx];
            pat.forEach(tr => {
                if (tr.type === 'drum') {
                    const srcDrum = srcPat.find(d => d.id === tr.id);
                    if (srcDrum) tr.steps = [...srcDrum.steps];
                } else if (tr.type === 'melody' && g.synths[tr.id]) {
                    tr.synth = g.synths[tr.id];
                }
            });
        });

        if (this.masterGraph) {
            this.synthEngine.applyMasteringProfile(this.masterGraph, this.masteringProfile);
            this.updateAudioGraphParams();
        }
        this.syncControlsToState();
        this.renderGrid();
        this.triggerDJFX('tape');
        this.showToast(`🔥 Remixed into ${g.name} (${this.bpm} BPM) — Melodies preserved!`);
    }

    generateBuildupAndDrop() {
        this.initAudioContext();

        // Pattern 1 (Verse): Accelerating snare + kick buildup with dramatic silence on step 15
        const verse = this.patterns[1];
        const snare = verse.find(t => t.id === 'snare');
        const kick = verse.find(t => t.id === 'kick');
        const laser = verse.find(t => t.id === 'sfx_laser');
        const hihatC = verse.find(t => t.id === 'hihat_c');
        const bass = verse.find(t => t.id === 'bass');

        if (snare) snare.steps = [0,0,0,0, 1,0,0,0, 1,0,1,1, 1,2,2,0];
        if (kick) kick.steps = [1,0,0,0, 1,0,0,0, 1,0,1,0, 1,1,2,0];
        if (laser) laser.steps = [0,0,0,0, 0,0,0,0, 1,0,0,0, 1,0,2,0];
        if (hihatC) hihatC.steps[15] = 0;
        if (bass) bass.steps[15] = 0;

        // Pattern 2 (Drop): Explodes on beat 1 with impact + full accented energy
        const drop = this.patterns[2];
        const dKick = drop.find(t => t.id === 'kick');
        const dClap = drop.find(t => t.id === 'clap');
        const dImpact = drop.find(t => t.id === 'sfx_impact');
        const dBass = drop.find(t => t.id === 'bass');
        if (dKick) { dKick.steps[0] = 2; dKick.steps[4] = 1; dKick.steps[8] = 2; dKick.steps[12] = 1; }
        if (dClap) { dClap.steps[4] = 2; dClap.steps[12] = 2; }
        if (dImpact) dImpact.steps[0] = 2;
        if (dBass) { dBass.steps[0] = 2; dBass.steps[2] = 1; dBass.steps[4] = 2; dBass.steps[6] = 1; }

        this.playMode = 'song';
        this.currentArrangeIndex = Math.max(0, this.arrangement.indexOf(1));
        this.currentPatternIndex = 1;
        this.currentStep = 0;
        this.patternLoopCount = this.loopsPerSection - 1; // Transition into Drop immediately after 1 buildup bar!

        this.syncControlsToState();
        this.renderArrangementTimeline();
        this.renderGrid();
        this.renderPianoRoll();
        if (!this.isPlaying) this.play();
        this.showToast('💥 Festival Buildup & Massive Drop armed (Verse ➔ Drop)!');
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🥁 SEQUENCER GRID UI (VELOCITY ACCENTS + PER-TRACK SYNTH + WORKING MIXER)
    // ══════════════════════════════════════════════════════════════════════

    renderGrid() {
        const grid = document.getElementById('sequencer-grid');
        if (!grid) return;

        const patches = this.synthEngine.getSynthPatches();
        grid.innerHTML = '';
        let lastType = '';

        this.activeTracks.forEach((track, tIdx) => {
            if (track.type !== lastType) {
                const divider = document.createElement('div');
                divider.className = 'seq-section-divider';
                divider.innerHTML = track.type === 'drum'
                    ? '<span>🥁 DRUMS & PERCUSSION</span> <small style="opacity:0.65; font-weight:500;">(Click = Hit • Shift/Right-Click = Gold Accent)</small>'
                    : (track.type === 'melody'
                        ? '<span>🎹 SYNTHS, BASS & CHORDS</span> <small style="opacity:0.65; font-weight:500;">(Pick instrument sound or click 🎹 to edit notes)</small>'
                        : '<span>🚀 TRANSITIONS & IMPACTS</span>');
                grid.appendChild(divider);
                lastType = track.type;
            }

            const row = document.createElement('div');
            row.className = 'seq-track-row';

            const label = document.createElement('div');
            label.className = 'track-label' + (track.type === 'melody' ? ' melody-label' : (track.type === 'sfx' ? ' sfx-label' : ''));

            const nameWrap = document.createElement('div');
            nameWrap.className = 'track-name-col';
            nameWrap.innerHTML = `<div class="track-name-line"><span>${track.icon}</span> <span data-i18n="${track.nameKey}">${window.I18N ? window.I18N.t(track.nameKey) : track.id}</span></div>`;

            // Per-track Synth Patch Dropdown + Jump to Piano Roll Button
            if (track.type === 'melody') {
                const subRow = document.createElement('div');
                subRow.className = 'track-synth-row';

                const synthSel = document.createElement('select');
                synthSel.className = 'track-synth-select';
                synthSel.title = 'Choose synth instrument for this track';
                Object.entries(patches).forEach(([pKey, pInfo]) => {
                    const opt = document.createElement('option');
                    opt.value = pKey;
                    opt.textContent = pInfo.label;
                    if ((track.synth || 'supersaw') === pKey) opt.selected = true;
                    synthSel.appendChild(opt);
                });
                synthSel.addEventListener('change', (e) => {
                    const newPatch = e.target.value;
                    // Apply consistently across all 4 patterns for this track so sound stays cohesive
                    this.patterns.forEach(pat => {
                        const found = pat.find(tr => tr.id === track.id);
                        if (found) found.synth = newPatch;
                    });
                    this.initAudioContext();
                    this.synthEngine.playTrackStep(this.masterGraph, track, this.audioCtx.currentTime, 0, {
                        drumKit: this.drumKit, bpm: this.bpm, velocity: 1.0, brightness: this.moodBrightness
                    });
                });

                const editBtn = document.createElement('button');
                editBtn.type = 'button';
                editBtn.className = 'track-edit-notes-btn';
                editBtn.innerHTML = '🎹';
                editBtn.title = 'Open Piano Roll for this track';
                editBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.activePianoTrackId = track.id;
                    this.switchWorkspaceTab('piano');
                    this.renderPianoRoll();
                });

                subRow.appendChild(synthSel);
                subRow.appendChild(editBtn);
                nameWrap.appendChild(subRow);
            }
            label.appendChild(nameWrap);

            // Working Stem Mixer Controls (Mute, Solo, Volume)
            const mixerBox = document.createElement('div');
            mixerBox.className = 'track-mixer-controls';

            const muteBtn = document.createElement('button');
            muteBtn.type = 'button';
            muteBtn.className = 'track-mute-btn' + (track.isMuted ? ' active' : '');
            muteBtn.textContent = 'M';
            muteBtn.title = window.I18N ? window.I18N.t('tooltip_mute') : 'Mute';
            muteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                track.isMuted = !track.isMuted;
                muteBtn.classList.toggle('active', track.isMuted);
            });

            const soloBtn = document.createElement('button');
            soloBtn.type = 'button';
            soloBtn.className = 'track-solo-btn' + (track.isSolo ? ' active' : '');
            soloBtn.textContent = 'S';
            soloBtn.title = window.I18N ? window.I18N.t('tooltip_solo') : 'Solo';
            soloBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                track.isSolo = !track.isSolo;
                soloBtn.classList.toggle('active', track.isSolo);
            });

            const volSlider = document.createElement('input');
            volSlider.type = 'range';
            volSlider.className = 'track-vol-slider';
            volSlider.min = '0';
            volSlider.max = '1';
            volSlider.step = '0.05';
            volSlider.value = track.volume !== undefined ? track.volume : 1;
            volSlider.title = 'Track Volume';
            volSlider.addEventListener('input', (e) => {
                const v = parseFloat(e.target.value);
                // Sync volume across all patterns for consistent mixing
                this.patterns.forEach(pat => {
                    const found = pat.find(tr => tr.id === track.id);
                    if (found) found.volume = v;
                });
            });

            mixerBox.appendChild(muteBtn);
            mixerBox.appendChild(soloBtn);
            mixerBox.appendChild(volSlider);
            label.appendChild(mixerBox);
            row.appendChild(label);

            for (let s = 0; s < 16; s++) {
                const pad = document.createElement('button');
                pad.type = 'button';
                const val = track.steps[s] || 0;
                const activeCls = val ? (track.type === 'melody' ? ' active-melody' : (track.type === 'sfx' ? ' active-sfx' : ' active')) : '';
                const accentCls = val === 2 ? ' accent-hit' : '';
                pad.className = 'step-pad' + activeCls + accentCls + (s % 4 === 0 ? ' beat-group' : '');
                pad.dataset.track = tIdx;
                pad.dataset.step = s;

                const toggleStep = (makeAccent) => {
                    this.initAudioContext();
                    if (makeAccent) {
                        track.steps[s] = track.steps[s] === 2 ? 0 : 2;
                    } else {
                        track.steps[s] = track.steps[s] ? 0 : 1;
                    }
                    const nv = track.steps[s];
                    const cls = track.type === 'melody' ? 'active-melody' : (track.type === 'sfx' ? 'active-sfx' : 'active');
                    pad.classList.toggle(cls, nv > 0);
                    pad.classList.toggle('accent-hit', nv === 2);
                    if (nv > 0 && this.masterGraph) {
                        this.synthEngine.playTrackStep(this.masterGraph, track, this.audioCtx.currentTime, s, {
                            drumKit: this.drumKit, bpm: this.bpm, velocity: nv === 2 ? 1.28 : 0.92, brightness: this.moodBrightness
                        });
                    }
                    if (track.type === 'melody' && track.id === this.activePianoTrackId) {
                        this.renderPianoRoll();
                    }
                };

                pad.addEventListener('click', (e) => toggleStep(e.shiftKey));
                pad.addEventListener('contextmenu', (e) => { e.preventDefault(); toggleStep(true); });
                row.appendChild(pad);
            }
            grid.appendChild(row);
        });
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🎹 INTERACTIVE SCALE-LOCK PIANO ROLL & 8 SMART CHORD PADS + LIVE REC
    // ══════════════════════════════════════════════════════════════════════

    renderPianoRoll() {
        const container = document.getElementById('piano-roll-grid');
        if (!container) return;

        const track = this.activeTracks.find(t => t.id === this.activePianoTrackId)
            || this.activeTracks.find(t => t.type === 'melody');
        if (!track) return;
        this.activePianoTrackId = track.id;

        const trackSel = document.getElementById('piano-roll-track-select');
        if (trackSel) trackSel.value = track.id;

        // Determine octave range appropriate for Bass vs Lead/Mid
        const isBass = track.id === 'bass';
        const lowMidi = isBass ? 28 : 52; // E1..A2 for bass, E3..C5 for leads/chords
        const highMidi = isBass ? 48 : 76;

        const rows = [];
        for (let m = highMidi; m >= lowMidi; m--) {
            const inScale = window.BeatPresets.isMidiInScale(m, this.rootKey, this.scaleType);
            if (!this.pianoScaleLockOnly || inScale) {
                rows.push({ midi: m, name: window.BeatPresets.midiToName(m), freq: window.BeatPresets.midiToFreq(m), inScale });
            }
        }

        if (!track.stepFreqs) track.stepFreqs = new Array(16).fill(track.freq || rows[Math.floor(rows.length / 2)].freq);

        // Precompute active MIDI note per step
        const stepMidis = new Array(16).fill(-1);
        for (let s = 0; s < 16; s++) {
            if (track.steps[s]) {
                const f = track.stepFreqs[s] || track.freq || 261.63;
                stepMidis[s] = window.BeatExporters.freqToMidi(f);
            }
        }

        container.innerHTML = '';
        rows.forEach(r => {
            const rowEl = document.createElement('div');
            rowEl.className = 'pr-row' + (r.inScale ? ' in-scale' : ' out-scale') + (r.name.includes('#') ? ' sharp-row' : '');

            const lbl = document.createElement('button');
            lbl.type = 'button';
            lbl.className = 'pr-note-label';
            lbl.textContent = r.name;
            lbl.addEventListener('click', () => {
                this.initAudioContext();
                this.synthEngine.playTrackStep(this.masterGraph, track, this.audioCtx.currentTime, 0, {
                    freq: r.freq, bpm: this.bpm, velocity: 1.0, brightness: this.moodBrightness
                });
            });
            rowEl.appendChild(lbl);

            for (let s = 0; s < 16; s++) {
                const cell = document.createElement('div');
                const isActive = track.steps[s] > 0 && Math.abs(stepMidis[s] - r.midi) <= 0;
                const isAccent = isActive && track.steps[s] === 2;
                cell.className = 'pr-cell' + (s % 4 === 0 ? ' beat-start' : '') + (isActive ? ' active' : '') + (isAccent ? ' accent' : '');
                cell.dataset.step = s;
                cell.dataset.midi = r.midi;

                const applyCell = (forceOff = false, accent = false) => {
                    this.initAudioContext();
                    const currentlySame = track.steps[s] > 0 && Math.abs(window.BeatExporters.freqToMidi(track.stepFreqs[s] || 261) - r.midi) === 0;
                    if (forceOff || (currentlySame && !accent)) {
                        track.steps[s] = 0;
                    } else {
                        track.steps[s] = accent ? 2 : 1;
                        track.stepFreqs[s] = r.freq;
                        track.freq = r.freq;
                        this.synthEngine.playTrackStep(this.masterGraph, track, this.audioCtx.currentTime, s, {
                            freq: r.freq, bpm: this.bpm, velocity: accent ? 1.25 : 0.95, brightness: this.moodBrightness
                        });
                    }
                    this.renderPianoRoll();
                    this.renderGrid();
                };

                cell.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    this._isPianoPainting = true;
                    const remove = e.button === 2;
                    this._pianoPaintValue = remove ? 0 : (e.shiftKey ? 2 : 1);
                    applyCell(remove, e.shiftKey);
                });
                cell.addEventListener('mouseenter', () => {
                    if (!this._isPianoPainting) return;
                    if (this._pianoPaintValue === 0) applyCell(true, false);
                    else {
                        track.steps[s] = this._pianoPaintValue;
                        track.stepFreqs[s] = r.freq;
                        this.renderPianoRoll();
                        this.renderGrid();
                    }
                });
                cell.addEventListener('contextmenu', (e) => { e.preventDefault(); applyCell(true, false); });
                rowEl.appendChild(cell);
            }
            container.appendChild(rowEl);
        });
    }

    renderSmartChordPads() {
        const container = document.getElementById('smart-chord-pads-grid');
        if (!container) return;
        const chords = window.BeatPresets.buildSmartChords(this.rootKey, this.scaleType);
        container.innerHTML = '';

        chords.forEach((ch, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'smart-chord-pad';
            btn.innerHTML = `<span class="chord-roman">${ch.roman}</span><strong class="chord-name">${ch.label}</strong>`;
            btn.addEventListener('mousedown', () => {
                btn.classList.add('pressed');
                setTimeout(() => btn.classList.remove('pressed'), 220);
                this.triggerChordPad(ch);
            });
            container.appendChild(btn);
        });
    }

    triggerChordPad(chord) {
        this.initAudioContext();
        if (!this.audioCtx || !this.masterGraph) return;
        const now = this.audioCtx.currentTime;
        const midTr = this.activeTracks.find(t => t.id === 'lead_mid');
        const bassTr = this.activeTracks.find(t => t.id === 'bass');
        const padTr = this.activeTracks.find(t => t.id === 'lead_low');
        const patch = (midTr && midTr.synth) || 'fm_rhodes';
        const bassPatch = (bassTr && bassTr.synth) || 'reese_bass';

        // Play rich multi-voice chord + bass root
        this.synthEngine.playSynth(this.audioCtx, this.masterGraph.bassBus, now, chord.bassFreq, 0.55, 0.72, bassPatch, { brightness: this.moodBrightness });
        if (this.pianoMode === 'arp') {
            const stepDur = (60 / this.bpm) / 4;
            chord.freqs.forEach((f, i) => {
                this.synthEngine.playSynth(this.audioCtx, this.masterGraph.synthBus, now + i * stepDur, f, 0.3, 0.75, patch, { brightness: this.moodBrightness });
            });
        } else {
            chord.freqs.forEach(f => {
                this.synthEngine.playSynth(this.audioCtx, this.masterGraph.synthBus, now, f, 0.65, 0.58, patch, { brightness: this.moodBrightness });
            });
        }

        // LIVE RECORD chord directly into current pattern if Live Rec is armed!
        if (this.isLiveRecording && this.isPlaying) {
            const step = this.currentStep;
            if (bassTr) {
                if (!bassTr.stepFreqs) bassTr.stepFreqs = new Array(16).fill(chord.bassFreq);
                bassTr.steps[step] = 2;
                bassTr.stepFreqs[step] = chord.bassFreq;
            }
            if (padTr) {
                if (!padTr.stepFreqs) padTr.stepFreqs = new Array(16).fill(chord.freqs[0]);
                padTr.steps[step] = 1;
                padTr.stepFreqs[step] = chord.freqs[0];
            }
            if (midTr) {
                if (!midTr.stepFreqs) midTr.stepFreqs = new Array(16).fill(chord.freqs[1] || chord.freqs[0]);
                midTr.steps[step] = 1;
                midTr.stepFreqs[step] = chord.freqs[1] || chord.freqs[0];
            }
            this.renderGrid();
            this.renderPianoRoll();
        }
    }

    renderPianoKeys() {
        const container = document.getElementById('piano-keys-wrapper');
        if (!container) return;
        container.innerHTML = '';

        this.keyboardNotes.forEach(n => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'piano-key' + (n.black ? ' black-key' : '');
            btn.dataset.note = n.note;
            btn.innerHTML = `${n.note}<span class="key-bind">[${n.key}]</span>`;
            btn.addEventListener('mousedown', () => this.triggerLiveKeyboardNote(n.midi, btn));
            container.appendChild(btn);
        });
    }

    triggerLiveKeyboardNote(midi, btnEl = null) {
        this.initAudioContext();
        if (!this.audioCtx || !this.masterGraph) return;
        const now = this.audioCtx.currentTime;
        const freq = window.BeatPresets.midiToFreq(midi);
        const leadTr = this.activeTracks.find(t => t.id === this.activePianoTrackId) || this.activeTracks.find(t => t.id === 'lead_high');
        const patch = (leadTr && leadTr.synth) || 'supersaw';

        if (btnEl) {
            btnEl.classList.add('pressed');
            setTimeout(() => btnEl.classList.remove('pressed'), 180);
        }

        if (this.pianoMode === 'chord') {
            const isMinor = this.scaleType !== 'major';
            const third = isMinor ? 3 : 4;
            [midi, midi + third, midi + 7].forEach(m => {
                this.synthEngine.playSynth(this.audioCtx, this.masterGraph.synthBus, now, window.BeatPresets.midiToFreq(m), 0.55, 0.58, patch, { brightness: this.moodBrightness });
            });
        } else if (this.pianoMode === 'arp') {
            const stepDur = (60 / this.bpm) / 4;
            const third = this.scaleType !== 'major' ? 3 : 4;
            [midi, midi + third, midi + 7, midi + 12].forEach((m, i) => {
                this.synthEngine.playSynth(this.audioCtx, this.masterGraph.synthBus, now + i * stepDur, window.BeatPresets.midiToFreq(m), 0.24, 0.72, patch, { brightness: this.moodBrightness });
            });
        } else {
            this.synthEngine.playSynth(this.audioCtx, this.masterGraph.synthBus, now, freq, 0.38, 0.82, patch, { brightness: this.moodBrightness });
        }

        // LIVE RECORD note directly into active melodic track!
        if (this.isLiveRecording && this.isPlaying && leadTr) {
            const step = this.currentStep;
            if (!leadTr.stepFreqs) leadTr.stepFreqs = new Array(16).fill(freq);
            leadTr.steps[step] = 1;
            leadTr.stepFreqs[step] = freq;
            leadTr.freq = freq;
            this.renderGrid();
            this.renderPianoRoll();
        }
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🧬 LIVE 2D MOOD MORPH PAD (UNIQUE PHASE 3 FEATURE)
    // ══════════════════════════════════════════════════════════════════════

    initMoodMorphPad() {
        this.morphCanvas = document.getElementById('mood-morph-canvas');
        if (!this.morphCanvas || !this.morphCanvas.getContext) return;
        this.morphCtx = this.morphCanvas.getContext('2d');

        const handlePos = (e) => {
            const rect = this.morphCanvas.getBoundingClientRect();
            const cx = e.touches ? e.touches[0].clientX : e.clientX;
            const cy = e.touches ? e.touches[0].clientY : e.clientY;
            const x = Math.max(0, Math.min(1, (cx - rect.left) / rect.width));
            const y = Math.max(0, Math.min(1, (cy - rect.top) / rect.height));
            this.morphPos = { x, y, active: true };
            this.applyMoodMorph(x, y);
            this.drawMoodMorphPad();
        };

        this.morphCanvas.addEventListener('mousedown', (e) => {
            this.initAudioContext();
            handlePos(e);
            const onMove = (mv) => handlePos(mv);
            const onUp = () => {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
                this.morphPos.active = false;
                this.drawMoodMorphPad();
            };
            window.addEventListener('mousemove', onMove);
            window.addEventListener('mouseup', onUp);
        });
        this.morphCanvas.addEventListener('touchmove', (e) => { this.initAudioContext(); handlePos(e); }, { passive: true });
        this.morphCanvas.addEventListener('touchend', () => { this.morphPos.active = false; this.drawMoodMorphPad(); });
        this.drawMoodMorphPad();
    }

    applyMoodMorph(x, y) {
        // Bilinear interpolation across 4 musical quadrants:
        // TL (0,0): Cosmic Ambient | TR (1,0): Club Energy | BL (0,1): Warm Lo-Fi | BR (1,1): Dark Cyber Phonk
        const wTL = (1 - x) * (1 - y);
        const wTR = x * (1 - y);
        const wBL = (1 - x) * y;
        const wBR = x * y;

        this.filterCutoff = Math.round(wTL * 2600 + wTR * 9200 + wBL * 1600 + wBR * 5600);
        this.filterQ = +(wTL * 0.9 + wTR * 1.6 + wBL * 0.8 + wBR * 4.5).toFixed(2);
        this.reverbWet = +(wTL * 0.82 + wTR * 0.24 + wBL * 0.36 + wBR * 0.14).toFixed(2);
        this.delayWet = +(wTL * 0.48 + wTR * 0.20 + wBL * 0.14 + wBR * 0.10).toFixed(2);
        this.sidechainAmount = +(wTL * 0.10 + wTR * 0.88 + wBL * 0.22 + wBR * 0.68).toFixed(2);
        this.swing = Math.round(wTL * 0 + wTR * 6 + wBL * 42 + wBR * 10);
        this.moodBrightness = +(wTL * 0.78 + wTR * 1.35 + wBL * 0.65 + wBR * 1.45).toFixed(2);

        this.updateAudioGraphParams();
        this.syncControlsToState();
    }

    drawMoodMorphPad() {
        if (!this.morphCanvas || !this.morphCtx) return;
        const ctx = this.morphCtx;
        const w = this.morphCanvas.width = this.morphCanvas.clientWidth || 360;
        const h = this.morphCanvas.height = this.morphCanvas.clientHeight || 220;

        // 4-Corner subtle neon field
        const g1 = ctx.createLinearGradient(0, 0, w, h);
        g1.addColorStop(0, '#07142b');
        g1.addColorStop(0.5, '#0b0e24');
        g1.addColorStop(1, '#20061d');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        // Subtle grid
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
        ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
        ctx.stroke();

        // Quadrant Labels
        ctx.font = '800 11px Orbitron, sans-serif';
        ctx.fillStyle = '#00f2fe'; ctx.textAlign = 'left'; ctx.fillText('🌌 COSMIC SPACE', 12, 22);
        ctx.fillStyle = '#00ff88'; ctx.textAlign = 'right'; ctx.fillText('🚀 CLUB ENERGY', w - 12, 22);
        ctx.fillStyle = '#ffb703'; ctx.textAlign = 'left'; ctx.fillText('🌴 WARM LO-FI', 12, h - 12);
        ctx.fillStyle = '#ff007f'; ctx.textAlign = 'right'; ctx.fillText('🔥 DARK PHONK', w - 12, h - 12);

        const px = this.morphPos.x * w;
        const py = this.morphPos.y * h;

        const orbGlow = ctx.createRadialGradient(px, py, 2, px, py, 48);
        orbGlow.addColorStop(0, 'rgba(0, 242, 254, 0.9)');
        orbGlow.addColorStop(0.45, 'rgba(255, 0, 127, 0.4)');
        orbGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = orbGlow;
        ctx.beginPath();
        ctx.arc(px, py, 48, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#00f2fe';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py, this.morphPos.active ? 11 : 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🎛️ ZERO-LEAK DJ PERFORMANCE FX, VINYL SCRATCH & XY KAOSS PAD
    // ══════════════════════════════════════════════════════════════════════

    triggerDJFX(fxType) {
        this.initAudioContext();
        if (!this.audioCtx || !this.masterGraph) return;
        const now = this.audioCtx.currentTime;
        const g = this.masterGraph;

        if (fxType === 'tape') {
            if (this.isTapeStopping) return;
            this.isTapeStopping = true;
            const origCutoff = this.filterCutoff;
            g.masterFilter.frequency.cancelScheduledValues(now);
            g.masterFilter.frequency.setValueAtTime(Math.max(200, origCutoff), now);
            g.masterFilter.frequency.exponentialRampToValueAtTime(110, now + 0.55);
            g.masterFilter.frequency.exponentialRampToValueAtTime(Math.max(200, origCutoff), now + 0.95);

            g.masterGain.gain.cancelScheduledValues(now);
            g.masterGain.gain.setValueAtTime(1.0, now);
            g.masterGain.gain.exponentialRampToValueAtTime(0.05, now + 0.58);
            g.masterGain.gain.exponentialRampToValueAtTime(1.0, now + 0.95);

            // Pitch down vinyl motor simulation
            const osc = this.audioCtx.createOscillator();
            const og = this.audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.exponentialRampToValueAtTime(24, now + 0.55);
            og.gain.setValueAtTime(0.28, now);
            og.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
            osc.connect(og); og.connect(g.fxBus);
            osc.start(now); osc.stop(now + 0.6);

            setTimeout(() => { this.isTapeStopping = false; }, 1000);
            this.showToast('📼 Vinyl Tape Stop!');
        } else if (fxType === 'stutter') {
            const origStep = this.currentStep;
            let count = 0;
            const intervalMs = Math.max(45, ((60 / this.bpm) / 4) * 500);
            const stInt = setInterval(() => {
                count++;
                if (!this.audioCtx || !this.masterGraph) { clearInterval(stInt); return; }
                this._scheduleAudioStep(this.currentPatternIndex, origStep, this.audioCtx.currentTime);
                if (count >= 6) clearInterval(stInt);
            }, intervalMs);
            this.showToast('🔁 1/16 Beat Roll!');
        } else if (fxType === 'reverb') {
            // Zero-leak Space Wash using shared reverbSend + delayFeedback!
            g.reverbSend.gain.cancelScheduledValues(now);
            g.reverbSend.gain.setValueAtTime(0.95, now);
            g.reverbSend.gain.linearRampToValueAtTime(this.reverbWet, now + 1.8);
            g.delaySend.gain.cancelScheduledValues(now);
            g.delaySend.gain.setValueAtTime(0.75, now);
            g.delaySend.gain.linearRampToValueAtTime(this.delayWet, now + 1.8);
            this.showToast('🌌 Cosmic Space Wash!');
        } else if (fxType === 'crush') {
            this.isBitcrushActive = !this.isBitcrushActive;
            this.updateAudioGraphParams();
            const pad = document.getElementById('pad-fx-crush');
            if (pad) pad.classList.toggle('active', this.isBitcrushActive);
            this.showToast('⚡ 8-Bit Crusher: ' + (this.isBitcrushActive ? 'ON' : 'OFF'));
        }
    }

    toggleReverse() {
        this.isReversed = !this.isReversed;
        const btn = document.getElementById('btn-dj-reverse');
        if (btn) btn.classList.toggle('active', this.isReversed);
        this.showToast('⏪ Reverse Pattern: ' + (this.isReversed ? 'ON (16➔1)' : 'OFF (1➔16)'));
    }

    toggleDubDelay() {
        this.initAudioContext();
        this.isDubDelayActive = !this.isDubDelayActive;
        const btn = document.getElementById('btn-dj-dubdelay');
        if (btn) btn.classList.toggle('active', this.isDubDelayActive);
        this.updateAudioGraphParams();
        this.showToast('🌌 Dub Echo Delay: ' + (this.isDubDelayActive ? 'ON' : 'OFF'));
    }

    toggle8DAudio() {
        this.initAudioContext();
        this.is8DEnabled = !this.is8DEnabled;
        const btn = document.getElementById('toggle-8d-audio');
        const label = document.getElementById('label-8d-status');
        if (btn) btn.classList.toggle('active', this.is8DEnabled);
        if (label) label.textContent = this.is8DEnabled ? '8D ON' : '8D OFF';
        if (!this.is8DEnabled && this.masterGraph && this.masterGraph.panner8D && this.audioCtx) {
            this.masterGraph.panner8D.pan.setValueAtTime(0, this.audioCtx.currentTime);
        }
        this.showToast('🎧 8D Spatial Audio: ' + (this.is8DEnabled ? 'ON' : 'OFF'));
    }

    toggleStem(stemName) {
        if (!this.stemMutes) this.stemMutes = { drums: false, bass: false, melody: false, fx: false };
        this.stemMutes[stemName] = !this.stemMutes[stemName];
        const btn = document.getElementById('btn-stem-' + stemName);
        if (btn) {
            const isMuted = this.stemMutes[stemName];
            btn.classList.toggle('active', !isMuted);
            btn.classList.toggle('muted', isMuted);
            const span = btn.querySelector('span');
            if (span) {
                const names = { drums: 'DRUMS', bass: 'BASS', melody: 'MELODY', fx: 'CHORDS & FX' };
                span.textContent = (names[stemName] || stemName.toUpperCase()) + (isMuted ? ' [MUTED]' : ' [ON]');
            }
        }
    }

    applyMasteringProfile(profile) {
        this.masteringProfile = profile;
        if (this.masterGraph) {
            this.synthEngine.applyMasteringProfile(this.masterGraph, profile);
        }
        const sel = document.getElementById('beat-select-mastering');
        if (sel) sel.value = profile;
        this.showToast('🎛️ Studio Mastering: ' + profile.toUpperCase());
    }

    initScratchWheel() {
        this.scratchCanvas = document.getElementById('vinyl-scratch-canvas');
        if (!this.scratchCanvas || !this.scratchCanvas.getContext) return;
        this.scratchCtx = this.scratchCanvas.getContext('2d');
        const canvas = this.scratchCanvas;
        let isDragging = false, startAngle = 0;

        const getAngle = (e) => {
            const rect = canvas.getBoundingClientRect();
            const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
            const x = e.touches ? e.touches[0].clientX : e.clientX;
            const y = e.touches ? e.touches[0].clientY : e.clientY;
            return Math.atan2(y - cy, x - cx);
        };
        const onStart = (e) => { isDragging = true; startAngle = getAngle(e); this.isScratching = true; this.initAudioContext(); };
        const onMove = (e) => {
            if (!isDragging) return;
            const cur = getAngle(e);
            const delta = cur - startAngle;
            startAngle = cur;
            this.vinylAngle += delta;
            if (Math.abs(delta) > 0.08) this.playScratchSFX(delta);
            this.drawVinyl();
        };
        const onEnd = () => { isDragging = false; this.isScratching = false; };

        canvas.addEventListener('mousedown', onStart);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onEnd);
        canvas.addEventListener('touchstart', onStart, { passive: true });
        window.addEventListener('touchmove', onMove, { passive: true });
        window.addEventListener('touchend', onEnd);
        this.animateVinyl();
    }

    animateVinyl() {
        requestAnimationFrame(() => this.animateVinyl());
        if (this.isPlaying && !this.isScratching) this.vinylAngle += 0.038;
        this.drawVinyl();
    }

    drawVinyl() {
        if (!this.scratchCanvas || !this.scratchCtx) return;
        const ctx = this.scratchCtx;
        const w = this.scratchCanvas.width, h = this.scratchCanvas.height;
        const cx = w / 2, cy = h / 2, r = w / 2 - 4;
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.vinylAngle);
        ctx.fillStyle = '#0a0d18';
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2;
        for (let gr = r * 0.45; gr < r * 0.92; gr += 7) {
            ctx.beginPath(); ctx.arc(0, 0, gr, 0, Math.PI * 2); ctx.stroke();
        }
        const grad = ctx.createLinearGradient(-r * 0.35, -r * 0.35, r * 0.35, r * 0.35);
        grad.addColorStop(0, '#ffb703'); grad.addColorStop(1, '#ff007f');
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#050714'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#00f2fe'; ctx.fillRect(r * 0.36, -3, r * 0.55, 6);
        ctx.restore();
    }

    playScratchSFX(delta) {
        if (!this.audioCtx || !this.masterGraph) return;
        const now = this.audioCtx.currentTime;
        if (this.uploadedAudioBuffer) {
            try {
                const src = this.audioCtx.createBufferSource();
                src.buffer = this.uploadedAudioBuffer;
                src.playbackRate.setValueAtTime(Math.min(3, Math.max(0.25, Math.abs(delta) * 14)), now);
                const g = this.audioCtx.createGain();
                g.gain.setValueAtTime(0.7, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
                src.connect(g); g.connect(this.masterGraph.fxBus);
                src.start(now, Math.abs(this.vinylAngle) % Math.max(1, this.uploadedAudioBuffer.duration), 0.11);
                return;
            } catch (e) {}
        }
        const osc = this.audioCtx.createOscillator();
        const f = this.audioCtx.createBiquadFilter();
        const g = this.audioCtx.createGain();
        osc.type = 'sawtooth';
        const speed = Math.min(3, Math.abs(delta) * 12);
        osc.frequency.setValueAtTime((delta > 0 ? 320 : 180) * speed, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.08);
        f.type = 'bandpass'; f.frequency.value = 900 * speed; f.Q.value = 4.0;
        g.gain.setValueAtTime(0.28, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(f); f.connect(g); g.connect(this.masterGraph.fxBus);
        osc.start(now); osc.stop(now + 0.1);
    }

    initKaossPad() {
        this.kaossCanvas = document.getElementById('kaoss-pad-canvas');
        if (!this.kaossCanvas || !this.kaossCanvas.getContext) return;
        this.kaossCtx = this.kaossCanvas.getContext('2d');

        const handleKaoss = (e) => {
            const rect = this.kaossCanvas.getBoundingClientRect();
            const cx = e.touches ? e.touches[0].clientX : e.clientX;
            const cy = e.touches ? e.touches[0].clientY : e.clientY;
            const x = Math.max(0, Math.min(1, (cx - rect.left) / rect.width));
            const y = Math.max(0, Math.min(1, (cy - rect.top) / rect.height));
            this.kaossTouch = { active: true, x, y };

            // X -> Live Master Filter Cutoff (250Hz..12000Hz), Y -> Studio Reverb Wet (0..0.95) — ZERO LEAKS!
            this.filterCutoff = Math.round(250 + Math.pow(x, 1.6) * 11750);
            this.reverbWet = +(Math.max(0.04, (1 - y) * 0.92)).toFixed(2);
            this.updateAudioGraphParams();
            this.syncControlsToState();
            this.drawKaossPad();
        };

        this.kaossCanvas.addEventListener('mousedown', (e) => {
            this.initAudioContext();
            handleKaoss(e);
            const onMove = (mv) => handleKaoss(mv);
            const onUp = () => {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
                this.kaossTouch.active = false;
                this.drawKaossPad();
            };
            window.addEventListener('mousemove', onMove);
            window.addEventListener('mouseup', onUp);
        });
        this.kaossCanvas.addEventListener('touchmove', (e) => { this.initAudioContext(); handleKaoss(e); }, { passive: true });
        this.kaossCanvas.addEventListener('touchend', () => { this.kaossTouch.active = false; this.drawKaossPad(); });
        this.drawKaossPad();
    }

    drawKaossPad() {
        if (!this.kaossCanvas || !this.kaossCtx) return;
        const ctx = this.kaossCtx;
        const w = this.kaossCanvas.width = this.kaossCanvas.clientWidth || 280;
        const h = this.kaossCanvas.height = this.kaossCanvas.clientHeight || 180;
        ctx.fillStyle = '#050714'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.12)'; ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 35) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = 0; y < h; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

        const tx = this.kaossTouch.x * w, ty = this.kaossTouch.y * h;
        ctx.strokeStyle = this.kaossTouch.active ? '#ff007f' : 'rgba(0, 242, 254, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(tx, 0); ctx.lineTo(tx, h); ctx.moveTo(0, ty); ctx.lineTo(w, ty); ctx.stroke();
        ctx.fillStyle = this.kaossTouch.active ? '#00f2fe' : '#ffb703';
        ctx.beginPath(); ctx.arc(tx, ty, this.kaossTouch.active ? 9 : 6, 0, Math.PI * 2); ctx.fill();
    }

    // ══════════════════════════════════════════════════════════════════════
    // 📁 REPAIRED AI AUDIO LAB, MP3 REMAKER & 4-PAD SAMPLER
    // ══════════════════════════════════════════════════════════════════════

    async loadAndAnalyzeAudioFile(file) {
        this.initAudioContext();
        if (this.audioCtx && this.audioCtx.state === 'suspended') await this.audioCtx.resume();
        if (!file) return;
        this.showToast('⏳ Decoding ' + file.name + '...');

        try {
            const arrayBuffer = await file.arrayBuffer();
            const audioBuffer = await this.audioCtx.decodeAudioData(arrayBuffer.slice(0));
            this.uploadedAudioBuffer = audioBuffer;
            if (this.isPlayingOriginalAudio) this.stopOriginalAudio(true);

            const analysis = this.analyzeAudioBufferDeep(audioBuffer);
            this.uploadedAudioStats = analysis;
            const durSec = Math.round(audioBuffer.duration);
            const durStr = `${Math.floor(durSec / 60)}:${String(durSec % 60).padStart(2, '0')}`;

            const panel = document.getElementById('audio-analysis-panel');
            if (panel) panel.style.display = 'flex';
            const elBpm = document.getElementById('stat-audio-bpm');
            const elKey = document.getElementById('stat-audio-key');
            const elDur = document.getElementById('stat-audio-duration');
            if (elBpm) elBpm.textContent = analysis.bpm + ' BPM';
            if (elKey) elKey.textContent = analysis.key;
            if (elDur) elDur.textContent = durStr;

            this.drawAudioWaveform();
            this.createAudioSampleSlices();
            this.showToast(`📁 Audio analyzed: ${analysis.bpm} BPM • ${analysis.key}`);
        } catch (err) {
            console.error('Audio decode error:', err);
            this.showToast('❌ Could not decode audio file.');
        }
    }

    analyzeAudioBufferDeep(audioBuffer) {
        const sr = audioBuffer.sampleRate;
        const data = audioBuffer.getChannelData(0);
        const frameSize = Math.floor(sr * 0.02);
        const numFrames = Math.min(Math.floor(data.length / frameSize), 1500);
        const lowE = new Float32Array(numFrames);

        for (let f = 0; f < numFrames; f++) {
            let sum = 0;
            const st = f * frameSize;
            for (let i = 0; i < frameSize; i += 2) sum += Math.abs(data[st + i] || 0);
            lowE[f] = sum / (frameSize / 2);
        }

        let avg = 0;
        for (let f = 0; f < numFrames; f++) avg += lowE[f];
        avg /= Math.max(1, numFrames);

        const peaks = [];
        const thresh = Math.max(0.04, avg * 1.25);
        for (let f = 2; f < numFrames - 2; f++) {
            if (lowE[f] > thresh && lowE[f] > lowE[f - 1] && lowE[f] > lowE[f + 1]) peaks.push(f);
        }

        const hist = {};
        for (let i = 1; i < peaks.length; i++) {
            const d = peaks[i] - peaks[i - 1];
            if (d >= 12 && d <= 55) hist[d] = (hist[d] || 0) + 1;
        }
        let bestDelta = 24, maxC = 0;
        Object.entries(hist).forEach(([d, c]) => { if (c > maxC) { maxC = c; bestDelta = parseInt(d, 10); } });

        let bpm = Math.round(60 / (bestDelta * 0.02));
        while (bpm < 78) bpm *= 2;
        while (bpm > 175) bpm = Math.round(bpm / 2);
        if (!bpm || isNaN(bpm)) bpm = 124;

        const stepLen = Math.max(1024, Math.floor(Math.min(data.length, sr * 8) / 16));
        const step16Low = [], step16Pitches = [];
        for (let s = 0; s < 16; s++) {
            const st = s * stepLen;
            const end = Math.min(data.length, st + stepLen);
            let e = 0, zc = 0, prev = 0;
            for (let i = st; i < end; i += 2) {
                const v = data[i] || 0;
                if ((v >= 0 && prev < 0) || (v < 0 && prev >= 0)) zc++;
                e += Math.abs(v);
                prev = v;
            }
            step16Low.push(e / Math.max(1, (end - st) / 2));
            const estF = (zc / 2) * (sr / Math.max(1, end - st));
            const clampedF = (estF > 80 && estF < 900) ? estF : 261.63;
            const midi = window.BeatExporters.freqToMidi(clampedF);
            step16Pitches.push(window.BeatPresets.midiToFreq(midi));
        }

        const rootMidi = window.BeatExporters.freqToMidi(step16Pitches[0] || 261.63);
        const rootName = this.NOTE_NAMES[((rootMidi % 12) + 12) % 12];
        return { bpm, key: `${rootName} Minor`, rootName, step16Low, step16Pitches };
    }

    togglePlayOriginalAudio() {
        if (!this.uploadedAudioBuffer) { this.showToast('Upload an MP3/WAV file first.'); return; }
        this.initAudioContext();
        if (this.isPlayingOriginalAudio) this.stopOriginalAudio(false);
        else this.playOriginalAudio();
    }

    playOriginalAudio() {
        if (!this.uploadedAudioBuffer || !this.audioCtx || !this.masterGraph) return;
        this.stopOriginalAudio(false);
        const src = this.audioCtx.createBufferSource();
        src.buffer = this.uploadedAudioBuffer;
        const gain = this.audioCtx.createGain();
        gain.gain.value = ((100 - this.dnaMorphValue) / 100) * 0.9 + 0.1;
        src.connect(gain);
        gain.connect(this.masterGraph.output);

        const offset = this.originalAudioPauseOffset % this.uploadedAudioBuffer.duration;
        src.start(0, offset);
        this.originalAudioSource = src;
        this.originalAudioGain = gain; // FIXED: saved so DNA Morph crossfade works!
        this.originalAudioStartTime = this.audioCtx.currentTime - offset;
        this.isPlayingOriginalAudio = true;

        src.onended = () => { if (this.isPlayingOriginalAudio) this.stopOriginalAudio(true); };
        const btn = document.getElementById('btn-play-original-audio');
        if (btn) btn.innerHTML = '<i class="fa-solid fa-pause"></i> PAUSE MP3';
    }

    stopOriginalAudio(resetOffset = false) {
        if (this.originalAudioSource) {
            try { this.originalAudioSource.stop(); } catch (e) {}
            this.originalAudioSource = null;
        }
        this.originalAudioGain = null;
        if (resetOffset) this.originalAudioPauseOffset = 0;
        else if (this.audioCtx && this.isPlayingOriginalAudio) {
            this.originalAudioPauseOffset = this.audioCtx.currentTime - this.originalAudioStartTime;
        }
        this.isPlayingOriginalAudio = false;
        const btn = document.getElementById('btn-play-original-audio');
        if (btn) btn.innerHTML = '<i class="fa-solid fa-play"></i> PLAY MP3';
    }

    drawAudioWaveform() {
        const canvas = document.getElementById('audio-waveform-canvas');
        if (!canvas || !this.uploadedAudioBuffer) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.width = canvas.clientWidth || 320;
        const h = canvas.height = canvas.clientHeight || 55;
        ctx.fillStyle = '#050714'; ctx.fillRect(0, 0, w, h);
        const data = this.uploadedAudioBuffer.getChannelData(0);
        const step = Math.ceil(data.length / w);
        const amp = h / 2;
        ctx.strokeStyle = '#00f2fe'; ctx.lineWidth = 1.5; ctx.beginPath();
        for (let i = 0; i < w; i++) {
            let min = 1, max = -1;
            for (let j = 0; j < step; j++) {
                const d = data[i * step + j] || 0;
                if (d < min) min = d; if (d > max) max = d;
            }
            ctx.moveTo(i, (1 + min) * amp);
            ctx.lineTo(i, (1 + max) * amp);
        }
        ctx.stroke();
    }

    remakeSongFromAudio(targetGenre = 'synthwave') {
        if (!this.uploadedAudioStats) { this.showToast('Upload an MP3/WAV file first!'); return; }
        this.initAudioContext();
        const stats = this.uploadedAudioStats;
        const genreMap = { cyberpunk: 'darksynth', club: 'electro_house', cinema: 'cinematic' };
        const gKey = this.GENRES[targetGenre] ? targetGenre : (genreMap[targetGenre] || 'synthwave');

        this.applyGenreModel(gKey, true);
        this.bpm = stats.bpm;
        this.rootKey = stats.rootName || 'C';

        const avgLow = stats.step16Low.reduce((a, b) => a + b, 0) / 16;
        // FIXED: writes extracted pitch & groove DNA to REAL track IDs (lead_high & bass)!
        [1, 2].forEach(pIdx => {
            const tracks = this.patterns[pIdx];
            const kick = tracks.find(t => t.id === 'kick');
            const leadHigh = tracks.find(t => t.id === 'lead_high');
            const bass = tracks.find(t => t.id === 'bass');
            for (let s = 0; s < 16; s++) {
                if (kick) kick.steps[s] = (s === 0 || stats.step16Low[s] > avgLow * 1.12) ? 2 : 0;
                if (leadHigh) {
                    leadHigh.steps[s] = (s % 2 === 0 || stats.step16Low[s] > avgLow * 0.95) ? 1 : 0;
                    if (!leadHigh.stepFreqs) leadHigh.stepFreqs = new Array(16);
                    leadHigh.stepFreqs[s] = stats.step16Pitches[s] || 392;
                }
                if (bass) {
                    bass.steps[s] = (s % 4 === 0 || (kick && kick.steps[s])) ? 1 : 0;
                    if (!bass.stepFreqs) bass.stepFreqs = new Array(16);
                    bass.stepFreqs[s] = Math.max(41, (stats.step16Pitches[s] || 220) / 4);
                }
            }
        });

        this.syncControlsToState();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderSmartChordPads();
        if (!this.isPlaying) this.play();
        this.showToast(`✨ Audio Remade as ${this.GENRES[gKey].name} (${stats.bpm} BPM • ${stats.key})!`);
    }

    createAudioSampleSlices() {
        if (!this.uploadedAudioBuffer) return;
        const dur = this.uploadedAudioBuffer.duration;
        this.sampleSlices = [
            { start: 0, length: 1.1 },
            { start: Math.max(0, dur * 0.25), length: 1.1 },
            { start: Math.max(0, dur * 0.50), length: 1.3 },
            { start: Math.max(0, dur * 0.75), length: 1.1 }
        ];
    }

    triggerAudioSampleSlice(index) {
        this.initAudioContext();
        if (!this.audioCtx || !this.masterGraph) return;
        const now = this.audioCtx.currentTime;
        const pad = document.getElementById('sampler-pad-' + (index + 1));
        if (pad) { pad.classList.add('flash'); setTimeout(() => pad.classList.remove('flash'), 200); }

        if (this.uploadedAudioBuffer && this.sampleSlices[index]) {
            const slice = this.sampleSlices[index];
            const src = this.audioCtx.createBufferSource();
            src.buffer = this.uploadedAudioBuffer;
            const g = this.audioCtx.createGain();
            g.gain.setValueAtTime(0.95, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + slice.length);
            src.connect(g); g.connect(this.masterGraph.fxBus);
            src.start(now, slice.start, slice.length);
            return;
        }

        // Musical synthesized pads (ZERO speech / robot voices!)
        const chords = window.BeatPresets.buildSmartChords(this.rootKey, this.scaleType);
        if (index === 0) this.synthEngine.playImpactSFX(this.audioCtx, this.masterGraph.fxBus, now, 0.9);
        else if (index === 1) this.triggerChordPad(chords[0]);
        else if (index === 2) this.synthEngine.playLaserSFX(this.audioCtx, this.masterGraph.fxBus, now, 0.85);
        else this.triggerChordPad(chords[5] || chords[2]);
    }

    applyDnaMorph(value) {
        this.dnaMorphValue = Math.max(0, Math.min(100, value));
        const valEl = document.getElementById('dna-morph-val');
        if (valEl) {
            if (this.dnaMorphValue < 35) valEl.textContent = `${this.dnaMorphValue}% MP3 Focus`;
            else if (this.dnaMorphValue > 65) valEl.textContent = `${this.dnaMorphValue}% Cyber Synth`;
            else valEl.textContent = `${this.dnaMorphValue}% Hybrid Mix`;
        }
        const norm = this.dnaMorphValue / 100;
        if (this.originalAudioGain && this.audioCtx) {
            this.originalAudioGain.gain.setTargetAtTime((1 - norm) * 0.95, this.audioCtx.currentTime, 0.03);
        }
        if (this.masterGraph && this.audioCtx) {
            this.masterGraph.mixBus.gain.setTargetAtTime(0.25 + norm * 0.7, this.audioCtx.currentTime, 0.03);
        }
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🥁 TAP TEMPO (DEDICATED BUTTON ONLY — SPACEBAR IS NOW PLAY/PAUSE!)
    // ══════════════════════════════════════════════════════════════════════

    recordTapTempo() {
        this.initAudioContext();
        const now = Date.now();
        if (this.tapHistory.length > 0 && now - this.tapHistory[this.tapHistory.length - 1] > 2200) {
            this.tapHistory = [];
        }
        this.tapHistory.push(now);
        if (this.audioCtx && this.masterGraph) {
            this.synthEngine.playHiHat(this.audioCtx, this.masterGraph.drumBus, this.audioCtx.currentTime, 0.7, false);
        }
        if (this.tapHistory.length >= 2) {
            let sum = 0;
            for (let i = 1; i < this.tapHistory.length; i++) sum += this.tapHistory[i] - this.tapHistory[i - 1];
            const bpm = Math.min(180, Math.max(70, Math.round(60000 / (sum / (this.tapHistory.length - 1)))));
            this.bpm = bpm;
            this.syncControlsToState();
            this.updateAudioGraphParams();
            if (this.tapHistory.length >= 5) this.tapHistory.shift();
        }
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🌊 SPECTRUM & 3D CYBER TUNNEL VISUALIZER
    // ══════════════════════════════════════════════════════════════════════

    initVisualizer() {
        if (this.isVisualizing) return;
        this.visualizerCanvas = document.getElementById('beat-visualizer-canvas');
        if (!this.visualizerCanvas) return;
        this.visualizerCtx = this.visualizerCanvas.getContext('2d');
        this.isVisualizing = true;
        this.drawVisualizer();
    }

    drawVisualizer() {
        if (!this.isVisualizing || !this.visualizerCanvas || !this.visualizerCtx) return;
        requestAnimationFrame(() => this.drawVisualizer());

        const canvas = this.visualizerCanvas;
        const ctx = this.visualizerCtx;
        const w = canvas.width = canvas.clientWidth || 600;
        const h = canvas.height = canvas.clientHeight || 68;
        ctx.fillStyle = '#050714';
        ctx.fillRect(0, 0, w, h);
        if (!this.analyser) return;

        const len = this.analyser.frequencyBinCount;
        const freqData = new Uint8Array(len);
        const timeData = new Uint8Array(len);
        this.analyser.getByteFrequencyData(freqData);
        this.analyser.getByteTimeDomainData(timeData);

        if (this.is3DViz) {
            this.render3DCyberVisualizer(ctx, freqData, w, h);
            return;
        }

        const barW = w / len;
        for (let i = 0; i < len; i++) {
            const bh = (freqData[i] / 255) * (h * 0.88);
            const grad = ctx.createLinearGradient(0, h, 0, h - bh);
            grad.addColorStop(0, '#ff007f');
            grad.addColorStop(0.55, '#00f2fe');
            grad.addColorStop(1, '#ffb703');
            ctx.fillStyle = grad;
            ctx.fillRect(i * barW, h - bh, Math.max(2, barW - 2), bh);
        }

        ctx.lineWidth = 2;
        ctx.strokeStyle = '#00f2fe';
        ctx.beginPath();
        for (let i = 0; i < len; i++) {
            const x = (i / (len - 1)) * w;
            const y = (timeData[i] / 128) * (h / 2);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    render3DCyberVisualizer(ctx, dataArray, w, h) {
        const cx = w / 2, cy = h / 2;
        const bass = (dataArray[0] + dataArray[1] + dataArray[2]) / (3 * 255);
        ctx.strokeStyle = `rgba(0, 242, 254, ${0.25 + bass * 0.5})`;
        ctx.lineWidth = 1;
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2 + Date.now() * 0.0004;
            ctx.beginPath(); ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * w * 0.8, cy + Math.sin(a) * h * 0.9);
            ctx.stroke();
        }
        const rOff = (Date.now() * 0.08) % 80;
        for (let r = rOff; r < w * 0.6; r += 26) {
            ctx.strokeStyle = r % 52 < 26 ? `rgba(255,0,127,${0.3 + bass * 0.6})` : `rgba(0,242,254,${0.3 + bass * 0.6})`;
            ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
        }
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🏛️ CYBER MUSIC VAULT (UPGRADED WITH REAL MULTI-SYNTH PREVIEW!)
    // ══════════════════════════════════════════════════════════════════════

    initMusicVault() {
        document.querySelectorAll('.btn-vault-preview').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.previewVaultSong(parseInt(btn.dataset.vaultId, 10));
            });
        });
        document.querySelectorAll('.btn-vault-load').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.loadVaultSong(parseInt(btn.dataset.vaultId, 10), false);
            });
        });
        document.querySelectorAll('.btn-vault-sync').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.syncVaultSongTo3DIntro(parseInt(btn.dataset.vaultId, 10));
            });
        });
        const btnSave = document.getElementById('btn-save-to-vault');
        if (btnSave) btnSave.addEventListener('click', () => this.saveCurrentSongToVault());
        this.renderUserVaultTracks();
    }

    loadVaultSong(trackId, isUser = false) {
        this.stopVaultPreview();
        let songDef = null;
        if (isUser) {
            try {
                const list = JSON.parse(localStorage.getItem('cyber_music_vault_user') || '[]');
                songDef = list.find(t => t.id === trackId);
            } catch (e) {}
        } else {
            songDef = this.builtInVault.find(t => t.id === trackId);
        }
        if (!songDef || !songDef.patterns) return;

        this.patterns = JSON.parse(JSON.stringify(songDef.patterns));
        this.currentGenre = songDef.genre || 'darksynth';
        this.bpm = songDef.bpm || 128;
        this.drumKit = songDef.drumKit || (this.GENRES[this.currentGenre] ? this.GENRES[this.currentGenre].drumKit : 'cyber_808');
        this.filterCutoff = songDef.filterCutoff || 4000;
        this.swing = songDef.swing || 0;
        this.sidechainAmount = songDef.sidechain !== undefined ? songDef.sidechain : 0.55;
        this.reverbWet = songDef.reverbWet !== undefined ? songDef.reverbWet : 0.28;
        this.delayWet = songDef.delayWet !== undefined ? songDef.delayWet : 0.16;
        this.rootKey = songDef.rootKey || 'C';
        this.scaleType = songDef.scaleType || 'minor';
        this.masteringProfile = songDef.masteringProfile === 'scifi' ? 'imax' : (songDef.masteringProfile || 'radio');
        this.arrangement = songDef.arrangement ? [...songDef.arrangement] : [0, 1, 2, 3];
        this.currentPatternIndex = 0;
        this.currentArrangeIndex = 0;
        this.playMode = 'song';

        if (this.masterGraph) {
            this.synthEngine.applyMasteringProfile(this.masterGraph, this.masteringProfile);
            this.updateAudioGraphParams();
        }

        // FIXED: uses syncControlsToState with real slider IDs!
        this.syncControlsToState();
        this.renderArrangementTimeline();
        this.renderGrid();
        this.renderPianoRoll();
        this.renderSmartChordPads();
        this.showToast(`⚡ Loaded "${songDef.title}" (${this.bpm} BPM • ${this.rootKey} ${this.scaleType})!`);
    }

    previewVaultSong(trackId) {
        if (this.activePreviewTrackId === trackId) { this.stopVaultPreview(); return; }
        this.stopVaultPreview();
        const def = this.builtInVault.find(t => t.id === trackId);
        if (!def) return;

        this.initAudioContext();
        if (!this.audioCtx) return;

        this.activePreviewTrackId = trackId;
        const card = document.querySelector(`[data-vault-id="${trackId}"]`);
        if (card) card.classList.add('vault-playing');
        const btn = document.querySelector(`.btn-vault-preview[data-vault-id="${trackId}"]`);
        if (btn) {
            btn.classList.add('playing');
            btn.innerHTML = '<i class="fa-solid fa-square"></i> STOP';
        }

        // Preview uses the REAL Pro Multi-Synth Engine!
        this.vaultPreviewGraph = this.synthEngine.createAudioGraph(this.audioCtx, {
            filterCutoff: def.filterCutoff || 4500,
            reverbWet: def.reverbWet || 0.25,
            delayWet: def.delayWet || 0.15,
            bpm: def.bpm || 128,
            masteringProfile: def.masteringProfile || 'radio'
        });
        this.vaultPreviewGraph.output.connect(this.analyser || this.audioCtx.destination);

        const dropPattern = def.patterns[2];
        const stepDur = (60 / def.bpm) / 4;
        const startT = this.audioCtx.currentTime + 0.05;

        for (let s = 0; s < 32; s++) {
            const stepIdx = s % 16;
            const t = startT + s * stepDur;
            dropPattern.forEach(tr => {
                if (tr.steps[stepIdx]) {
                    this.synthEngine.playTrackStep(this.vaultPreviewGraph, tr, t, stepIdx, {
                        drumKit: def.drumKit,
                        sidechain: def.sidechain || 0.5,
                        bpm: def.bpm,
                        velocity: tr.steps[stepIdx] === 2 ? 1.25 : 0.92
                    });
                }
            });
        }

        const stopTid = setTimeout(() => {
            if (this.activePreviewTrackId === trackId) this.stopVaultPreview();
        }, 32 * stepDur * 1000 + 400);
        this.vaultPreviewTimers.push(stopTid);
    }

    stopVaultPreview() {
        this.vaultPreviewTimers.forEach(id => clearTimeout(id));
        this.vaultPreviewTimers = [];
        if (this.vaultPreviewGraph && this.audioCtx) {
            try {
                this.vaultPreviewGraph.masterGain.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.08);
                const g = this.vaultPreviewGraph;
                setTimeout(() => { try { g.output.disconnect(); } catch (e) {} }, 120);
            } catch (e) {}
            this.vaultPreviewGraph = null;
        }
        document.querySelectorAll('.vault-track-card').forEach(c => c.classList.remove('vault-playing'));
        document.querySelectorAll('.btn-vault-preview').forEach(b => {
            b.classList.remove('playing');
            b.innerHTML = `<i class="fa-solid fa-play"></i> <span>${window.I18N ? window.I18N.t('btn_preview_vault_song') : '▶ PREVIEW'}</span>`;
        });
        this.activePreviewTrackId = null;
    }

    saveCurrentSongToVault() {
        const defaultTitle = 'Cyber Hit #' + Math.floor(100 + Math.random() * 900);
        const promptMsg = window.I18N ? window.I18N.t('prompt_enter_track_title') : 'Enter title for your saved song:';
        const userTitle = window.prompt(promptMsg, defaultTitle);
        if (userTitle === null) return;

        const newTrack = {
            id: 'user_' + Date.now(),
            title: userTitle.trim() || defaultTitle,
            genre: this.currentGenre,
            bpm: this.bpm,
            drumKit: this.drumKit,
            rootKey: this.rootKey,
            scaleType: this.scaleType,
            filterCutoff: this.filterCutoff,
            swing: this.swing,
            sidechain: this.sidechainAmount,
            reverbWet: this.reverbWet,
            delayWet: this.delayWet,
            masteringProfile: this.masteringProfile,
            arrangement: [...this.arrangement],
            patterns: JSON.parse(JSON.stringify(this.patterns)),
            createdAt: new Date().toISOString()
        };

        let userTracks = [];
        try { userTracks = JSON.parse(localStorage.getItem('cyber_music_vault_user') || '[]'); } catch (e) {}
        userTracks.unshift(newTrack);
        try { localStorage.setItem('cyber_music_vault_user', JSON.stringify(userTracks)); } catch (e) {}
        this.renderUserVaultTracks();
        this.showToast('💾 Saved track to your personal Cyber Music Vault!');
    }

    renderUserVaultTracks() {
        const container = document.getElementById('user-vault-grid');
        if (!container) return;
        let userTracks = [];
        try { userTracks = JSON.parse(localStorage.getItem('cyber_music_vault_user') || '[]'); } catch (e) {}
        container.innerHTML = '';

        if (!userTracks.length) {
            const div = document.createElement('div');
            div.className = 'vault-empty-notice';
            div.textContent = window.I18N ? window.I18N.t('vault_empty_user') : 'No custom saved tracks yet. Compose a song and click Save to Vault!';
            container.appendChild(div);
            return;
        }

        userTracks.forEach((tr, idx) => {
            const card = document.createElement('div');
            card.className = 'vault-track-card';
            const num = 'U' + String(idx + 1).padStart(2, '0');
            card.innerHTML = `
                <div class="vault-card-header">
                    <div class="vault-track-num" style="color:var(--accent-gold); border-color:var(--accent-gold);">${num}</div>
                    <div class="vault-track-info">
                        <h4>${(tr.title || 'Untitled').replace(/</g, '&lt;')}</h4>
                        <div class="vault-badges-row">
                            <span class="vault-badge badge-genre">💾 ${(tr.genre || 'custom').toUpperCase()}</span>
                            <span class="vault-badge badge-bpm">${tr.bpm || 128} BPM</span>
                            <span class="vault-badge badge-key">${tr.rootKey || 'C'} ${(tr.scaleType || 'minor').toUpperCase()}</span>
                        </div>
                    </div>
                </div>
                <p class="vault-track-desc">Saved ${new Date(tr.createdAt || Date.now()).toLocaleDateString()} • ${(tr.arrangement || [0,1,2,3]).length} Sections</p>
                <div class="vault-actions-row">
                    <button type="button" class="action-btn-glow btn-user-vault-load" style="background:linear-gradient(135deg, #00f260, #0575e6); color:#050714; font-weight:800;">
                        <i class="fa-solid fa-bolt"></i> LOAD TO STUDIO
                    </button>
                    <button type="button" class="action-btn-glow btn-vault-delete btn-user-vault-delete" title="Delete">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
            card.querySelector('.btn-user-vault-load').addEventListener('click', () => this.loadVaultSong(tr.id, true));
            card.querySelector('.btn-user-vault-delete').addEventListener('click', () => this.deleteUserVaultSong(tr.id));
            container.appendChild(card);
        });
    }

    deleteUserVaultSong(trackId) {
        let list = [];
        try { list = JSON.parse(localStorage.getItem('cyber_music_vault_user') || '[]'); } catch (e) {}
        list = list.filter(t => t.id !== trackId);
        try { localStorage.setItem('cyber_music_vault_user', JSON.stringify(list)); } catch (e) {}
        this.renderUserVaultTracks();
        this.showToast('🗑️ Track removed from personal vault.');
    }

    syncVaultSongTo3DIntro(trackId) {
        this.loadVaultSong(trackId, false);
        const def = this.builtInVault.find(t => t.id === trackId);
        if (def && def.arenaSync && window.introEngine) {
            const s = def.arenaSync;
            const pSel = document.getElementById('intro-select-preset');
            if (pSel && s.preset) { pSel.value = s.preset; window.introEngine.currentPreset = s.preset; if (window.introEngine.buildScene) window.introEngine.buildScene(); }
            const hSel = document.getElementById('robot-select-host');
            if (hSel && s.robotHost) { hSel.value = s.robotHost; if (window.introEngine.setRobotHostMode) window.introEngine.setRobotHostMode(s.robotHost); }
            const cSel = document.getElementById('intro-select-cataclysm');
            if (cSel && s.cataclysm) { cSel.value = s.cataclysm; if (window.introEngine.setCataclysm) window.introEngine.setCataclysm(s.cataclysm); }
        }
        const tabIntro = document.querySelector('[data-tab="intro"]');
        if (tabIntro) tabIntro.click();
        this.showToast('🎬 Music theme synchronized with 3D Arena!');
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🎛️ UI WORKSPACE TABS, CONTROL SYNC & DOM BINDINGS
    // ══════════════════════════════════════════════════════════════════════

    switchWorkspaceTab(tabName) {
        document.querySelectorAll('.beat-ws-tab').forEach(b => b.classList.toggle('active', b.dataset.ws === tabName));
        document.querySelectorAll('.beat-ws-panel').forEach(p => p.classList.toggle('active', p.id === 'beat-ws-' + tabName));
        if (tabName === 'morph') setTimeout(() => this.drawMoodMorphPad(), 40);
        if (tabName === 'dj') setTimeout(() => { this.drawVinyl(); this.drawKaossPad(); }, 40);
        if (tabName === 'piano') { this.renderPianoRoll(); this.renderSmartChordPads(); }
    }

    syncControlsToState() {
        const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
        const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

        setVal('beat-select-genre', this.currentGenre);
        setVal('beat-select-drumkit', this.drumKit);
        setVal('beat-select-root', this.rootKey);
        setVal('beat-select-scale', this.scaleType);
        setVal('beat-select-play-mode', this.playMode);
        setVal('beat-select-mastering', this.masteringProfile);

        setVal('beat-bpm-slider', this.bpm);
        setTxt('beat-bpm-val', this.bpm);
        setVal('beat-filter-slider', Math.min(12000, this.filterCutoff));
        setTxt('beat-filter-val', Math.round(this.filterCutoff) + ' Hz');
        setVal('beat-swing-slider', this.swing);
        setTxt('beat-swing-val', this.swing + '%');
        setVal('beat-sidechain-slider', Math.round(this.sidechainAmount * 100));
        setTxt('beat-sidechain-val', Math.round(this.sidechainAmount * 100) + '%');
        setVal('beat-reverb-slider', Math.round(this.reverbWet * 100));
        setTxt('beat-reverb-val', Math.round(this.reverbWet * 100) + '%');
        setVal('beat-delay-slider', Math.round(this.delayWet * 100));
        setTxt('beat-delay-val', Math.round(this.delayWet * 100) + '%');
        this._syncPatternTabsUI();
    }

    clearGrid() {
        this.activeTracks.forEach(tr => tr.steps.fill(0));
        this.renderGrid();
        this.renderPianoRoll();
        this.showToast('🗑️ Active pattern cleared.');
    }

    showToast(msg) {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            if (document.body) document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = 'toast-msg';
        toast.textContent = msg;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-16px)';
            toast.style.transition = 'all 0.28s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    setupDOMBindings() {
        const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };

        // Release mouse painting globally for Piano Roll
        window.addEventListener('mouseup', () => { this._isPianoPainting = false; });

        // Workspace Sub-Tabs
        document.querySelectorAll('.beat-ws-tab').forEach(btn => {
            btn.addEventListener('click', () => this.switchWorkspaceTab(btn.dataset.ws));
        });

        // Pattern Tabs & Song Arrangement Adders
        document.querySelectorAll('.pattern-tab[data-pattern]').forEach(tab => {
            tab.addEventListener('click', () => this.selectPattern(parseInt(tab.dataset.pattern, 10)));
        });
        document.querySelectorAll('.btn-add-arrange').forEach(btn => {
            btn.addEventListener('click', () => this.addArrangementBlock(parseInt(btn.dataset.addPattern, 10)));
        });
        on('beat-select-play-mode', 'change', (e) => { this.playMode = e.target.value; this.patternLoopCount = 0; });

        // Transport & Core Actions
        on('btn-beat-play', 'click', () => this.togglePlay());
        on('btn-beat-clear', 'click', () => this.clearGrid());
        on('btn-beat-tap', 'click', () => this.recordTapTempo());

        // Pro Exporters (WAV, Stems, MIDI, 9:16 Video Reel)
        on('btn-beat-export', 'click', () => window.BeatExporters.exportFullSongWAV(this));
        on('btn-beat-export-stems', 'click', () => window.BeatExporters.exportStemsWAV(this));
        on('btn-beat-export-midi', 'click', () => window.BeatExporters.exportMIDI(this));
        on('btn-beat-export-reel', 'click', () => window.BeatExporters.exportMusicReel9x16(this));

        // Genre, Drum Kit, Scale, Key & Chords (ALL FIXED!)
        on('beat-select-genre', 'change', (e) => this.applyGenreModel(e.target.value, true));
        on('beat-select-drumkit', 'change', (e) => {
            this.drumKit = e.target.value;
            this.initAudioContext();
            const kick = this.activeTracks.find(t => t.id === 'kick');
            if (kick && this.masterGraph) this.synthEngine.playTrackStep(this.masterGraph, kick, this.audioCtx.currentTime, 0, { drumKit: this.drumKit, bpm: this.bpm });
            this.showToast('🥁 Drum Kit: ' + (this.synthEngine.getDrumKits()[this.drumKit]?.label || this.drumKit));
        });
        on('beat-select-root', 'change', (e) => {
            this.rootKey = e.target.value;
            this.renderPianoRoll();
            this.renderSmartChordPads();
        });
        on('beat-select-scale', 'change', (e) => {
            this.scaleType = e.target.value;
            this.renderPianoRoll();
            this.renderSmartChordPads();
        });
        on('beat-select-chord', 'change', (e) => { if (e.target.value !== 'none') this.applyChordProgression(e.target.value); });
        on('btn-apply-chord', 'click', () => {
            const sel = document.getElementById('beat-select-chord');
            this.applyChordProgression(sel && sel.value !== 'none' ? sel.value : 'dark_cyber');
        });

        // Studio Sliders
        on('beat-bpm-slider', 'input', (e) => {
            this.bpm = parseInt(e.target.value, 10);
            const el = document.getElementById('beat-bpm-val');
            if (el) el.textContent = this.bpm;
            this.updateAudioGraphParams();
        });
        on('beat-filter-slider', 'input', (e) => {
            this.filterCutoff = parseInt(e.target.value, 10);
            const el = document.getElementById('beat-filter-val');
            if (el) el.textContent = this.filterCutoff + ' Hz';
            this.updateAudioGraphParams();
        });
        on('beat-swing-slider', 'input', (e) => {
            this.swing = parseInt(e.target.value, 10);
            const el = document.getElementById('beat-swing-val');
            if (el) el.textContent = this.swing + '%';
        });
        on('beat-sidechain-slider', 'input', (e) => {
            this.sidechainAmount = parseInt(e.target.value, 10) / 100;
            const el = document.getElementById('beat-sidechain-val');
            if (el) el.textContent = e.target.value + '%';
        });
        on('beat-reverb-slider', 'input', (e) => {
            this.reverbWet = parseInt(e.target.value, 10) / 100;
            const el = document.getElementById('beat-reverb-val');
            if (el) el.textContent = e.target.value + '%';
            this.updateAudioGraphParams();
        });
        on('beat-delay-slider', 'input', (e) => {
            this.delayWet = parseInt(e.target.value, 10) / 100;
            const el = document.getElementById('beat-delay-val');
            if (el) el.textContent = e.target.value + '%';
            this.updateAudioGraphParams();
        });
        on('beat-select-mastering', 'change', (e) => this.applyMasteringProfile(e.target.value));
        on('toggle-8d-audio', 'click', () => this.toggle8DAudio());

        // Unified AI Co-Producer Bar (Zero Redundant Duplicates!)
        on('btn-beat-hit-song', 'click', () => this.generateCompleteHitSong());
        on('btn-ai-roll-melody', 'click', () => this.rollUniqueMelody());
        on('btn-beat-evolve', 'click', () => this.evolveBeatPattern());
        on('btn-ai-buildup', 'click', () => this.generateBuildupAndDrop());
        on('btn-beat-remix', 'click', () => {
            const sel = document.getElementById('beat-select-remix');
            this.instantRemixGenre(sel ? sel.value : 'phonk');
        });
        const inputPrompt = document.getElementById('ai-prompt-input');
        on('btn-ai-prompt-compose', 'click', () => {
            const txt = inputPrompt ? inputPrompt.value.trim() : '';
            if (txt) this.composeFromTextPrompt(txt);
            else this.generateCompleteHitSong();
        });
        if (inputPrompt) {
            inputPrompt.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const txt = inputPrompt.value.trim();
                    if (txt) this.composeFromTextPrompt(txt);
                }
            });
        }
        document.querySelectorAll('.prompt-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const txt = chip.getAttribute('data-prompt');
                if (inputPrompt) inputPrompt.value = txt;
                this.composeFromTextPrompt(txt);
            });
        });

        // Piano Roll Controls & Live Rec
        on('piano-roll-track-select', 'change', (e) => {
            this.activePianoTrackId = e.target.value;
            this.renderPianoRoll();
        });
        on('toggle-scale-lock-only', 'change', (e) => {
            this.pianoScaleLockOnly = e.target.checked;
            this.renderPianoRoll();
        });
        on('btn-pr-clear-track', 'click', () => {
            const tr = this.activeTracks.find(t => t.id === this.activePianoTrackId);
            if (tr) { tr.steps.fill(0); this.renderPianoRoll(); this.renderGrid(); }
        });
        on('btn-pr-auto-melody', 'click', () => this.rollUniqueMelody());
        on('btn-piano-live-rec', 'click', (e) => {
            this.isLiveRecording = !this.isLiveRecording;
            const btn = document.getElementById('btn-piano-live-rec');
            if (btn) btn.classList.toggle('recording', this.isLiveRecording);
            if (this.isLiveRecording && !this.isPlaying) this.play();
            this.showToast(this.isLiveRecording ? '🔴 LIVE REC ARMED — Play keys or chord pads to record!' : '⏹ Live Rec Disarmed.');
        });
        document.querySelectorAll('.piano-mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.piano-mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.pianoMode = btn.dataset.mode || 'single';
            });
        });

        // Visualizer 3D Toggle
        on('btn-toggle-3d-viz', 'click', () => {
            this.is3DViz = !this.is3DViz;
            const b = document.getElementById('btn-toggle-3d-viz');
            if (b) b.classList.toggle('active', this.is3DViz);
        });

        // DJ FX Pads & Stems
        document.querySelectorAll('.dj-fx-pad').forEach(pad => {
            pad.addEventListener('click', () => {
                const fx = pad.dataset.fx;
                if (fx !== 'crush') {
                    pad.classList.add('active');
                    setTimeout(() => pad.classList.remove('active'), 450);
                }
                this.triggerDJFX(fx);
            });
        });
        on('btn-dj-reverse', 'click', () => this.toggleReverse());
        on('btn-dj-dubdelay', 'click', () => this.toggleDubDelay());
        ['drums', 'bass', 'melody', 'fx'].forEach(st => {
            on('btn-stem-' + st, 'click', () => this.toggleStem(st));
        });

        // Repaired Audio Lab Bindings
        const dropzone = document.getElementById('audio-dropzone');
        const fileInput = document.getElementById('audio-file-input');
        if (dropzone && fileInput) {
            dropzone.addEventListener('click', () => fileInput.click());
            dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
            dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
            dropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
                if (e.dataTransfer.files && e.dataTransfer.files[0]) this.loadAndAnalyzeAudioFile(e.dataTransfer.files[0]);
            });
            fileInput.addEventListener('change', (e) => {
                if (e.target.files && e.target.files[0]) this.loadAndAnalyzeAudioFile(e.target.files[0]);
            });
        }
        on('btn-play-original-audio', 'click', () => this.togglePlayOriginalAudio());
        on('btn-ai-remake-audio', 'click', () => {
            const sel = document.getElementById('audio-select-remake-genre');
            this.remakeSongFromAudio(sel ? sel.value : 'synthwave');
        });
        for (let i = 0; i < 4; i++) {
            on('sampler-pad-' + (i + 1), 'click', () => this.triggerAudioSampleSlice(i));
        }
        on('slider-dna-morph', 'input', (e) => this.applyDnaMorph(parseInt(e.target.value, 10)));

        // Safe, Scoped Keyboard Shortcuts (NEVER fire inside text inputs or other tabs!)
        window.addEventListener('keydown', (e) => {
            const beatSec = document.getElementById('module-beat');
            if (!beatSec || !beatSec.classList.contains('active')) return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable) return;

            if (e.code === 'Space') {
                e.preventDefault();
                this.togglePlay();
                return;
            }
            if (['1', '2', '3', '4'].includes(e.key)) {
                this.triggerAudioSampleSlice(parseInt(e.key, 10) - 1);
                return;
            }
            const k = e.key.toUpperCase();
            const found = this.keyboardNotes.find(n => n.key === k);
            if (found && !e.repeat) {
                const btn = document.querySelector(`.piano-key[data-note="${found.note}"]`);
                this.triggerLiveKeyboardNote(found.midi, btn);
            }
        });

        // Init Interactive Canvases
        setTimeout(() => {
            this.initMoodMorphPad();
            this.initScratchWheel();
            this.initKaossPad();
        }, 120);
    }
}

window.BeatMaker = BeatMakerEngine;
