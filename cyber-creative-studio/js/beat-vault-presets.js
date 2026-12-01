/**
 * 🎼 CYBER BEAT MUSIC THEORY, 12 GENRE PROFILES & CLEAN MASTER VAULT (v4.0)
 * 100% Pure Instrumental Music — Zero robotic speech/vocoder dependencies.
 */
(function (global) {
    'use strict';

    const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

    const SCALES = {
        minor: { name: 'Natural Minor (Aeolian)', intervals: [0, 2, 3, 5, 7, 8, 10] },
        major: { name: 'Major (Uplifting)', intervals: [0, 2, 4, 5, 7, 9, 11] },
        dorian: { name: 'Dorian (Sci-Fi Groove)', intervals: [0, 2, 3, 5, 7, 9, 10] },
        phrygian: { name: 'Phrygian (Dark Cyber)', intervals: [0, 1, 3, 5, 7, 8, 10] },
        pentatonic: { name: 'Minor Pentatonic (Hook)', intervals: [0, 3, 5, 7, 10] },
        harmonic_minor: { name: 'Harmonic Minor (Dramatic)', intervals: [0, 2, 3, 5, 7, 8, 11] },
        japanese: { name: 'Japanese Hirajoshi (Koto)', intervals: [0, 2, 3, 7, 8] }
    };

    function midiToFreq(midi) {
        return Math.round(440 * Math.pow(2, (midi - 69) / 12) * 100) / 100;
    }

    function midiToName(midi) {
        const name = NOTE_NAMES[((midi % 12) + 12) % 12];
        const oct = Math.floor(midi / 12) - 1;
        return name + oct;
    }

    function getScaleMidiNotes(rootName = 'C', scaleType = 'minor', startOctave = 2, octaves = 4) {
        const rootIdx = Math.max(0, NOTE_NAMES.indexOf(rootName));
        const intervals = (SCALES[scaleType] || SCALES.minor).intervals;
        const result = [];
        for (let o = 0; o < octaves; o++) {
            const baseMidi = (startOctave + o + 1) * 12 + rootIdx;
            intervals.forEach(semi => result.push(baseMidi + semi));
        }
        return result;
    }

    function isMidiInScale(midi, rootName = 'C', scaleType = 'minor') {
        const rootIdx = Math.max(0, NOTE_NAMES.indexOf(rootName));
        const intervals = (SCALES[scaleType] || SCALES.minor).intervals;
        const rel = ((midi - rootIdx) % 12 + 12) % 12;
        return intervals.includes(rel);
    }

    /**
     * Build 8 playable diatonic chord pads for any Root + Scale (impossible to play wrong notes!).
     */
    function buildSmartChords(rootName = 'C', scaleType = 'minor') {
        const scale = getScaleMidiNotes(rootName, scaleType, 3, 3);
        const degCount = (SCALES[scaleType] || SCALES.minor).intervals.length;
        const romanMinor = ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII', 'i sus4'];
        const romanMajor = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°', 'I sus4'];
        const romans = scaleType === 'major' ? romanMajor : romanMinor;

        const chords = [];
        for (let i = 0; i < 7; i++) {
            const d = i % degCount;
            const n1 = scale[d];
            const n2 = scale[d + 2] || (n1 + 3);
            const n3 = scale[d + 4] || (n1 + 7);
            const rootNoteName = NOTE_NAMES[((n1 % 12) + 12) % 12];
            const thirdGap = n2 - n1;
            const suffix = thirdGap === 4 ? '' : (n3 - n1 === 6 ? 'dim' : 'm');
            chords.push({
                label: rootNoteName + suffix,
                roman: romans[i] || String(i + 1),
                midi: [n1, n2, n3],
                bassMidi: n1 - 12,
                freqs: [midiToFreq(n1), midiToFreq(n2), midiToFreq(n3)],
                bassFreq: midiToFreq(n1 - 12)
            });
        }
        // Pad 8: Rich Suspended / 7th tension chord on tonic
        const r = scale[0];
        chords.push({
            label: NOTE_NAMES[((r % 12) + 12) % 12] + 'sus4',
            roman: 'sus4',
            midi: [r, r + 5, r + 7, r + 12],
            bassMidi: r - 12,
            freqs: [midiToFreq(r), midiToFreq(r + 5), midiToFreq(r + 7), midiToFreq(r + 12)],
            bassFreq: midiToFreq(r - 12)
        });
        return chords;
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🌐 12 DISTINCT GENRE SOUND PROFILES (TOTALLY DIFFERENT TIMBRES & GROOVES)
    // ══════════════════════════════════════════════════════════════════════
    const GENRES = {
        darksynth: {
            name: 'Cyberpunk 2077 Darksynth',
            bpm: 134, filter: 3600, filterQ: 1.8, swing: 0, sidechain: 0.65, reverbWet: 0.28, delayWet: 0.16,
            drumKit: 'cyber_808', mastering: 'radio', rootKey: 'C', scaleType: 'phrygian',
            synths: { bass: 'reese_bass', lead_high: 'supersaw', lead_mid: 'acid_303', lead_low: 'warm_pad' },
            progression: [0, 5, 6, 4],
            drums: {
                kick:    [2,0,0,0, 1,0,0,0, 2,0,0,0, 1,0,1,0],
                snare:   [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,0,0],
                hihat_c: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
                hihat_o: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
                clap:    [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        synthwave: {
            name: '80s Synthwave Outrun',
            bpm: 120, filter: 4200, filterQ: 1.2, swing: 4, sidechain: 0.55, reverbWet: 0.42, delayWet: 0.25,
            drumKit: 'retro_80s', mastering: 'tape', rootKey: 'A', scaleType: 'minor',
            synths: { bass: 'reese_bass', lead_high: 'supersaw', lead_mid: 'fm_rhodes', lead_low: 'warm_pad' },
            progression: [0, 5, 2, 6],
            drums: {
                kick:    [2,0,0,0, 1,0,0,0, 2,0,0,0, 1,0,0,0],
                snare:   [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,0,0],
                hihat_c: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                hihat_o: [0,0,1,0, 0,0,0,0, 0,0,1,0, 0,0,1,0],
                clap:    [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        phonk: {
            name: 'Titan Drift Phonk',
            bpm: 142, filter: 4800, filterQ: 1.6, swing: 8, sidechain: 0.72, reverbWet: 0.18, delayWet: 0.10,
            drumKit: 'phonk_trap', mastering: 'club', rootKey: 'D', scaleType: 'phrygian',
            synths: { bass: 'sub_808', lead_high: 'pluck_koto', lead_mid: 'acid_303', lead_low: 'warm_pad' },
            progression: [0, 0, 5, 4],
            drums: {
                kick:    [2,0,0,1, 0,0,2,0, 2,0,0,0, 0,0,1,0],
                snare:   [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,0,0],
                hihat_c: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,2,1],
                hihat_o: [0,0,1,0, 0,0,0,0, 0,0,1,0, 0,0,0,0],
                clap:    [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
                cowbell: [2,0,1,1, 0,2,0,1, 2,0,1,0, 1,2,0,1]
            }
        },
        electro_house: {
            name: 'French Electro House',
            bpm: 126, filter: 5200, filterQ: 2.0, swing: 12, sidechain: 0.82, reverbWet: 0.24, delayWet: 0.18,
            drumKit: 'club_909', mastering: 'club', rootKey: 'F', scaleType: 'dorian',
            synths: { bass: 'acid_303', lead_high: 'supersaw', lead_mid: 'fm_rhodes', lead_low: 'warm_pad' },
            progression: [0, 3, 5, 4],
            drums: {
                kick:    [2,0,0,0, 2,0,0,0, 2,0,0,0, 2,0,0,0],
                snare:   [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                hihat_c: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
                hihat_o: [0,0,2,0, 0,0,2,0, 0,0,2,0, 0,0,2,0],
                clap:    [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        cinematic: {
            name: 'Cinematic Sci-Fi Odyssey',
            bpm: 102, filter: 2800, filterQ: 1.0, swing: 0, sidechain: 0.25, reverbWet: 0.62, delayWet: 0.34,
            drumKit: 'lofi_warm', mastering: 'imax', rootKey: 'D', scaleType: 'dorian',
            synths: { bass: 'reese_bass', lead_high: 'pluck_koto', lead_mid: 'warm_pad', lead_low: 'warm_pad' },
            progression: [0, 5, 2, 6],
            drums: {
                kick:    [2,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,1,0],
                snare:   [0,0,0,0, 0,0,0,0, 0,0,0,0, 2,0,0,0],
                hihat_c: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                hihat_o: [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0],
                clap:    [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        dnb: {
            name: 'Hyper Drum & Bass',
            bpm: 172, filter: 5800, filterQ: 1.7, swing: 0, sidechain: 0.55, reverbWet: 0.24, delayWet: 0.18,
            drumKit: 'club_909', mastering: 'club', rootKey: 'E', scaleType: 'minor',
            synths: { bass: 'reese_bass', lead_high: 'supersaw', lead_mid: 'pluck_koto', lead_low: 'warm_pad' },
            progression: [0, 2, 5, 4],
            drums: {
                kick:    [2,0,0,0, 0,0,0,0, 0,0,2,0, 0,0,0,0],
                snare:   [0,0,0,0, 2,0,0,1, 0,1,0,0, 2,0,0,0],
                hihat_c: [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1],
                hihat_o: [0,0,1,0, 0,0,0,0, 0,0,1,0, 0,0,1,0],
                clap:    [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        techno: {
            name: 'Berghain Cyber Techno',
            bpm: 132, filter: 3200, filterQ: 3.4, swing: 4, sidechain: 0.78, reverbWet: 0.34, delayWet: 0.26,
            drumKit: 'club_909', mastering: 'club', rootKey: 'G', scaleType: 'phrygian',
            synths: { bass: 'acid_303', lead_high: 'acid_303', lead_mid: 'pluck_koto', lead_low: 'warm_pad' },
            progression: [0, 0, 1, 0],
            drums: {
                kick:    [2,0,0,0, 2,0,0,0, 2,0,0,0, 2,0,0,0],
                snare:   [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                hihat_c: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
                hihat_o: [0,0,2,0, 0,0,2,0, 0,0,2,0, 0,0,2,0],
                clap:    [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,0,1],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        lofi: {
            name: 'Cyber Lo-Fi Chillwave',
            bpm: 86, filter: 2200, filterQ: 0.9, swing: 36, sidechain: 0.22, reverbWet: 0.38, delayWet: 0.16,
            drumKit: 'lofi_warm', mastering: 'tape', rootKey: 'F', scaleType: 'major',
            synths: { bass: 'sub_808', lead_high: 'fm_rhodes', lead_mid: 'fm_rhodes', lead_low: 'warm_pad' },
            progression: [1, 4, 0, 5],
            drums: {
                kick:    [2,0,0,0, 0,0,0,1, 0,0,2,0, 0,0,0,0],
                snare:   [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,0,1],
                hihat_c: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                hihat_o: [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,0,0],
                clap:    [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        chiptune: {
            name: 'Retro 8-Bit Arcade',
            bpm: 144, filter: 9500, filterQ: 0.8, swing: 0, sidechain: 0.10, reverbWet: 0.08, delayWet: 0.08,
            drumKit: 'cyber_808', mastering: 'radio', rootKey: 'C', scaleType: 'major',
            synths: { bass: 'chiptune_pulse', lead_high: 'chiptune_pulse', lead_mid: 'chiptune_pulse', lead_low: 'chiptune_pulse' },
            progression: [0, 4, 5, 3],
            drums: {
                kick:    [2,0,0,0, 1,0,0,0, 2,0,0,0, 1,0,0,0],
                snare:   [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,1,0],
                hihat_c: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
                hihat_o: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
                clap:    [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        trap: {
            name: 'Cyber Trap 808',
            bpm: 138, filter: 4200, filterQ: 1.4, swing: 12, sidechain: 0.45, reverbWet: 0.28, delayWet: 0.22,
            drumKit: 'phonk_trap', mastering: 'club', rootKey: 'F#', scaleType: 'harmonic_minor',
            synths: { bass: 'sub_808', lead_high: 'pluck_koto', lead_mid: 'fm_rhodes', lead_low: 'warm_pad' },
            progression: [0, 5, 4, 0],
            drums: {
                kick:    [2,0,0,0, 0,0,1,0, 0,0,2,0, 0,0,0,1],
                snare:   [0,0,0,0, 0,0,0,0, 2,0,0,0, 0,0,0,0],
                hihat_c: [1,1,1,2, 1,1,1,1, 1,1,2,1, 1,1,1,2],
                hihat_o: [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0],
                clap:    [0,0,0,0, 0,0,0,0, 2,0,0,0, 0,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        ambient: {
            name: 'Deep Space Ambient',
            bpm: 74, filter: 2200, filterQ: 0.9, swing: 0, sidechain: 0.05, reverbWet: 0.78, delayWet: 0.48,
            drumKit: 'lofi_warm', mastering: 'imax', rootKey: 'E', scaleType: 'pentatonic',
            synths: { bass: 'warm_pad', lead_high: 'fm_rhodes', lead_mid: 'warm_pad', lead_low: 'warm_pad' },
            progression: [0, 2, 3, 1],
            drums: {
                kick:    [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                snare:   [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                hihat_c: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                hihat_o: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,0],
                clap:    [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        },
        metal: {
            name: 'Mecha Cyber Metal',
            bpm: 152, filter: 6000, filterQ: 2.2, swing: 0, sidechain: 0.35, reverbWet: 0.18, delayWet: 0.10,
            drumKit: 'cyber_808', mastering: 'radio', rootKey: 'E', scaleType: 'phrygian',
            synths: { bass: 'reese_bass', lead_high: 'acid_303', lead_mid: 'supersaw', lead_low: 'reese_bass' },
            progression: [0, 1, 3, 2],
            drums: {
                kick:    [2,1,0,0, 2,1,0,0, 2,1,0,0, 2,1,1,0],
                snare:   [0,0,0,0, 2,0,0,0, 0,0,0,0, 2,0,0,0],
                hihat_c: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                hihat_o: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
                clap:    [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                cowbell: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
            }
        }
    };

    /**
     * Procedurally build a rich, musical 4-part arrangement (Intro, Verse, Drop, Outro)
     * with real A-B-A-C phrasing, scale-locked harmony, and genre-authentic drums & timbres.
     */
    function composeGenreArrangement(genreKey, options = {}) {
        const g = GENRES[genreKey] || GENRES.darksynth;
        const rootKey = options.rootKey || g.rootKey;
        const scaleType = options.scaleType || g.scaleType;
        const density = options.density || 'balanced';
        const randomize = options.randomize !== false;

        const scaleBass = getScaleMidiNotes(rootKey, scaleType, 1, 2);
        const scaleMid = getScaleMidiNotes(rootKey, scaleType, 3, 2);
        const scaleLead = getScaleMidiNotes(rootKey, scaleType, 4, 2);
        const degCount = (SCALES[scaleType] || SCALES.minor).intervals.length;

        const progBank = [
            g.progression,
            [0, 5 % degCount, 3 % degCount, 4 % degCount],
            [0, 2 % degCount, 5 % degCount, 6 % degCount],
            [0, 3 % degCount, 4 % degCount, 0],
            [0, 5 % degCount, 6 % degCount, 4 % degCount]
        ];
        const prog = randomize ? progBank[Math.floor(Math.random() * progBank.length)] : g.progression;

        // Build an A-B-A-C rhythmic & melodic motif (4 beats x 4 sixteenths = 16 steps)
        const motifA = [];
        const motifB = [];
        const motifC = [];
        const leadDensity = density === 'sparse' ? 0.35 : (density === 'virtuoso' ? 0.85 : 0.58);

        for (let s = 0; s < 4; s++) {
            const activeA = s === 0 || (Math.random() < leadDensity);
            const activeB = s === 0 || s === 2 || (Math.random() < leadDensity);
            const activeC = (s === 0 || s === 1 || s === 2) && (Math.random() < leadDensity + 0.15);
            motifA.push({ on: activeA ? (s === 0 ? 2 : 1) : 0, offset: [0, 2, 4, 1, 3][Math.floor(Math.random() * 5)] });
            motifB.push({ on: activeB ? 1 : 0, offset: [2, 4, 5, 3, 1][Math.floor(Math.random() * 5)] });
            motifC.push({ on: activeC ? (s === 2 ? 2 : 1) : 0, offset: [4, 2, 1, 0, 5][Math.floor(Math.random() * 5)] });
        }

        const sections = [0, 1, 2, 3].map(pIdx => {
            const isIntro = pIdx === 0;
            const isVerse = pIdx === 1;
            const isDrop = pIdx === 2;
            const isOutro = pIdx === 3;

            const kick = [...g.drums.kick];
            const snare = [...g.drums.snare];
            const hihatC = [...g.drums.hihat_c];
            const hihatO = [...g.drums.hihat_o];
            const cowbell = [...g.drums.cowbell];
            const clap = [...g.drums.clap];

            if (isIntro) {
                for (let i = 0; i < 16; i++) {
                    kick[i] = (i === 0 || i === 8) ? 1 : 0;
                    snare[i] = 0;
                    clap[i] = 0;
                    hihatC[i] = (i % 4 === 2) ? 1 : 0;
                    hihatO[i] = (i === 14) ? 1 : 0;
                    cowbell[i] = g.drums.cowbell[i] && i % 4 === 0 ? 1 : 0;
                }
            } else if (isVerse) {
                if (density === 'sparse') {
                    for (let i = 1; i < 16; i += 2) hihatC[i] = 0;
                }
            } else if (isDrop) {
                // Full energy drop + tasteful variation
                if (randomize && genreKey !== 'ambient' && genreKey !== 'lofi') {
                    snare[15] = Math.random() > 0.45 ? 1 : snare[15];
                    hihatO[14] = 2;
                }
            } else if (isOutro) {
                for (let i = 0; i < 16; i++) {
                    kick[i] = (i === 0 || i === 8) ? 1 : 0;
                    snare[i] = (i === 4) ? 1 : 0;
                    clap[i] = 0;
                    hihatC[i] = (i < 12 && i % 2 === 0) ? 1 : 0;
                    hihatO[i] = 0;
                    cowbell[i] = (i < 8 && g.drums.cowbell[i]) ? 1 : 0;
                }
            }

            // Bass track following 4-bar chord progression
            const bassSteps = new Array(16).fill(0);
            const bassFreqs = new Array(16).fill(midiToFreq(scaleBass[0]));
            for (let m = 0; m < 4; m++) {
                const deg = prog[m] % degCount;
                const rootFreq = midiToFreq(scaleBass[deg] || scaleBass[0]);
                const octFreq = midiToFreq((scaleBass[deg] || scaleBass[0]) + 12);
                for (let s = 0; s < 4; s++) {
                    const idx = m * 4 + s;
                    const useOct = (genreKey === 'synthwave' || genreKey === 'electro_house' || genreKey === 'chiptune') && (s === 2 || s === 3);
                    bassFreqs[idx] = useOct ? octFreq : rootFreq;
                    if (isIntro || isOutro) {
                        bassSteps[idx] = (s === 0) ? 1 : 0;
                    } else if (isDrop) {
                        if (genreKey === 'electro_house') bassSteps[idx] = (s === 1 || s === 2 || s === 3) ? 1 : 0;
                        else if (genreKey === 'trap' || genreKey === 'phonk' || genreKey === 'lofi') bassSteps[idx] = kick[idx] ? 2 : (s === 2 ? 1 : 0);
                        else if (genreKey === 'ambient') bassSteps[idx] = (s === 0) ? 1 : 0;
                        else bassSteps[idx] = (s === 0 ? 2 : (density === 'virtuoso' || s % 2 === 0 ? 1 : 0));
                    } else {
                        bassSteps[idx] = (s === 0 || (s === 2 && genreKey !== 'ambient')) ? 1 : 0;
                    }
                }
            }

            // Lead High using A-B-A-C melodic phrasing
            const leadSteps = new Array(16).fill(0);
            const leadFreqs = new Array(16).fill(midiToFreq(scaleLead[0]));
            const barMotifs = [motifA, motifB, motifA, motifC];
            for (let m = 0; m < 4; m++) {
                const deg = prog[m] % degCount;
                const barM = barMotifs[m];
                for (let s = 0; s < 4; s++) {
                    const idx = m * 4 + s;
                    const noteIdx = Math.min(scaleLead.length - 1, deg + barM[s].offset);
                    leadFreqs[idx] = midiToFreq(scaleLead[noteIdx]);
                    if (isIntro) {
                        leadSteps[idx] = (s === 0 && m % 2 === 0) ? 1 : 0;
                    } else if (isOutro) {
                        leadSteps[idx] = (s === 0 && m < 3) ? 1 : 0;
                    } else if (isVerse) {
                        leadSteps[idx] = (s % 2 === 0 && barM[s].on) ? 1 : 0;
                    } else {
                        leadSteps[idx] = barM[s].on;
                    }
                }
            }

            // Lead Mid / Chords counter-rhythm (3rd / 5th harmony)
            const midSteps = new Array(16).fill(0);
            const midFreqs = new Array(16).fill(midiToFreq(scaleMid[0]));
            for (let m = 0; m < 4; m++) {
                const deg = prog[m] % degCount;
                const thirdFreq = midiToFreq(scaleMid[Math.min(scaleMid.length - 1, deg + 2)]);
                const fifthFreq = midiToFreq(scaleMid[Math.min(scaleMid.length - 1, deg + 4)]);
                for (let s = 0; s < 4; s++) {
                    const idx = m * 4 + s;
                    midFreqs[idx] = (s % 2 === 0) ? thirdFreq : fifthFreq;
                    if (isDrop) midSteps[idx] = (s === 0 || s === 2) ? 1 : 0;
                    else if (isVerse) midSteps[idx] = (s === 0 || (s === 3 && m % 2 === 1)) ? 1 : 0;
                    else if (isIntro) midSteps[idx] = (s === 0) ? 1 : 0;
                }
            }

            // Pad / Lead Low (Lush harmonic bed on beat 1 of each measure)
            const padSteps = new Array(16).fill(0);
            const padFreqs = new Array(16).fill(midiToFreq(scaleMid[0]));
            for (let m = 0; m < 4; m++) {
                const deg = prog[m] % degCount;
                const f = midiToFreq(scaleMid[deg]);
                for (let s = 0; s < 4; s++) {
                    padFreqs[m * 4 + s] = f;
                }
                padSteps[m * 4] = (isOutro && m >= 2) ? 0 : 1;
            }

            const sfxLaser = new Array(16).fill(0);
            const sfxImpact = new Array(16).fill(0);
            if (isIntro) sfxImpact[0] = 1;
            if (isDrop) {
                sfxImpact[0] = 2;
                if (genreKey !== 'lofi' && genreKey !== 'ambient') sfxLaser[12] = 1;
            }
            if (isOutro) sfxLaser[14] = (genreKey !== 'lofi' && genreKey !== 'ambient') ? 1 : 0;

            return [
                { id: 'kick', nameKey: 'inst_kick', icon: '🥁', type: 'drum', volume: 1.0, isMuted: false, isSolo: false, steps: kick },
                { id: 'snare', nameKey: 'inst_snare', icon: '💥', type: 'drum', volume: 0.92, isMuted: false, isSolo: false, steps: snare },
                { id: 'hihat_c', nameKey: 'inst_hihat_c', icon: '🪙', type: 'drum', volume: 0.72, isMuted: false, isSolo: false, steps: hihatC },
                { id: 'hihat_o', nameKey: 'inst_hihat_o', icon: '✨', type: 'drum', volume: 0.68, isMuted: false, isSolo: false, steps: hihatO },
                { id: 'cowbell', nameKey: 'inst_cowbell', icon: '🔔', type: 'drum', volume: 0.85, isMuted: false, isSolo: false, steps: cowbell },
                { id: 'clap', nameKey: 'inst_clap', icon: '👏', type: 'drum', volume: 0.82, isMuted: false, isSolo: false, steps: clap },
                { id: 'bass', nameKey: 'inst_bass', icon: '🎸', type: 'melody', synth: g.synths.bass, volume: 0.95, isMuted: false, isSolo: false, freq: bassFreqs[0], steps: bassSteps, stepFreqs: bassFreqs },
                { id: 'lead_high', nameKey: 'inst_lead_high', icon: '⚡', type: 'melody', synth: g.synths.lead_high, volume: 0.85, isMuted: false, isSolo: false, freq: leadFreqs[0], steps: leadSteps, stepFreqs: leadFreqs },
                { id: 'lead_mid', nameKey: 'inst_lead_mid', icon: '🎹', type: 'melody', synth: g.synths.lead_mid, volume: 0.76, isMuted: false, isSolo: false, freq: midFreqs[0], steps: midSteps, stepFreqs: midFreqs },
                { id: 'lead_low', nameKey: 'inst_lead_low', icon: '🌌', type: 'melody', synth: g.synths.lead_low, volume: 0.74, isMuted: false, isSolo: false, freq: padFreqs[0], steps: padSteps, stepFreqs: padFreqs },
                { id: 'sfx_laser', nameKey: 'inst_sfx_laser', icon: '🔫', type: 'sfx', volume: 0.62, isMuted: false, isSolo: false, steps: sfxLaser },
                { id: 'sfx_impact', nameKey: 'inst_sfx_impact', icon: '☄️', type: 'sfx', volume: 0.88, isMuted: false, isSolo: false, steps: sfxImpact }
            ];
        });

        return {
            genre: genreKey,
            config: g,
            rootKey,
            scaleType,
            progression: prog,
            patterns: sections
        };
    }

    // ══════════════════════════════════════════════════════════════════════
    // 🏛️ 12 CURATED PURE-INSTRUMENTAL MASTER VAULT TRACKS (NO ROBOT SPEECH!)
    // ══════════════════════════════════════════════════════════════════════
    function createBuiltInVault() {
        const defs = [
            { id: 1, title: 'TOKYO GHOST PROTOCOL', genre: 'phonk', bpm: 142, rootKey: 'D', scaleType: 'phrygian', masteringProfile: 'club', arenaSync: { preset: 'cyberpunk', robotHost: 'titan_prime', cataclysm: 'matrixblizzard', primaryColor: '#00f2fe', secondaryColor: '#ff007f' } },
            { id: 2, title: 'CHRONO TITAN AWAKENING', genre: 'darksynth', bpm: 140, rootKey: 'A', scaleType: 'phrygian', masteringProfile: 'radio', arenaSync: { preset: 'titan', robotHost: 'robot3', cataclysm: 'solarflare', primaryColor: '#ffb703', secondaryColor: '#ff007f' } },
            { id: 3, title: 'NEON HORIZON 1984', genre: 'synthwave', bpm: 120, rootKey: 'C', scaleType: 'major', masteringProfile: 'tape', arenaSync: { preset: 'sunset', robotHost: 'robot2', cataclysm: 'none', primaryColor: '#ff007f', secondaryColor: '#00f2fe' } },
            { id: 4, title: 'QUANTUM WARP VORTEX', genre: 'dnb', bpm: 172, rootKey: 'E', scaleType: 'minor', masteringProfile: 'club', arenaSync: { preset: 'hyperspace', robotHost: 'trio', cataclysm: 'blackhole', primaryColor: '#00ff88', secondaryColor: '#00f2fe' } },
            { id: 5, title: 'DAFT CYBER REVOLUTION', genre: 'electro_house', bpm: 126, rootKey: 'F', scaleType: 'dorian', masteringProfile: 'radio', arenaSync: { preset: 'cosmic', robotHost: 'robot1', cataclysm: 'solarflare', primaryColor: '#ffb703', secondaryColor: '#00f2fe' } },
            { id: 6, title: 'DEEP COSMIC ODYSSEY', genre: 'cinematic', bpm: 92, rootKey: 'G', scaleType: 'dorian', masteringProfile: 'imax', arenaSync: { preset: 'cosmic', robotHost: 'duo', cataclysm: 'blackhole', primaryColor: '#7928ca', secondaryColor: '#00f2fe' } },
            { id: 7, title: 'RIO CYBER GHOST', genre: 'phonk', bpm: 138, rootKey: 'A', scaleType: 'minor', masteringProfile: 'club', arenaSync: { preset: 'cyberpunk', robotHost: 'titan_prime', cataclysm: 'matrixblizzard', primaryColor: '#ff007f', secondaryColor: '#00f2fe' } },
            { id: 8, title: 'QUANTUM SINGULARITY', genre: 'cinematic', bpm: 112, rootKey: 'D', scaleType: 'harmonic_minor', masteringProfile: 'imax', arenaSync: { preset: 'cosmic', robotHost: 'trio', cataclysm: 'blackhole', primaryColor: '#ffb703', secondaryColor: '#00f2fe' } },
            { id: 9, title: 'NEURAL OVERRIDE', genre: 'techno', bpm: 100, rootKey: 'E', scaleType: 'phrygian', masteringProfile: 'club', arenaSync: { preset: 'titan', robotHost: 'robot3', cataclysm: 'solarflare', primaryColor: '#00ff88', secondaryColor: '#ff007f' } },
            { id: 10, title: 'SUPERSONIC NIGHT RUN', genre: 'synthwave', bpm: 156, rootKey: 'C', scaleType: 'major', masteringProfile: 'radio', arenaSync: { preset: 'hyperspace', robotHost: 'robot2', cataclysm: 'solarflare', primaryColor: '#00f2fe', secondaryColor: '#ffb703' } },
            { id: 11, title: 'GOTHAM PROTOCOL', genre: 'trap', bpm: 142, rootKey: 'G', scaleType: 'harmonic_minor', masteringProfile: 'club', arenaSync: { preset: 'cyberpunk', robotHost: 'robot3', cataclysm: 'matrixblizzard', primaryColor: '#ff007f', secondaryColor: '#7928ca' } },
            { id: 12, title: 'KATANA OF LIGHT', genre: 'metal', bpm: 130, rootKey: 'D', scaleType: 'japanese', masteringProfile: 'club', arenaSync: { preset: 'titan', robotHost: 'titan_prime', cataclysm: 'solarflare', primaryColor: '#ffb703', secondaryColor: '#00f2fe' } }
        ];

        return defs.map(d => {
            const arranged = composeGenreArrangement(d.genre, {
                rootKey: d.rootKey,
                scaleType: d.scaleType,
                density: d.id === 10 || d.id === 4 ? 'virtuoso' : 'balanced',
                randomize: false
            });
            // Special Koto lead override for Katana of Light
            if (d.id === 12) {
                arranged.patterns.forEach(p => {
                    const lh = p.find(t => t.id === 'lead_high');
                    if (lh) lh.synth = 'pluck_koto';
                });
            }
            return {
                ...d,
                key: `${d.rootKey} ${d.scaleType}`,
                drumKit: arranged.config.drumKit,
                filterCutoff: arranged.config.filter,
                swing: arranged.config.swing,
                sidechain: arranged.config.sidechain,
                reverbWet: arranged.config.reverbWet,
                delayWet: arranged.config.delayWet,
                patterns: arranged.patterns
            };
        });
    }

    global.BeatPresets = {
        NOTE_NAMES,
        SCALES,
        GENRES,
        midiToFreq,
        midiToName,
        getScaleMidiNotes,
        isMidiInScale,
        buildSmartChords,
        composeGenreArrangement,
        createBuiltInVault
    };
})(window);
