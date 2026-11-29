const http = require("http");
const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "users.json");
const port = 3000;

function readUsers() {
  const data = fs.readFileSync(usersFile, "utf-8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(function (req, res) {
  const url = req.url;
  const method = req.method;
  const parts = url.split("/"); // "/user/1" => ["", "user", "1"]
  const id = Number(parts[2]);

  // 1- add user
  if (method == "POST" && url == "/user") {
    let body = "";

    req.on("data", function (chunk) {
      body += chunk;
    });

    req.on("end", function () {
      const newUser = JSON.parse(body);
      const users = readUsers();

      const emailExists = users.find(function (user) {
        return user.email == newUser.email;
      });

      if (emailExists) {
        return sendJson(res, 409, { message: "Email already exists." });
      }

      let newId = 1;
      if (users.length > 0) {
        newId = users[users.length - 1].id + 1;
      }

      users.push({
        id: newId,
        name: newUser.name,
        age: newUser.age,
        email: newUser.email,
      });
      saveUsers(users);

      sendJson(res, 201, { message: "User added successfully." });
    });
  }

  // 2- update user
  else if (method == "PATCH" && parts[1] == "user" && parts[2]) {
    let body = "";

    req.on("data", function (chunk) {
      body += chunk;
    });

    req.on("end", function () {
      const updates = JSON.parse(body);
      const users = readUsers();

      const index = users.findIndex(function (user) {
        return user.id == id;
      });

      if (index == -1) {
        return sendJson(res, 404, { message: "User ID not found." });
      }

      const updatedFields = [];

      if (updates.name != undefined) {
        users[index].name = updates.name;
        updatedFields.push("name");
      }
      if (updates.age != undefined) {
        users[index].age = updates.age;
        updatedFields.push("age");
      }
      if (updates.email != undefined) {
        users[index].email = updates.email;
        updatedFields.push("email");
      }

      saveUsers(users);

      sendJson(res, 200, {
        message: `User ${updatedFields.join(", ")} updated successfully.`,
      });
    });
  }

  // 3- delete user
  else if (method == "DELETE" && parts[1] == "user" && parts[2]) {
    const users = readUsers();

    const index = users.findIndex(function (user) {
      return user.id == id;
    });

    if (index == -1) {
      return sendJson(res, 404, { message: "User ID not found." });
    }

    users.splice(index, 1);
    saveUsers(users);

    sendJson(res, 200, { message: "User deleted successfully." });
  }

  // 4- get all users
  else if (method == "GET" && url == "/user") {
    const users = readUsers();
    sendJson(res, 200, users);
  }

  // 5- get user by id
  else if (method == "GET" && parts[1] == "user" && parts[2]) {
    const users = readUsers();

    const user = users.find(function (user) {
      return user.id == id;
    });

    if (!user) {
      return sendJson(res, 404, { message: "User not found." });
    }

    sendJson(res, 200, user);
  }

  else {
    sendJson(res, 404, { message: "Route not found" });
  }
});

server.listen(port, function () {
  console.log(`Server is running on port ${port}`);
});
