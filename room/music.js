// Moonseer · A nocturne for plucked strings, bowed harmonics and paper.
// Every sound is synthesised locally. No context is created until set(true).
(() => {
  'use strict';
  let ctx, room, strings, bow, noise, master, voices;
  let desired = false, scene = 0, phrase = 0, tick, rest, lastClick = -1;
  const random = (a, b) => a + (b - a) * Math.random();
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const frames = [
    [38, 50, 57, 62, 65, 69, 76], // Dm(add9)
    [34, 46, 53, 62, 65, 69, 74],
    [41, 48, 57, 60, 65, 67, 72],
    [36, 48, 55, 62, 64, 67, 74],
    [43, 50, 58, 62, 65, 69, 74],
    [41, 48, 57, 60, 64, 69, 72],
    [38, 45, 53, 60, 62, 65, 69]
  ];
  // Scale, time between phrases and how often to let the high strings speak.
  const score = [
    [[0,1,2,3], 7.1,.56], [[5,1,2,3], 7.7,.34], [[1,2,4,3], 6.6,.58],
    [[0,6,4,1], 5.7,.23], [[4,1,0,6], 6.6,.34], [[6,1,5,3], 7.8,.22],
    [[2,5,1,0], 7.7,.60]
  ];
  function connect(bus, pan) {
    if (!ctx.createStereoPanner) return bus;
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    p.connect(bus);
    return p;
  }
  function setup() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const bus = ctx.createGain(), wet = ctx.createGain();
    bus.connect(master);
    wet.gain.value = .32;
    wet.connect(master);
    // A short dark room with a sparse early response and a diffuse tail.
    const reverb = ctx.createConvolver();
    const ir = ctx.createBuffer(2, Math.ceil(2.6 * ctx.sampleRate), ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      let low = 0;
      for (let i = Math.floor(.024 * ctx.sampleRate); i < data.length; i++) {
        low += (random(-1, 1) - low) * .41;
        const t = 1 - i / data.length, t2 = t * t; data[i] = low * (t2 * t2);
      }
    }
    reverb.buffer = ir;
    bus.connect(reverb);
    reverb.connect(wet);
    room = bus;
    strings = ctx.createPeriodicWave(new Float32Array(7), new Float32Array([0,1,.47,.19,.085,.054,.018]));
    bow = ctx.createPeriodicWave(new Float32Array(4), new Float32Array([0,1,.115,.035]));
    noise = ctx.createBuffer(1, Math.ceil(.96 * ctx.sampleRate), ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = random(-1,1);
    return true;
  }
  function envelope(at, peak, attack, length, pan) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(peak, at + attack);
    g.gain.exponentialRampToValueAtTime(.00001, at + length);
    g.gain.linearRampToValueAtTime(0, at + length + .01);
    g.connect(connect(voices, pan));
    return g;
  }
  function harp(n, t, amp, pan = 0, length = 3.5) {
    const osc = ctx.createOscillator(), wood = ctx.createBiquadFilter();
    const f = hz(n);
    osc.setPeriodicWave(strings);
    osc.frequency.setValueAtTime(f * 1.002, t);
    osc.frequency.exponentialRampToValueAtTime(f, t + .09);
    wood.type = 'lowpass';
    wood.frequency.setValueAtTime(Math.min(4500, 6*f), t);
    wood.frequency.exponentialRampToValueAtTime(f * 1.05, t + length * .24);
    wood.Q.value = .38;
    osc.connect(wood).connect(envelope(t, amp, .009, length, pan));
    osc.start(t);
    osc.stop(t + length + .02);
  }
  function swell(n, t, amp, pan, span) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.setPeriodicWave(bow);
    o.frequency.value = hz(n);
    o.detune.setValueAtTime(random(-4,1), t);
    o.detune.linearRampToValueAtTime(random(0,4), t + span);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(amp, t + span * .35);
    g.gain.linearRampToValueAtTime(amp * .73, t + span * .57);
    g.gain.linearRampToValueAtTime(0, t + span);
    o.connect(g).connect(connect(voices, pan));
    o.start(t);
    o.stop(t + span + .01);
  }
  function breathe() {
    if (!voices) return;
    const [progression, pace, glints] = score[scene];
    const chord = frames[progression[phrase % progression.length]];
    const t = ctx.currentTime + .045, span = pace + random(-.36, .48);
    const side = phrase++ % 2 ? -.34 : .34;
    swell(chord[0], t, .039, 0, span * 1.46);
    swell(chord[2], t + .21, .015, side, span * 1.15);
    swell(chord[3], t + .76, .011, -side, span);
    harp(chord[1], t, .056, -side, 4.5);
    harp(chord[3], t + random(.13,.46), .044, .09, 4.8);
    const motif = [[4,5,3], [5,4,2], [3,5,4], [5,3,2]][Math.floor(Math.random()*4)];
    harp(chord[motif[0]], t + span*.23, .033, side);
    if (Math.random() < glints) harp(chord[6], t + span*.35, .015, -.22, 3.7);
    harp(chord[motif[1]], t + span*random(.49,.57), .027, side*.7);
    if (Math.random() < .72) harp(chord[motif[2]], t+span*.68, .026, -side);
    tick = setTimeout(breathe, span*1000);
  }
  function paper(t, amp, len, pan) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    s.buffer = noise;
    f.type = 'bandpass';
    f.frequency.setValueAtTime(random(1450,3100), t);
    f.frequency.exponentialRampToValueAtTime(random(430,790), t + len);
    f.Q.value = .8;
    s.connect(f).connect(envelope(t,amp,len*.19,len,pan));
    s.start(t, random(0,.46), len + .01);
  }
  function click(type) {
    if (!voices || !desired || document.hidden) return;
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    const t = ctx.currentTime + .013;
    if (t - lastClick < .048) return;
    lastClick = t;
    switch (type) {
      case 'shuffle':
        paper(t, .046, .42, -.31);
        for (let i = 0; i < 16; i++)
          paper(t + .04 + .026*i + .0012*i*i, random(.035,.075), random(.038,.117), -.5+i/15);
        paper(t+.79,.049,.14,.04);
        break;
      case 'cut':
        paper(t, .09, .27, -.2);
        paper(t+.19, .07, .16, .2);
        break;
      case 'pick':
        paper(t, .079, .17, -.06);
        harp([62,65,69,72][Math.floor(Math.random()*4)],t+.045,.05,.17,1.9);
        break;
      case 'reveal':
        paper(t,.067,.33,.15);
        harp(57,t+.08,.051,-.3);
        harp(69,t+.21,.045,.22);
        harp(76,t+.37,.018,.37,4.1);
        break;
      case 'save':
      case 'finish':
        (type === 'save' ? [69,74] : [50,57,65,69,74]).forEach((n,i) =>
          harp(n, t + i*.163, .057 - i*.006, -.18+i*.09, 4.5));
        break;
      case 'step': harp(62,t,.031,-.13,2.8); break;
    }
  }
  function sync() {
    if (!ctx) return;
    clearTimeout(rest);
    if (desired && !document.hidden) {
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
      if (voices) return;
      voices = ctx.createGain();
      voices.connect(room);
      master.gain.setTargetAtTime(.79, ctx.currentTime, .14);
      breathe();
    } else {
      clearTimeout(tick);
      master.gain.setTargetAtTime(0, ctx.currentTime, .037);
      const prior = voices;
      voices = null;
      if (prior) {
        prior.gain.setTargetAtTime(0, ctx.currentTime, .032);
        setTimeout(() => prior.disconnect(), 220);
      }
      rest = setTimeout(() => {
        if (!voices && ctx.state === 'running') ctx.suspend().catch(() => {});
      }, 250);
    }
  }
  function set(on) {
    desired = !!on;
    if (desired && !ctx) {
      try { if (!setup()) return (desired = false); }
      catch {
        if (ctx) ctx.close().catch(() => {});
        ctx = null;
        return (desired = false);
      }
    }
    sync();
    return desired;
  }
  function stage(index) {
    if (Number.isInteger(index) && index >= 0 && index < score.length) scene = index;
  }
  document.addEventListener('visibilitychange', sync);
  window.SalonSound = Object.freeze({ set, click, stage });
})();
