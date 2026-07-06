// utils/box.ts
export function boxStyle(
  x: number,
  y: number,
  w: number,
  h: number
) {
  return {
    left: `${x * 100}%`,
    top: `${y * 100}%`,
    width: `${w * 100}%`,
    height: `${h * 100}%`,
  };
}