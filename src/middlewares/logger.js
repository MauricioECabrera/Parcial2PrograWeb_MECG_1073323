export const logger = (req, _res, next) => {
  const start = Date.now();
  const { method, originalUrl } = req;
  _res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(`${method} ${originalUrl} -> ${_res.statusCode} (${ms}ms)`);
  });
  next();
};
