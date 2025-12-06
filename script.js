const textArea = document.getElementById("textArea");
const copyBtn = document.getElementById("copyBtn");
const pasteBtn = document.getElementById("pasteBtn");
const status = document.getElementById("status");

// COPY text
copyBtn.addEventListener("click", async () => {
    const text = textArea.value;

    if (!text.trim()) {
        status.textContent = "Nothing to copy!";
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        status.textContent = "Copied! ✔️";
    } catch (err) {
        status.textContent = "Copy blocked by browser";
        console.error(err);
    }
});

// PASTE text
pasteBtn.addEventListener("click", async () => {
    try {
        const pasted = await navigator.clipboard.readText();
        textArea.value = pasted;
        status.textContent = "Pasted! 📌";
    } catch (err) {
        status.textContent = "Paste blocked (permissions)";
        console.error(err);
    }
});
