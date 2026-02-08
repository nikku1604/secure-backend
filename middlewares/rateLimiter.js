const requestMap = new Map();

const WINDOW_SIZE = 60 * 1000; 
const MAX_REQUESTS = 10;

setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of requestMap) {
    if (now - data.startTime > WINDOW_SIZE) {
      requestMap.delete(ip); 
    }
  }
}, 60000);

module.exports = function rateLimiter(req, res, next) {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress;

  const now = Date.now();
  const record = requestMap.get(ip);

  if (!record) {
    requestMap.set(ip, { count: 1, startTime: now });
    return next();
  }

  if (now - record.startTime < WINDOW_SIZE) {
    if (record.count >= MAX_REQUESTS) {
      return res.status(429).json({
        error: "Too many requests. Please try later.",
      });
    }
    record.count++;
  } else {
    requestMap.set(ip, { count: 1, startTime: now });
  }

  next();
};
