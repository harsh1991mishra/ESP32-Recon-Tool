# 🛡️ ESP32-Recon-Tool
**Hardware-Level Wi-Fi Auditing & Reconnaissance Framework**

A lightweight, JavaScript-based security tool developed for the ESP32 platform. This tool is designed for passive network reconnaissance, Rogue Access Point (Evil Twin) detection, and automated security logging.

## 🚀 Features
- **Passive SSID Discovery:** Maps all nearby access points without broadcasting a connection.
- **Evil Twin Detection:** Intelligent logic to flag suspicious duplicate networks based on signal strength and MAC addresses.
- **Security Audit Logging:** Generates structured reports of the local RF environment.
- **Data Analyst Integration:** Outputs audit data in CSV-ready format for post-scan analysis.

## 🛠️ Installation
1. Install the **Espruino Web IDE** (Chrome Extension or Native App).
2. Connect your ESP32 via USB.
3. Select the correct COM port and click **Connect**.
4. Upload `main.js` to the device.

## 📖 Usage
1. Open the terminal in the Espruino IDE.
2. Run `runNetworkAudit();` to start a scan.
3. To view the results in a format ready for Excel/Jupyter, use:
   ```javascript
   generateCSVReport();
