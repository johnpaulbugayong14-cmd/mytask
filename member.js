import { auth } from "./firebase.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { db } from "./firebase.js";

onSnapshot(collection(db, "tasks"), (snap) => {
  const container = document.getElementById("tasks");
  container.innerHTML = "";

  const currentAuthUser = auth.currentUser;
  let userEmail = null;
  let userUid = null;

  if (currentAuthUser) {
    userEmail = currentAuthUser.email;
    userUid = currentAuthUser.uid;
  } else {
    const stored = localStorage.getItem("authUser");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        userEmail = parsed.email;
      } catch (e) {
        console.error("Error parsing auth user from localStorage", e);
      }
    }
  }

  let taskCount = 0;

  snap.forEach(doc => {
    const t = doc.data();

    const allowed = t.assignedTo === "everyone" || (userUid && t.assignedTo === userUid) || (userEmail && t.assignedTo === userEmail);
    if (!userEmail && !userUid) return;
    if (!allowed) return;

    taskCount++;
    container.innerHTML += `
      <div class="task-item">
        <div class="task-header">
          <h3 class="task-title">${t.title}</h3>
          <span class="task-status ${t.status === "done" ? "status-completed" : "status-pending"}">${t.status}</span>
        </div>
        ${t.description ? `<p style="color: #cbd5e1; margin: 0.75rem 0;">${t.description}</p>` : ""}
        <div class="task-meta">
          <span>📅 ${t.deadline}</span>
        </div>
        ${t.linkURL || t.fileURL ? `<a href="${t.linkURL || t.fileURL}" target="_blank" style="display: inline-block; margin-top: 0.5rem;">🔗 Open Link</a>` : ""}
      </div>
    `;
  });

  if (taskCount === 0) {
    container.innerHTML = '<p style="text-align: center; color: #94a3b8; padding: 2rem;">No tasks assigned yet. Check back soon!</p>';
  }
});
