// A short low tone and a buzz, so a wrong product is noticed without looking at the screen.
export function beep() {
  navigator.vibrate?.([80, 60, 80]);
  if (!("AudioContext" in window)) return;
  const audio = new AudioContext();
  const tone = audio.createOscillator();
  tone.type = "square";
  tone.frequency.value = 220;
  tone.connect(audio.destination);
  tone.onended = () => void audio.close();
  tone.start();
  tone.stop(audio.currentTime + 0.25);
}
