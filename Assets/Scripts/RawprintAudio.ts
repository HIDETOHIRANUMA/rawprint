/**
 * RawprintAudio — the five Rawprint sound cues and the notes of the prints, one spatial emitter each.
 * Owns:     child SceneObjects "<Cue>Audio" and "PrintNote<n>Audio" built in onAwake under this one,
 *           each with an AudioComponent (track, soft volume, LowLatency, spatial position effect);
 *           play(cue, at) moves that emitter to where the sound belongs, plays it once,
 *           and counts every requested play for LEAF (getPlayCount); playNote(n, at) does the same
 *           for the n-th print of the trail, whose note climbs a five-tone scale.
 * Inputs:   sfxVolume + five AudioTrackAssets (saladChime, offViewPing, washCompleteTone,
 *           wipeTick, kitchenClearChord). An unwired track is logged and its cue stays
 *           silent (plays still counted); the other cues keep working.
 * Must not: decide WHEN a cue plays (RawprintMain does), touch any other component,
 *           run per frame, loop, or play music.
 */
import { AUDIO_CUE_NAMES, audioEmitterName } from "./RawprintSceneContracts";

/** E G A C D, twice: any of them sound right together, whatever order the prints are wiped in. */
const PRINT_NOTES = [
  requireAsset("../GeneratedSFX/PrintNote1.wav") as AudioTrackAsset,
  requireAsset("../GeneratedSFX/PrintNote2.wav") as AudioTrackAsset,
  requireAsset("../GeneratedSFX/PrintNote3.wav") as AudioTrackAsset,
  requireAsset("../GeneratedSFX/PrintNote4.wav") as AudioTrackAsset,
  requireAsset("../GeneratedSFX/PrintNote5.wav") as AudioTrackAsset,
  requireAsset("../GeneratedSFX/PrintNote6.wav") as AudioTrackAsset,
  requireAsset("../GeneratedSFX/PrintNote7.wav") as AudioTrackAsset,
  requireAsset("../GeneratedSFX/PrintNote8.wav") as AudioTrackAsset,
];

export type RawprintCue = 'SaladChime' | 'OffViewPing' | 'WashCompleteTone' | 'WipeTick' | 'KitchenClearChord';

interface CueEmitter {
  audio: AudioComponent;
  transform: Transform;
}

@component
export class RawprintAudio extends BaseScriptComponent {
  @input
  @widget(new SliderWidget(0, 1, 0.05))
  sfxVolume: number = 0.5;
  @input
  @allowUndefined
  @hint("Assets/GeneratedSFX/SaladChime.wav")
  saladChime!: AudioTrackAsset;
  @input
  @allowUndefined
  @hint("Assets/GeneratedSFX/OffViewPing.wav")
  offViewPing!: AudioTrackAsset;
  @input
  @allowUndefined
  @hint("Assets/GeneratedSFX/WashCompleteTone.wav")
  washCompleteTone!: AudioTrackAsset;
  @input
  @allowUndefined
  @hint("Assets/GeneratedSFX/WipeTick.wav")
  wipeTick!: AudioTrackAsset;
  @input
  @allowUndefined
  @hint("Assets/GeneratedSFX/KitchenClearChord.wav")
  kitchenClearChord!: AudioTrackAsset;

  private emitters: Partial<Record<RawprintCue, CueEmitter>> = {};
  private notes: CueEmitter[] = [];
  private notesPlayed = 0;
  private playCounts: Record<RawprintCue, number> = {
    SaladChime: 0, OffViewPing: 0, WashCompleteTone: 0, WipeTick: 0, KitchenClearChord: 0,
  };
  private warned: Record<string, boolean> = {};

  // Own work only: validate the tracks, build the emitters. Nothing cross-component.
  onAwake(): void {
    const tracks: Record<RawprintCue, AudioTrackAsset> = {
      SaladChime: this.saladChime,
      OffViewPing: this.offViewPing,
      WashCompleteTone: this.washCompleteTone,
      WipeTick: this.wipeTick,
      KitchenClearChord: this.kitchenClearChord,
    };
    for (const name of AUDIO_CUE_NAMES) {
      const cue = name as RawprintCue;
      const track = tracks[cue];
      if (!track) {
        print(`RawprintAudio: @input ${cue.charAt(0).toLowerCase()}${cue.slice(1)} is not wired ` +
          `(Assets/GeneratedSFX/${cue}.wav) — ${cue} stays silent; the other cues still play.`);
      }
      this.emitters[cue] = this.buildEmitter(audioEmitterName(cue), track);
    }
    this.notes = PRINT_NOTES.map((track, i) => this.buildEmitter(audioEmitterName("PrintNote" + (i + 1)), track));
  }

  private buildEmitter(name: string, track: AudioTrackAsset | null | undefined): CueEmitter {
    const so = global.scene.createSceneObject(name);
    so.setParent(this.getSceneObject());
    const a = so.createComponent("Component.AudioComponent") as AudioComponent;
    // Input-reactive cues: Specs defaults every AudioComponent to LowPower, which lags.
    a.playbackMode = Audio.PlaybackMode.LowLatency;
    if (track) a.audioTrack = track;
    a.volume = this.sfxVolume;
    this.makeSpatial(a);
    return { audio: a, transform: so.getTransform() };
  }

  /** Move the cue's emitter to `at` (world) and play it once. Counts every request; never throws. */
  play(cue: RawprintCue, at: vec3): void {
    try {
      this.playCounts[cue] = (this.playCounts[cue] || 0) + 1;
      const e = this.emitters[cue];
      if (!e) {
        this.warnOnce(cue, `RawprintAudio: no emitter for cue "${cue}" (unknown cue, or play() before onAwake) — counted, not played.`);
        return;
      }
      if (!e.audio.audioTrack) {
        this.warnOnce(cue, `RawprintAudio: ${cue} requested but its track is not wired — counted, not played.`);
        return;
      }
      this.sound(e, at);
    } catch (err) {
      this.warnOnce("error:" + cue, `RawprintAudio: play(${cue}) failed: ${err}`);
    }
  }

  /** The note of the n-th print of the trail (0, 1, 2 ...), rung from `at`; n below 0 is silent. Never throws. */
  playNote(n: number, at: vec3): void {
    if (!(n >= 0) || this.notes.length === 0) return;
    this.notesPlayed++;
    try {
      const e = this.notes[n % this.notes.length];
      if (e.audio.audioTrack) this.sound(e, at);
    } catch (err) {
      this.warnOnce("error:note", `RawprintAudio: playNote(${n}) failed: ${err}`);
    }
  }

  /** Notes requested so far. */
  getNoteCount(): number {
    return this.notesPlayed;
  }

  private sound(e: CueEmitter, at: vec3): void {
    if (at) e.transform.setWorldPosition(at);
    if (e.audio.isPlaying()) e.audio.stop(false);
    e.audio.play(1);
  }

  /** Requested plays of `cue` so far (0 before any play). */
  getPlayCount(cue: RawprintCue): number {
    return this.playCounts[cue] || 0;
  }

  // Spatial position effect only; distance and directivity stay at their defaults.
  private makeSpatial(a: AudioComponent): void {
    try {
      a.spatialAudio.enabled = true;
      a.spatialAudio.positionEffect.enabled = true;
    } catch (err) {
      try { a.spatialAudio.enabled = false; } catch (_e) { /* left as created */ }
      this.warnOnce("spatial", `RawprintAudio: spatial audio unavailable (${err}) — cues play non-spatially.`);
    }
  }

  private warnOnce(key: string, message: string): void {
    if (this.warned[key]) return;
    this.warned[key] = true;
    print(message);
  }
}
