import { describe, expect, test } from 'bun:test';
import { hasNewsMarkup, sanitizeNewsContent } from '../src/utils/sanitize';

describe('sanitizeNewsContent', () => {
  test('mendeteksi markup berita', () => {
    expect(hasNewsMarkup('<p>Halo</p>')).toBe(true);
    expect(hasNewsMarkup('<strong>Halo</strong>')).toBe(true);
    expect(hasNewsMarkup('Halo dunia')).toBe(false);
    expect(hasNewsMarkup('Kopi & Roti <3')).toBe(false);
  });

  test('membiarkan teks polos tanpa mengubah karakter khusus', () => {
    expect(sanitizeNewsContent('  Kopi & Roti <3  ')).toBe('Kopi & Roti <3');
  });

  test('membersihkan tag dan atribut berbahaya', () => {
    const result = sanitizeNewsContent(
      '<p onclick="alert(1)">Halo <strong>warga</strong></p><script>alert(1)</script><iframe src="https://evil.example"></iframe><a href="javascript:alert(1)">klik</a>',
    );

    expect(result).toContain('<p>Halo <strong>warga</strong></p>');
    expect(result).not.toContain('onclick');
    expect(result).not.toContain('script');
    expect(result).not.toContain('iframe');
    expect(result).not.toContain('javascript:');
  });

  test('mengamankan tautan eksternal dan mempertahankan tautan relatif', () => {
    const result = sanitizeNewsContent(
      '<p><a href="https://example.com" onclick="x()">luar</a> <a href="/berita">dalam</a> <a href="//evil.example">protocol-relative</a></p>',
    );

    expect(result).toContain('href="https://example.com"');
    expect(result).toContain('target="_blank"');
    expect(result).toContain('rel="noopener noreferrer"');
    expect(result).toContain('href="/berita"');
    expect(result).not.toContain('//evil.example');
    expect(result).not.toContain('onclick');
  });

  test('mengubah div menjadi paragraf', () => {
    expect(sanitizeNewsContent('<div>Isi blok</div>')).toBe('<p>Isi blok</p>');
  });
});
