const conectarFalso = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error("MySQL no responde")); // 💥 la promesa falla
    }, 2000);
  });

try {
  console.log("1. intentando conectar...");
  await conectarFalso();
  console.log("3. 🚀 encendiendo el servidor"); // ← ¿se ejecuta esta línea?
} catch (error) {
  console.log("❌ Falló:", error.message);
}
