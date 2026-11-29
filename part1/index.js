const path = require("path");
const fs = require("fs");
const os = require("os");
const zlib = require("zlib");
const EventEmitter = require("events");
const { pipeline } = require("stream");

// 1
function logPathInfo() {
  console.log({ File: __filename, Dir: __dirname });
}

logPathInfo();
//---------------------------------------------------------------

// 2
function getFileName(filePath) {
  return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));
//---------------------------------------------------------------

// 3
function buildPath(obj) {
  return path.format(obj);
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
//---------------------------------------------------------------

// 4
function getExtension(filePath) {
  return path.extname(filePath);
}

console.log(getExtension("/docs/readme.md"));
//---------------------------------------------------------------

// 5
function getNameAndExt(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}

console.log(getNameAndExt("/home/app/main.js"));
//---------------------------------------------------------------

// 6
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

console.log(isAbsolutePath("/home/user/file.txt"));
//---------------------------------------------------------------

// 7
function joinSegments(...segments) {
  return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));
//---------------------------------------------------------------

// 8
function toAbsolute(relativePath) {
  return path.resolve(relativePath);
}

console.log(toAbsolute("./index.js"));
//---------------------------------------------------------------

// 9
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
//---------------------------------------------------------------

// 10
function deleteFile(filePath) {
  fs.unlink(filePath, function (err) {
    if (err) {
      console.log("Error:", err.message);
      return;
    }
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}

// i make the file first so there is something to delete
fs.writeFileSync("./file.txt", "delete me");
deleteFile("./file.txt");
//---------------------------------------------------------------

// 11
function createFolder(folderName) {
  if (!fs.existsSync(folderName)) {
    fs.mkdirSync(folderName);
  }
  return "Success";
}

console.log(createFolder("./newFolder"));
//---------------------------------------------------------------

// 12
const myEmitter = new EventEmitter();

myEmitter.on("start", function () {
  console.log("Welcome event triggered!");
});

myEmitter.emit("start");
//---------------------------------------------------------------

// 13
myEmitter.on("login", function (username) {
  console.log(`User logged in: ${username}`);
});

myEmitter.emit("login", "Alfred");
//---------------------------------------------------------------

// 14
function readFileSync(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  console.log("the file content =>", content);
}

readFileSync("./notes.txt");
//---------------------------------------------------------------

// 15
function writeAsync(filePath, content) {
  fs.writeFile(filePath, content, function (err) {
    if (err) {
      console.log("Error:", err.message);
      return;
    }
    console.log("File written");
  });
}

writeAsync("./async.txt", "Async save");
//---------------------------------------------------------------

// 16
function checkExists(dirPath) {
  return fs.existsSync(dirPath);
}

console.log(checkExists("./notes.txt"));
//---------------------------------------------------------------

// 17
function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}

console.log(getSystemInfo());
//---------------------------------------------------------------

// 18
function readInChunks(filePath) {
  const readStream = fs.createReadStream(filePath, {
    encoding: "utf-8",
    highWaterMark: 16 * 1024,
  });

  readStream.on("data", function (chunk) {
    console.log("chunk:", chunk.length, "characters");
    // console.log(chunk);
  });

  readStream.on("end", function () {
    console.log("finished reading");
  });
}

readInChunks("./big.txt");
//---------------------------------------------------------------

// 19
function copyFile(src, dest) {
  const readStream = fs.createReadStream(src);
  const writeStream = fs.createWriteStream(dest);

  readStream.pipe(writeStream);

  writeStream.on("finish", function () {
    console.log("File copied using streams");
  });
}

copyFile("./source.txt", "./dest.txt");
//---------------------------------------------------------------

// 20
function compressFile(src, dest) {
  pipeline(
    fs.createReadStream(src),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    function (err) {
      if (err) {
        console.log("Error:", err.message);
      } else {
        console.log("File compressed");
      }
    }
  );
}

compressFile("./data.txt", "./data.txt.gz");
