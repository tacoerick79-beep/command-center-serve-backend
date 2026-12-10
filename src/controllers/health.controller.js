export const check = (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "El servidor esta vivo",
    timestamp: new Date().toISOString(),
  });
};
