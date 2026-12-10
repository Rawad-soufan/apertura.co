const accountForm = document.querySelector("[data-auth]");
const accountStatus = accountForm.querySelector("[data-status]");
const accountMode = accountForm.dataset.auth;
const sessionKey = "apertura.signed-in";

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function passwordHash(password, salt) {
  const passwordKey = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"],
  );
  const result = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: new Uint8Array(salt), iterations: 600000 },
    passwordKey,
    256,
  );
  return bytesToHex(new Uint8Array(result));
}

accountForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = accountForm.querySelector("button[type=submit]");
  const fields = new FormData(accountForm);
  const username = fields.get("username").trim().toLowerCase();
  const password = fields.get("password");
  const accountKey = "apertura.account." + username;
  accountStatus.textContent = "";
  if (accountMode === "signup" && password !== fields.get("confirmPassword")) {
    accountStatus.textContent = "Passwords must match.";
    return;
  }

  submitButton.disabled = true;
  try {
    const account = JSON.parse(localStorage.getItem(accountKey));
    if (accountMode === "login") {
      if (!account || await passwordHash(password, account.salt) !== account.hash) {
        accountStatus.textContent = "Incorrect credentials.";
        return;
      }
      sessionStorage.setItem(sessionKey, account.username);
      accountForm.reset();
      accountStatus.textContent = "Signed in as " + account.username + ".";
      return;
    }

    if (account) {
      accountStatus.textContent = "That username is already in use.";
      return;
    }
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await passwordHash(password, salt);
    if (localStorage.getItem(accountKey)) {
      accountStatus.textContent = "That username is already in use.";
      return;
    }
    localStorage.setItem(accountKey, JSON.stringify({
      username: fields.get("username").trim(), email: fields.get("email"), salt, hash,
    }));
    accountForm.reset();
    accountStatus.textContent = "Account created. You can now log in.";
  } catch {
    accountStatus.textContent = "Account storage is unavailable. Open the site through localhost or HTTPS and enable browser storage.";
  } finally {
    submitButton.disabled = false;
  }
});

if (accountMode === "login") {
  try {
    const username = sessionStorage.getItem(sessionKey);
    if (username) accountStatus.textContent = "Signed in as " + username + ".";
  } catch {
    // The form can still explain how to enable storage on submission.
  }
}
