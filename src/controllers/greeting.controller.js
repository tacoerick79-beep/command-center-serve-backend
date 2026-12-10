export const saludo = (req, res) => {
  res.status(200).json({
    status: "ok",
    message: `HOLA : ${req.params.nombre}`,
  });
};
