function parsePositiveIntEnv(name, fallback) {
  const raw = process.env[name];

  const value = raw === undefined ? fallback : Number(raw);

  if (!Number.isFinite(value)) {
    throw new Error(`${name} must be a number (milliseconds)`);
  }

  if (!Number.isInteger(value)) {
    throw new Error(`${name} must be an integer`);
  }

  if (value <= 0) {
    throw new Error(`${name} must be > 0`);
  }

  return value;
}

export { parsePositiveIntEnv };
