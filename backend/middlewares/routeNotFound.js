const routeNotFound = (req, res, next) => {
  res.status(404).json({
    error: "Route Not Found",
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
};

module.exports = routeNotFound;
