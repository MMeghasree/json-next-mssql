import sql from "mssql";

const config = {
  user: "nodeuser",
  password: "Node@123",
  server: "localhost",
  port: 1433,
  database: "TestDB",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

export async function connectDB() {
  return await sql.connect(config);
}