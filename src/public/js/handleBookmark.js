document.addEventListener("DOMContentLoaded", () => {
    const btnQr = document.getElementById("btn-qr-code");
    const btnDownload = document.getElementById("btn-download-link");
    const qrContainer = document.getElementById("qr-code-container");
  
    if (!btnQr || !btnDownload) return; // Guard clause in case elements aren't found

    // --- 1. QR Code Generator ---
    btnQr.addEventListener("click", () => {
      // Toggle visibility
      if (qrContainer.style.display === "block") {
        qrContainer.style.display = "none";
        return;
      }
      
      qrContainer.style.display = "block";
      qrContainer.innerHTML = ""; // Clear previous code
  
      // The current URL is the "Key" to this exact page
      const currentUrl = window.location.href;
  
      // Generate QR Code
      new QRCode(qrContainer, {
        text: currentUrl,
        width: 128,
        height: 128,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
      });
    });
  
    // --- 2. Download URL Key File ---
    btnDownload.addEventListener("click", () => {
      const currentUrl = window.location.href;
      
      // Create the file content (The URL is the content)
      const fileContent = `LIBRARY OF BABEL BOOKMARK\n\nLink: ${currentUrl}\n\nKeep this file. Opening the link above will reconstruct the page exactly as it is now.`;
      
      // Create a "Blob" (virtual file)
      const blob = new Blob([fileContent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      
      // Create a fake link to trigger download
      const a = document.createElement("a");
      a.href = url;
      a.download = "babel-key.txt"; 
      document.body.appendChild(a);
      a.click();
      
      // Cleanup
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  });