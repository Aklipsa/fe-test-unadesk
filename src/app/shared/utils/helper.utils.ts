export function generateSecureUUID(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  // Устанавливаем версию (4 = UUID v4)
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  // Устанавливаем вариант (RFC 4122)
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  // Форматируем в строку с дефисами
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    '4' + hex.slice(13, 16), // фиксируем версию 4
    ((bytes[8] & 0x3f) | 0x80).toString(16) + hex.slice(17, 20),
    hex.slice(20, 32)
  ].join('-');
}


export function generateRandomColor() {
  const colors = ['blue', 'green'];
  const selectedColor = colors[Math.floor(Math.random() * colors.length)];

  // Диапазоны для средних оттенков: 100–200 (из 0–255)
  const minValue = 100;
  const maxValue = 200;

  switch (selectedColor) {
    case 'blue':
      return `rgb(${Math.floor(Math.random() * 50)}, ${Math.floor(
        Math.random() * 50
      )}, ${Math.floor(Math.random() * (maxValue - minValue) + minValue)})`;
    case 'green':
      return `rgb(${Math.floor(Math.random() * 50)}, ${
        Math.floor(Math.random() * (maxValue - minValue) + minValue)
      }, ${Math.floor(Math.random() * 50)})`;
    default:
      return 'rgb(0, 0, 0)';
  }
}