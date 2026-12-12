const views = ["view-lists", "view-save", "view-help"];
let openTabs = [];

views.forEach(function (id, i) {
  document.getElementById("ts-radio-" + (i + 1)).onchange = function () {
    views.forEach(function (v) {
      document.getElementById(v).hidden = (v !== id);
    });
    if (id === "view-save") {
      showTabChoices();
    }
  };
});

async function loadLists() {
  const data = await chrome.storage.local.get("lists");
  return data.lists || [];
}

async function showTabChoices() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  openTabs = tabs.filter(function (t) {
    return t.url && t.url.startsWith("http");
  });

  const box = document.getElementById("tab-box");
  box.innerHTML = "";

  if (openTabs.length === 0) {
    box.textContent = "No web pages open in this window.";
    return;
  }

  openTabs.forEach(function (t, i) {
    const label = document.createElement("label");
    label.className = "nb-pick";

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = true;
    check.dataset.index = i;

    const text = document.createElement("span");
    text.textContent = t.title || t.url;

    label.append(check, text);
    box.append(label);
  });
}

function openList(list) {
  const urls = list.tabs
    .map(function (t) { return t.url || ""; })
    .filter(function (u) { return u.startsWith("http"); });

  if (urls.length === 0) {
    alert("No web pages in this list");
    return;
  }
  chrome.windows.create({ url: urls });
}

async function deleteList(index) {
  const lists = await loadLists();
  if (!confirm("Delete \"" + lists[index].name + "\"?")) {
    return;
  }
  lists.splice(index, 1);
  await chrome.storage.local.set({ lists: lists });
  await showLists();
}

async function showLists() {
  const lists = await loadLists();
  const box = document.getElementById("list-box");
  box.innerHTML = "";
  document.querySelector(".ts-notification").textContent = lists.length;

  if (lists.length === 0) {
    box.textContent = "No saved lists yet.";
    return;
  }

  lists.forEach(function (list, index) {
    const row = document.createElement("div");
    row.className = "nb-row";

    const icon = document.createElement("div");
    icon.className = "nb-icon";
    icon.textContent = list.name.charAt(0).toUpperCase();

    const info = document.createElement("div");
    info.className = "nb-info";
    const title = document.createElement("b");
    title.textContent = list.name;
    const sub = document.createElement("span");
    sub.textContent = list.tabs.length + " tabs";
    info.append(title, sub);

    const openBtn = document.createElement("button");
    openBtn.className = "nb-open";
    openBtn.textContent = "Open";
    openBtn.onclick = function () {
      openList(list);
    };

    const delBtn = document.createElement("button");
    delBtn.className = "nb-del";
    delBtn.textContent = "X";
    delBtn.setAttribute("aria-label", "Delete list");
    delBtn.onclick = function () {
      deleteList(index);
    };

    row.append(icon, info, openBtn, delBtn);
    box.append(row);
  });
}

document.getElementById("save").onclick = async function () {
  const nameBox = document.getElementById("name");
  const name = nameBox.value.trim();
  if (name === "") {
    alert("Type a list name first");
    return;
  }

  const checked = document.querySelectorAll("#tab-box input:checked");
  if (checked.length === 0) {
    alert("Tick at least one tab");
    return;
  }

  const saved = Array.from(checked).map(function (c) {
    const t = openTabs[c.dataset.index];
    return { title: t.title, url: t.url };
  });

  const lists = await loadLists();
  lists.push({ name: name, tabs: saved });
  await chrome.storage.local.set({ lists: lists });

  nameBox.value = "";
  await showLists();
  document.getElementById("ts-radio-1").click();
};

showLists();