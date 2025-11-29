import cors from 'cors';

const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5500',
];

export const corsMiddleware = cors({
  origin: function (origin, callback) {
    // allow requests without origin (e.g. mobile apps, curl)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(" Not allowed by CORS"), false);
    }
  },
  credentials: false,
  methods: ["GET", "POST", "OPTIONS"],
});