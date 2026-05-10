class AudioManager {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.musicGain = null
    this.initialized = false
    this._muted = false
  }

  init() {
    if (this.initialized) return
    this.ctx = new (window.AudioContext || window.webkitAudioContext)()
    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.value = 0.7
    this.masterGain.connect(this.ctx.destination)

    this._startOcean()
    this._startMusic()
    this.initialized = true
  }

  _startOcean() {
    // Pink noise approximation for ocean ambience
    const sr = this.ctx.sampleRate
    const buf = this.ctx.createBuffer(2, sr * 4, sr)
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c)
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
      for (let i = 0; i < d.length; i++) {
        const w = Math.random() * 2 - 1
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759
        b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856
        b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11
        b6 = w * 0.115926
      }
    }

    const src = this.ctx.createBufferSource()
    src.buffer = buf; src.loop = true

    const lp = this.ctx.createBiquadFilter()
    lp.type = 'lowpass'; lp.frequency.value = 600

    const hp = this.ctx.createBiquadFilter()
    hp.type = 'highpass'; hp.frequency.value = 40

    const g = this.ctx.createGain(); g.gain.value = 0.12
    src.connect(lp); lp.connect(hp); hp.connect(g); g.connect(this.masterGain)
    src.start()

    // Add wind: high-pass noise
    const windBuf = this.ctx.createBuffer(1, sr * 2, sr)
    const wd = windBuf.getChannelData(0)
    for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1
    const wind = this.ctx.createBufferSource()
    wind.buffer = windBuf; wind.loop = true
    const whp = this.ctx.createBiquadFilter()
    whp.type = 'bandpass'; whp.frequency.value = 2000; whp.Q.value = 0.5
    const wg = this.ctx.createGain(); wg.gain.value = 0.03
    wind.connect(whp); whp.connect(wg); wg.connect(this.masterGain)
    wind.start()

    // LFO to swell the ocean
    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 0.08
    const lfoGain = this.ctx.createGain(); lfoGain.gain.value = 0.05
    lfo.connect(lfoGain); lfoGain.connect(g.gain)
    lfo.start()
  }

  _startMusic() {
    this.musicGain = this.ctx.createGain()
    this.musicGain.gain.value = 0.06
    this.musicGain.connect(this.masterGain)

    // Reverb delay
    const delay = this.ctx.createDelay(1.0); delay.delayTime.value = 0.45
    const fb = this.ctx.createGain(); fb.gain.value = 0.55
    const dlpf = this.ctx.createBiquadFilter(); dlpf.type = 'lowpass'; dlpf.frequency.value = 900
    delay.connect(fb); fb.connect(dlpf); dlpf.connect(delay)
    delay.connect(this.musicGain)
    this._reverbIn = delay

    // Bass drone — open fifth
    this._addDrone(55, 0.25)   // A1
    this._addDrone(82.5, 0.12) // E2
    this._addDrone(110, 0.06)  // A2

    // Pentatonic melody
    const scale = [220, 247, 277, 330, 370, 440, 494, 554]
    this._scheduleArpeggio(scale)
  }

  _addDrone(freq, vol) {
    const osc = this.ctx.createOscillator()
    osc.type = 'sine'; osc.frequency.value = freq
    const g = this.ctx.createGain(); g.gain.value = vol
    // Slow tremolo
    const lfo = this.ctx.createOscillator(); lfo.frequency.value = 0.12
    const lfoG = this.ctx.createGain(); lfoG.gain.value = vol * 0.1
    lfo.connect(lfoG); lfoG.connect(g.gain)
    lfo.start()
    osc.connect(g); g.connect(this.musicGain)
    osc.start()
  }

  _scheduleArpeggio(notes) {
    if (!this.ctx) return
    let idx = 0

    const playNext = () => {
      if (!this.ctx) return
      const freq = notes[idx % notes.length]
      // Occasionally skip a note for variety
      if (Math.random() > 0.15) {
        const osc = this.ctx.createOscillator()
        const env = this.ctx.createGain()
        osc.type = 'sine'
        osc.frequency.value = freq * (Math.random() < 0.1 ? 2 : 1)
        const t = this.ctx.currentTime
        env.gain.setValueAtTime(0, t)
        env.gain.linearRampToValueAtTime(0.04, t + 0.4)
        env.gain.linearRampToValueAtTime(0, t + 2.5)
        osc.connect(env)
        env.connect(this._reverbIn || this.musicGain)
        osc.start(t); osc.stop(t + 3)
      }
      idx++
      setTimeout(playNext, 1800 + Math.random() * 1200)
    }
    setTimeout(playNext, 800)
  }

  playChoice() {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    osc.type = 'sine'; osc.frequency.setValueAtTime(330, t)
    osc.frequency.exponentialRampToValueAtTime(220, t + 0.3)
    g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
    osc.connect(g); g.connect(this.masterGain)
    osc.start(t); osc.stop(t + 0.5)
  }

  playDanger() {
    if (!this.ctx) return
    [0, 0.08, 0.18].forEach((delay, i) => {
      const t = this.ctx.currentTime + delay
      const osc = this.ctx.createOscillator()
      const g = this.ctx.createGain()
      osc.type = 'sawtooth'; osc.frequency.value = 100 + i * 12
      g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.6)
      osc.connect(g); g.connect(this.masterGain)
      osc.start(t); osc.stop(t + 0.6)
    })
  }

  playPositive() {
    if (!this.ctx) return
    [330, 392, 494].forEach((freq, i) => {
      const t = this.ctx.currentTime + i * 0.12
      const osc = this.ctx.createOscillator()
      const g = this.ctx.createGain()
      osc.type = 'sine'; osc.frequency.value = freq
      g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
      osc.connect(g); g.connect(this.masterGain)
      osc.start(t); osc.stop(t + 0.5)
    })
  }

  playVictory() {
    if (!this.ctx) return
    [330, 392, 440, 523, 659].forEach((freq, i) => {
      const t = this.ctx.currentTime + i * 0.14
      const osc = this.ctx.createOscillator()
      const g = this.ctx.createGain()
      osc.type = 'triangle'; osc.frequency.value = freq
      g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.6)
      osc.connect(g); g.connect(this.masterGain)
      osc.start(t); osc.stop(t + 0.6)
    })
  }

  setMuted(muted) {
    this._muted = muted
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.7, this.ctx.currentTime, 0.1)
    }
  }
}

export const audioManager = new AudioManager()
