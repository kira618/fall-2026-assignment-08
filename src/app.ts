import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

type Operands = { a: number; b: number };


function parseOperands(query: Record<string, unknown>): Operands | null {
  const parse = (value: unknown): number | null => {
    if (typeof value !== 'string' || value.trim() === '') {
      return null;
    }
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
  };

  const a = parse(query.a);
  const b = parse(query.b);
  if (a === null || b === null) {
    return null;
  }
  return { a, b };
}

app.get('/api/v1/add', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a + operands.b });
});

app.get('/api/v1/subtract', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a - operands.b });
});

app.get('/api/v1/multiply', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a * operands.b });
});

app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  if (operands.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.status(200).json({ result: operands.a / operands.b });
});
