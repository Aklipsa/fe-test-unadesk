export function generateSecureUUID(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  // Устанавливаем версию (4 = UUID v4)
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  // Устанавливаем вариант (RFC 4122)
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  // Форматируем в строку с дефисами
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    '4' + hex.slice(13, 16), // фиксируем версию 4
    ((bytes[8] & 0x3f) | 0x80).toString(16) + hex.slice(17, 20),
    hex.slice(20, 32),
  ].join('-');
}

export function generateRandomColor() {
  // Заданные цвета
  const colors: [number, number, number][] = [
    [25, 14, 198],
    [15, 244, 27],
  ];

  // Выбираем случайный цвет из списка
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  // Нормализуем значения RGB (ограничиваем диапазон 0–255)
  const r = Math.max(0, Math.min(255, Math.round(randomColor[0])));
  const g = Math.max(0, Math.min(255, Math.round(randomColor[1])));
  const b = Math.max(0, Math.min(255, Math.round(randomColor[2])));

  // Определяем вариант: 0 — исходный, 1 — на 5 % светлее, 2 — на 5 % темнее
  const variant = Math.floor(Math.random() * 3);

  // Функции для осветления и затемнения
  const lighten = (value: number): number => Math.round(value + (255 - value) * 0.10);
  const darken = (value: number): number => Math.round(value * 0.90);

  let finalR = r,
    finalG = g,
    finalB = b;

  switch (variant) {
    case 1: // На 10 % светлее
      finalR = lighten(r);
      finalG = lighten(g);
      finalB = lighten(b);
      break;
    case 2: // На 10 % темнее
      finalR = darken(r);
      finalG = darken(g);
      finalB = darken(b);
      break;
  }

  // Формируем строку в формате rgb(r, g, b)
  return `rgb(${finalR}, ${finalG}, ${finalB})`;
}
