export const boats = [
  { hour: 7, note: 'With the post' },
  { hour: 9, note: 'With the school' },
  { hour: 12, note: 'With soup' },
  { hour: 15, note: 'With the sheep' },
  { hour: 18, note: 'With the sunset' },
  { hour: 23, note: 'The last boat' },
];

export function last() {
  return boats.at(-1).hour;
}
