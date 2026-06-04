export const generateCode = (prefix: string) => {
  const d = new Date();
  const formatted = `${d.getFullYear()}${(d.getMonth() + 1)
    .toString()
    .padStart(2, '0')}${d
    .getDate()
    .toString()
    .padStart(2, '0')}${d.getHours()}${d.getMinutes()}${d.getSeconds()}`;

  return prefix + formatted;
};
