const db = require("./db");

async function processDataAsync(data, ip) {
  try {
    await db.execute(
      `INSERT INTO user_requests (username, age, client_ip)
       VALUES (?, ?, ?)`,
      [data.username, data.age, ip]
    );
  } catch (err) {
    console.error("DB Error:", err.message);
  }
}

module.exports = { processDataAsync };
