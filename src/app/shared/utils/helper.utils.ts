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