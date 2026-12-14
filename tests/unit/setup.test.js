import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('Environment & Project Baseline', () => {
  const rootDir = process.cwd();

  it('has required clasp and GAS configuration files', () => {
    expect(fs.existsSync(path.join(rootDir, 'src', 'appsscript.json'))).toBe(true);
    expect(fs.existsSync(path.join(rootDir, '.claspignore'))).toBe(true);
    expect(fs.existsSync(path.join(rootDir, '.clasp.json.example'))).toBe(true);
    expect(fs.existsSync(path.join(rootDir, '.gitignore'))).toBe(true);
  });

  it('configures GAS V8 runtime in Asia/Ho_Chi_Minh timezone', () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(rootDir, 'src', 'appsscript.json'), 'utf8')
    );
    expect(manifest.runtimeVersion).toBe('V8');
    expect(manifest.timeZone).toBe('Asia/Ho_Chi_Minh');
  });
});
