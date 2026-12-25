// Where the areas of Dhaka stand on the drawn map (800 by 800, north at the top). It is a drawing,
// not a real map: an area is placed by the name written in the shop's address.
const areas: Record<string, [number, number]> = {
  Uttara: [400, 70],
  Pallabi: [250, 130],
  Mirpur: [200, 210],
  Gabtoli: [100, 270],
  Kallyanpur: [150, 310],
  Shyamoli: [180, 365],
  Mohammadpur: [150, 440],
  Agargaon: [285, 310],
  Cantonment: [395, 200],
  Bashundhara: [620, 130],
  Baridhara: [630, 220],
  Gulshan: [540, 270],
  Banani: [480, 225],
  Mohakhali: [455, 305],
  Badda: [640, 330],
  Tejgaon: [440, 375],
  Farmgate: [320, 385],
  Rampura: [620, 420],
  Khilgaon: [620, 505],
  Malibagh: [535, 465],
  Dhanmondi: [270, 465],
  Shahbagh: [390, 520],
  Ramna: [455, 510],
  "New Market": [285, 540],
  Azimpur: [320, 595],
  Lalbagh: [290, 650],
  "Old Dhaka": [405, 665],
  Paltan: [470, 565],
  Motijheel: [535, 600],
  Wari: [500, 665],
  Jatrabari: [620, 660],
  Demra: [710, 595],
  Keraniganj: [330, 735],
};

export const areaPoints = Object.entries(areas).map(([name, [x, y]]) => ({ name, x, y }));

export function placeOf(text: string | null) {
  const wanted = text?.toLowerCase() ?? "";
  return areaPoints.find((area) => wanted.includes(area.name.toLowerCase())) ?? null;
}
