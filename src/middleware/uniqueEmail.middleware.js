import fs from "fs";

const dbPath = "./src/db.json";

const uniqueEmail = (req, res, next) => {
  const data = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const exists = data.users.find(
    (user) => user.email === req.body.email
  );

  if (exists) {
    return res.status(409).json({
      error: "Email already exists",
    });
  }

  next();
};

export default uniqueEmail;
