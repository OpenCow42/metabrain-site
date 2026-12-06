const installOptions = {
  mac: {
    title: "Homebrew",
    note: "Installs both mb and mbd.",
    code: "brew tap OpenCow42/tap && brew install mb"
  },
  ubuntu24: {
    title: "Ubuntu 24.04",
    note: "Installs the metabrain package with mb and mbd.",
    code: [
      "echo 'deb [trusted=yes] https://opencow42.github.io/apt-repo ubuntu24.04 main' | sudo tee /etc/apt/sources.list.d/opencow.list",
      "sudo apt update",
      "sudo apt install metabrain"
    ].join("\n")
  },
  ubuntu26: {
    title: "Ubuntu 26.04",
    note: "Installs the metabrain package with mb and mbd.",
    code: [
      "echo 'deb [trusted=yes] https://opencow42.github.io/apt-repo ubuntu26.04 main' | sudo tee /etc/apt/sources.list.d/opencow.list",
      "sudo apt update",
      "sudo apt install metabrain"
    ].join("\n")
  },
  windows: {
    title: "Windows portable zip",
    note: "Download and extract the Windows zip, then open PowerShell in the extracted folder.",
    code: ".\\mb.exe --help\n.\\mbd.exe --help"
  },
  source: {
    title: "Build from source",
    note: "Requires Swift 6.3 or newer.",
    code: [
      "git clone https://github.com/OpenCow42/metaBrain.git",
      "cd metaBrain",
      "swift build"
    ].join("\n")
  }
};

const tabs = Array.from(document.querySelectorAll("[data-platform]"));
const installPanel = document.querySelector("#install-panel");
const installHeading = document.querySelector("#install-heading");
const installNote = document.querySelector("#install-note");
const installCode = document.querySelector("#install-code");
const windowsDownload = document.querySelector("#windows-download");

function selectInstallTab(tab) {
  const platform = tab.dataset.platform;
  const option = installOptions[platform];

  installHeading.textContent = option.title;
  installNote.textContent = option.note;
  installCode.textContent = option.code;
  installPanel.setAttribute("aria-labelledby", tab.id);
  windowsDownload.hidden = platform !== "windows";

  tabs.forEach((candidate) => {
    const isSelected = candidate === tab;
    candidate.setAttribute("aria-selected", String(isSelected));
    candidate.tabIndex = isSelected ? 0 : -1;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectInstallTab(tab));
  tab.addEventListener("keydown", (event) => {
    const destination = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];

    if (destination === undefined) return;

    event.preventDefault();
    selectInstallTab(tabs[destination]);
    tabs[destination].focus();
  });
});

const copyTimers = new WeakMap();

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    clearTimeout(copyTimers.get(button));

    try {
      await navigator.clipboard.writeText(target.textContent);
      button.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = document.execCommand("copy") ? "Copied" : "Selected";
    }

    copyTimers.set(button, setTimeout(() => {
      button.textContent = "Copy";
    }, 1600));
  });
});

const video = document.querySelector("#demo-video");
const chapters = Array.from(document.querySelectorAll("[data-time]"));

function updateChapter() {
  const current = chapters.findLast((chapter) => Number(chapter.dataset.time) <= video.currentTime);
  chapters.forEach((chapter) => {
    if (chapter === current) {
      chapter.setAttribute("aria-current", "true");
    } else {
      chapter.removeAttribute("aria-current");
    }
  });
}

chapters.forEach((chapter) => {
  chapter.addEventListener("click", () => {
    video.currentTime = Number(chapter.dataset.time);
    updateChapter();
    video.play().catch(() => video.focus());
  });
});

video.addEventListener("timeupdate", updateChapter);
