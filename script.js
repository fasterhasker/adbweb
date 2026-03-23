const sections = [
  {
    title: "ADB Commands",
    items: [
      ["adb devices", "Connected devices များကို စစ်ဆေးခြင်း"],
      ["adb reboot", "Device ကို restart လုပ်ခြင်း"],
      ["adb reboot bootloader", "Bootloader mode သို့ သွားခြင်း"],
      ["adb reboot recovery", "Recovery mode သို့ သွားခြင်း"],
      ["adb shell", "Device shell သို့ ဝင်ခြင်း"],
      ["adb kill-server", "ADB server ကို ပိတ်ခြင်း"],
      ["adb start-server", "ADB server ကို စတင်ခြင်း"],
      ["adb push 1.txt /sdcard/", "PC မှ device သို့ file ပို့ခြင်း"],
      ["adb pull /sdcard/1.txt", "Device မှ PC သို့ file ယူခြင်း"],
      ["adb shell ls /sdcard", "Device ပေါ်ရှိ files များကို ကြည့်ခြင်း"],
      ["adb install app.apk", "APK install လုပ်ခြင်း"],
      ["adb install -r app.apk", "APK ကို reinstall လုပ်ခြင်း"],
      ["adb uninstall com.example.package", "App ကို uninstall လုပ်ခြင်း"],
      ["adb shell pm list packages", "Installed packages အားလုံးကို ကြည့်ခြင်း"],
      ["adb shell pm list packages -s", "System packages များကို ကြည့်ခြင်း"],
      ["adb shell pm list packages -3", "Third-party packages များကို ကြည့်ခြင်း"],
      ["adb shell pm disable-user com.example.package", "App ကို disable လုပ်ခြင်း"],
      ["adb shell pm enable com.example.package", "App ကို enable လုပ်ခြင်း"],
      ["adb shell screencap -p /sdcard/screen.png", "Screen capture ရိုက်ခြင်း"],
      ["adb pull /sdcard/screen.png", "Screenshot ကို PC သို့ ယူခြင်း"],
      ["adb shell screenrecord /sdcard/record.mp4", "Screen recording လုပ်ခြင်း"],
      ["adb shell dumpsys battery", "Battery information ကြည့်ခြင်း"],
      ["adb shell dumpsys meminfo", "Memory usage ကြည့်ခြင်း"],
      ["adb shell dumpsys package com.example.package", "Specific package info ကြည့်ခြင်း"],
      ["adb shell getprop", "System properties များကို ကြည့်ခြင်း"],
      ["adb shell settings put global airplane_mode_on 1", "Airplane mode on"],
      ["adb shell am start -n com.android.settings/.Settings", "Settings app open"],
      ["adb shell getprop ro.product.model", "Device model name"],
      ["adb shell getprop ro.product.brand", "Device brand"],
      ["adb shell getprop ro.product.name", "Device product name"],
      ["adb shell getprop ro.product.device", "Device codename"],
      ["adb shell getprop ro.build.fingerprint", "Build fingerprint"],
      ["adb shell getprop ro.serialno", "Device serial number"],
      ["adb shell getprop ro.build.version.release", "Android version"],
      ["adb shell getprop ro.build.version.sdk", "SDK version"],
      ["adb shell getprop ro.build.id", "Build ID"],
      ["adb shell getprop ro.build.version.incremental", "MIUI / build number"],
      ["adb shell getprop ro.hardware", "Hardware platform"],
      ["adb shell getprop ro.boot.serialno", "Boot serial number"],
      ["adb shell getprop | grep \"version\"", "\"version\" ပါသော properties များကိုရှာခြင်း"],
      ["adb shell getprop | grep \"ro.build\"", "Build-related properties များကိုကြည့်ခြင်း"]
    ]
  },
  {
    title: "Sideload Commands",
    items: [
      ["miadb getcodebase", "Android Version စစ်"],
      ["miadb getdevice", "Product Name စစ်"],
      ["miadb getversion", "MIUI Version စစ်"],
      ["miadb getregion", "Region စစ်"],
      ["miadb getsn", "Serial Number စစ်"],
      ["miadb getbranch", "Company အခွဲ"],
      ["miadb getlanguage", "ဘာသာစကား"],
      ["miadb getcarrier", "Operator စစ်"],
      ["miadb sideload_miui OTAPACKAGE FirmwareName.zip", "Firmware sideload flash command"]
    ]
  },
  {
    title: "EMMCDL Commands",
    items: [
      ["-p", "Port"],
      ["-l", "Check port"],
      ["-f", "Firehose"],
      ["-d + -o", "Dump and output"],
      ["-b", "Flash"],
      ["-e", "Erase"],
      ["-gpt", "Partition check"],
      ["-x ... -SetActivePartition 0", "XML flash command"],
      ["emmcdl -p COM? -f firehose -gpt", "Partition list"],
      ["emmcdl -p COM? -f firehose -d (partition) -o filename.img", "Dump"],
      ["emmcdl -p COM? -f firehose -b partition flashfile.img", "Flash"],
      ["emmcdl -p COM? -f firehose -e partition", "Erase partition"],
      ["emmcdl -p COM? -f firehose -x rawprogram0.xml -SetActivePartition 0", "Firmware flash (image folder)"]
    ]
  },
  {
    title: "MTK Client Commands",
    items: [
      ["payload", "Auth bypass"],
      ["printgpt", "Partition check"],
      ["r (partition) (file)", "Read back"],
      ["r (p1),(p2),(p3) (f1),(f2),(f3)", "Read multiple partitions"],
      ["w (partition) (file)", "Write file"],
      ["w (p1),(p2),(p3) (f1),(f2),(f3)", "Write multiple partitions"],
      ["e (partition)", "Erase partition"],
      ["e (p1),(p2),(p3)", "Erase multiple partitions"],
      ["ro (startOffset) (lengthOffset) proinfo.img", "Read by file offset"],
      ["python mtk r persist persist.img --preloader=preloaderFile", "Read with preloader"],
      ["python mtk e frp", "FRP remove"],
      ["python mtk e persist", "Mi account bypass"],
      ["python mtk e userdata", "Remove user lock"],
      ["python mtk w para para.img", "Remove user lock without data loss"],
      ["mtk da seccfg unlock", "Bootloader unlock"]
    ]
  }
];

