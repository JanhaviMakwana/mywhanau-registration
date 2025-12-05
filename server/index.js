const admin = require("firebase-admin");
const express = require("express");
const path = require("path");
const fs = require("fs");
const { getPostById } = require("./stub/posts");
const serviceAccount = require("./myWhanau.json");
const app = express();

const PORT = process.env.PORT || 3000;
const indexPath = path.resolve(__dirname, "..", "build", "index.html");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://mywhanau-admin.firebaseio.com",
  storageBucket: "mywhanau-admin.appspot.com",
});
const db = admin.firestore();

// static resources should just be served as they are
app.use(
  express.static(path.resolve(__dirname, "..", "build"), { maxAge: "30d" })
);

// here we serve the index.html page
app.get("/*", async (req, res, next) => {
  /*const reqURL =  req.path.slice(1, req.path.length);
  const schoolData = await db
    .collection("schools")
    .where("formUrl", "==", reqURL)
    .where("isPublished", "==", true)
    .get();*/

  fs.readFile(indexPath, "utf8", (err, htmlData) => {
    if (err) {
      console.error("Error during file reading", err);
      return res.status(404).end();
    }
    // get post info
    // const postId = "1";
    // const getURL = window.location.pathname;
    // const URL = getURL.slice(1, getURL.length);
    // const post = getPostById(postId);
    // if (!post) return res.status(404).send("Post not found");

    // const school = schoolData.docs[0].data();
    // const url = school.formData.schoolSocialImage.url || ''
    const url = ''
    // inject meta tags
    htmlData = htmlData
    //   .replace("<title>React App</title>", `<title>${post.title}</title>`)
    //   .replace("__META_OG_TITLE__", post.title)
    //   .replace("__META_OG_DESCRIPTION__", post.description)
    //   .replace("__META_DESCRIPTION__", post.description)
      .replace("__META_OG_IMAGE__", url);

    return res.send(htmlData);
  });
});

// listening...
app.listen(PORT, (error) => {
  if (error) {
    return console.log("Error during app startup", error);
  }
});
