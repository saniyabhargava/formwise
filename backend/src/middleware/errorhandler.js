module.exports = function errorHandler(err, req, res, next) {
  console.error('[error]', err); // visible in dev logs
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message ||'server error' });
};
