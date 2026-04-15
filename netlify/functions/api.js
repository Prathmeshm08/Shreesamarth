const crypto = require("crypto");
const nodemailer = require("nodemailer");
const XLSX = require("xlsx");
const { getStore } = require("@netlify/blobs");

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "ManeSanjay";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "SanjayMane";
const ADMIN_SECRET = process.env.ADMIN_SECRET || "change-this-admin-secret";
const CONTACTS_STORE_NAME = "contact-submissions";
const CONTACTS_KEY = "entries";

const jsonResponse = (statusCode, body, headers = {}) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    ...headers,
  },
  body: JSON.stringify(body),
});

const normalizePath = (rawPath = "") =>
  rawPath
    .replace(/^\/\.netlify\/functions\/api/, "")
    .replace(/^\/api/, "") || "/";

const parseBody = (body) => {
  if (!body) {
    return {};
  }

  try {
    return JSON.parse(body);
  } catch (error) {
    return null;
  }
};

const createAdminToken = (username) => {
  const payload = `${username}:${Date.now()}`;
  const signature = crypto
    .createHmac("sha256", ADMIN_SECRET)
    .update(payload)
    .digest("hex");

  return Buffer.from(`${payload}:${signature}`).toString("base64url");
};

const verifyAdminToken = (token) => {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [username, issuedAt, signature] = decoded.split(":");

    if (!username || !issuedAt || !signature) {
      return false;
    }

    const payload = `${username}:${issuedAt}`;
    const expectedSignature = crypto
      .createHmac("sha256", ADMIN_SECRET)
      .update(payload)
      .digest("hex");

    return signature === expectedSignature && username === ADMIN_USERNAME;
  } catch (error) {
    return false;
  }
};

const getTokenFromHeaders = (headers = {}) => {
  const authHeader = headers.authorization || headers.Authorization || "";

  return authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
};

const getContactsStore = () => getStore(CONTACTS_STORE_NAME);

const readContacts = async () => {
  const store = getContactsStore();
  const entries = await store.get(CONTACTS_KEY, { type: "json" });

  return Array.isArray(entries) ? entries : [];
};

const writeContacts = async (entries) => {
  const store = getContactsStore();
  await store.setJSON(CONTACTS_KEY, entries);
};

const buildWorkbookBuffer = (entries) => {
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(entries);

  XLSX.utils.book_append_sheet(workbook, worksheet, "Contacts");

  return XLSX.write(workbook, {
    bookType: "xlsx",
    type: "buffer",
  });
};

const sendContactEmail = async ({ name, email, phone, message }) => {
  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS ||
    !process.env.TO_EMAIL
  ) {
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"SSE Contact Form" <${process.env.EMAIL_USER}>`,
    to: process.env.TO_EMAIL,
    subject: "New Contact Form Submission",
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Message: ${message}`,
    ].join("\n"),
  });
};

const requireAdmin = (headers) => {
  const token = getTokenFromHeaders(headers);

  return token && verifyAdminToken(token);
};

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        Allow: "GET,POST,OPTIONS",
      },
    };
  }

  const route = normalizePath(event.path);

  if (event.httpMethod === "POST" && route === "/contact") {
    const payload = parseBody(event.body);

    if (payload === null) {
      return jsonResponse(400, { error: "Invalid JSON body." });
    }

    const { name, email, phone, message } = payload;

    if (!name || !email || !phone || !message) {
      return jsonResponse(400, {
        error: "Name, email, phone, and message are required.",
      });
    }

    const entry = {
      Name: String(name).trim(),
      Email: String(email).trim(),
      Phone: String(phone).trim(),
      Message: String(message).trim(),
      Date: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }),
    };

    try {
      const contacts = await readContacts();
      contacts.push(entry);
      await writeContacts(contacts);
      await sendContactEmail({ name, email, phone, message });

      return jsonResponse(200, {
        success: true,
        message: "Form submitted successfully.",
      });
    } catch (error) {
      console.error("Contact submission failed", error);
      return jsonResponse(500, {
        error: "Unable to submit the form right now.",
      });
    }
  }

  if (event.httpMethod === "POST" && route === "/admin/login") {
    const payload = parseBody(event.body);

    if (payload === null) {
      return jsonResponse(400, { error: "Invalid JSON body." });
    }

    const { username, password } = payload;

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      return jsonResponse(401, { error: "Invalid credentials." });
    }

    return jsonResponse(200, {
      success: true,
      token: createAdminToken(username),
    });
  }

  if (!requireAdmin(event.headers)) {
    if (
      route === "/excel-data" ||
      route === "/download-excel" ||
      route === "/recreate-excel"
    ) {
      return jsonResponse(401, { error: "Unauthorized" });
    }
  }

  if (event.httpMethod === "GET" && route === "/excel-data") {
    try {
      const contacts = await readContacts();
      return jsonResponse(200, contacts);
    } catch (error) {
      console.error("Excel data read failed", error);
      return jsonResponse(500, { error: "Failed to load contact data." });
    }
  }

  if (event.httpMethod === "GET" && route === "/download-excel") {
    try {
      const contacts = await readContacts();
      const workbookBuffer = buildWorkbookBuffer(contacts);

      return {
        statusCode: 200,
        isBase64Encoded: true,
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": 'attachment; filename="contacts.xlsx"',
        },
        body: workbookBuffer.toString("base64"),
      };
    } catch (error) {
      console.error("Excel download failed", error);
      return jsonResponse(500, { error: "Failed to download Excel file." });
    }
  }

  if (event.httpMethod === "POST" && route === "/recreate-excel") {
    try {
      await writeContacts([]);
      return jsonResponse(200, {
        success: true,
        message: "Contact store reset successfully.",
      });
    } catch (error) {
      console.error("Contact store reset failed", error);
      return jsonResponse(500, { error: "Failed to reset contact data." });
    }
  }

  return jsonResponse(404, { error: "Not found." });
};
