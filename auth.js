import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

function showMessage(text, type = "error") {
  const message = document.getElementById("loginMessage");
  message.textContent = text;
  message.style.display = "block";
  message.style.color = type === "error" ? "#fecaca" : "#d1fae5";
  message.style.background = type === "error" ? "rgba(248, 113, 113, 0.15)" : "rgba(16, 185, 129, 0.15)";
  message.style.border = type === "error" ? "1px solid rgba(248, 113, 113, 0.35)" : "1px solid rgba(16, 185, 129, 0.35)";
}

const PRE_REGISTERED_CREDENTIALS = [
  { email: "kingfordnabor@gmail.com", password: "kingford002", role: "member" },
  { email: "allancorral@gmail.com", password: "allan003", role: "member" },
  { email: "phricksborebor@gmail.com", password: "phricks004", role: "member" },
  { email: "moezarperez@gmail.com", password: "moezar005", role: "member" },
  { email: "rogelioledda@gmail.com", password: "rogelio006", role: "member" },
  { email: "johnpaulbugayong@gmail.com", password: "johnpaul001", role: "admin" }
];

function getPreRegisteredRole(email, password) {
  const account = PRE_REGISTERED_CREDENTIALS.find(account => account.email === email && account.password === password);
  return account ? account.role : null;
}

window.login = async function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const preRole = getPreRegisteredRole(email, password);
  if (preRole) {
    localStorage.setItem("authUser", JSON.stringify({ email, role: preRole }));
    window.location.href = preRole === "admin" ? "admin.html" : "member.html";
    return;
  }

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const user = userCred.user;

    const snap = await getDoc(doc(db, "users", user.uid));
    const data = snap.data();

    if (!data || !data.role) {
      showMessage("Your account is not configured properly. Please contact support.");
      return;
    }

    window.location.href = data.role === "admin" ? "admin.html" : "member.html";
  } catch (error) {
    const notFoundMessage = "No account found. Please contact the admin for assistance.";

    if (error.code === "auth/invalid-email") {
      const message = "Please enter a valid email address.";
      showMessage(message);
      alert(message);
    } else {
      showMessage(notFoundMessage);
      alert(notFoundMessage);
      console.error(error);
    }
  }
};
