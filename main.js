var wifi = require("Wifi");

// 1. Audit Configuration
var myHomeSSID = "Shyam Sadan 5g"; // Your known safe network
var auditLog = [];

function runNetworkAudit() {
  console.log("--- STARTING HARDWARE-LEVEL AUDIT ---");
  
  wifi.scan(function(networks) {
    networks.forEach(n => {
      var status = "SAFE";
      
      // 2. Evil Twin Detection Logic
      // If we see your home name but the signal or MAC is weird, flag it.
      if (n.ssid === myHomeSSID && n.rssi < -70) {
        status = "!! WARNING: POTENTIAL EVIL TWIN !!";
      }

      var entry = `SSID: ${n.ssid} | MAC: ${n.mac} | RSSI: ${n.rssi} | Status: ${status}`;
      auditLog.push(entry);
      console.log(entry);
    });

    saveAuditReport();
  });
}

// 3. Data Logging (Simulated for Portfolio)
function saveAuditReport() {
  console.log("\n--- AUDIT COMPLETE ---");
  console.log("Found " + auditLog.length + " Access Points.");
  console.log("Generating report text...");
  
  // In a professional repo, you'd save this to an SD card.
  // For your portfolio, we print a clean "Log File" block.
  var reportHeader = "RECON TOOL AUDIT LOG - " + new Date().toString() + "\n";
  var finalReport = reportHeader + auditLog.join("\n");
  
  console.log("\n--- COPY THE BLOCK BELOW FOR YOUR REPO ---");
  console.log(finalReport);
}

runNetworkAudit();
