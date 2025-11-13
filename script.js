document.getElementById("file-input").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const buffer = new Uint8Array(reader.result);
    console.log("File length:", buffer.length);
    console.log("First 100 bytes (hex):",
      Array.from(buffer.slice(0, 100))
        .map(b => b.toString(16).padStart(2, "0"))
        .join(" ")
    );
    alert("✅ File read successfully. Open console to see bytes.");
  };
  reader.readAsArrayBuffer(file);
});