const content = document.getElementById("content");
const sectionTemplate = document.getElementById("sectionTemplate");
const cardTemplate = document.getElementById("cardTemplate");
const searchInput = document.getElementById("searchInput");
const themeSelect = document.getElementById("themeSelect");

// Load saved theme
const savedTheme = localStorage.getItem("selected-theme") || "theme-hacker";
document.body.setAttribute("data-theme", savedTheme);
themeSelect.value = savedTheme;

// Handle theme change
themeSelect.addEventListener("change", (e) => {
  const newTheme = e.target.value;
  document.body.setAttribute("data-theme", newTheme);
  localStorage.setItem("selected-theme", newTheme);
});

function createCard(command, desc) {
  const card = cardTemplate.content.cloneNode(true);
  card.querySelector(".command").textContent = command;
  card.querySelector(".desc").textContent = desc;
  card.querySelector("button").addEventListener("click", async () => {
    await navigator.clipboard.writeText(command);
  });
  return card;
}

function render(query = "") {
  content.innerHTML = "";
  const q = query.trim().toLowerCase();
  let hasAny = false;

  sections.forEach((section) => {
    const matched = section.items.filter(([cmd, desc]) =>
      `${section.title} ${cmd} ${desc}`.toLowerCase().includes(q)
    );

    if (!matched.length) return;

    hasAny = true;
    const block = sectionTemplate.content.cloneNode(true);
    block.querySelector("h2").textContent = section.title;
    const grid = block.querySelector(".grid");

    matched.forEach(([command, desc]) => {
      grid.appendChild(createCard(command, desc));
    });

    content.appendChild(block);
  });

  if (!hasAny) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No results found. Try another keyword.";
    content.appendChild(empty);
  }
}

searchInput.addEventListener("input", (e) => render(e.target.value));
render();
