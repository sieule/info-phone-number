# Info Phone Number

A simple, interactive web tool that provides basic information about Vietnamese phone numbers. Enter any phone number to instantly identify its type, carrier, or managing province.

## 🚀 Live Demo

Check out the live demo: [https://sieu.io.vn/github/info-phone-number/](https://sieu.io.vn/github/info-phone-number/)

## ✨ Features

- **Phone Number Lookup** – Enter any Vietnamese phone number (mobile or landline)
- **Identify Number Type** – Distinguishes between mobile, landline, and hotline/toll-free numbers
- **Mobile Carrier Detection** – Identifies the carrier for mobile numbers (Viettel, Vinaphone, Mobifone, etc.)
- **Province Detection** – Identifies the managing province for landline numbers
- **International Number Support** – Recognizes and handles international numbers starting with "+84"
- **Clean Interface** – Simple, user-friendly design with instant results
- **Responsive** – Works on desktop, tablet, and mobile devices
- **Multi-language Support (VI/EN/JA):** Fully localized in Vietnamese, English, and Japanese with instant, reload-free switching, persistent user preferences (`localStorage`), and embedded translation dictionaries for maximum performance.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- JSON (phone number data)

## 📁 Project Structure

```
info-phone-number/
├── index.html      # Main HTML file
├── style.css       # Stylesheet
├── script.js       # JavaScript logic for phone number lookup
├── data.json       # Phone number prefix data (mobile carriers & landline provinces)
├── LICENSE         # MIT License
└── README.md       # Project documentation
```


## 🔧 Installation & Usage

1. **Clone the repository**
   ```bash
   git clone https://github.com/sieule/info-phone-number.git
   ```
2. **Navigate to the project folder**
   ```bash
   cd info-phone-number
   ``` 
3. **Run the application with a local server**

⚠️ Important: This project loads data from a JSON file, so you need to use a local development server instead of opening `index.html` directly in your browser to avoid CORS issues.

- **Using VS Code** – Install the "Live Server" extension, right-click on `index.html`, and select "Open with Live Server"
- **Using Python** – Run `python -m http.server` (Python 3) or `python -m SimpleHTTPServer` (Python 2) and open `http://localhost:8000`
- **Using Node.js** – Install `http-server` globally (`npm install -g http-server`) and run `http-server` in the project folder

## 📝 How It Works

1. **Enter a phone number** – Type any phone number into the input field
2. **Click "Kiểm tra" (Check)** – The tool processes the number and displays the results
3. **View the results** – The "Loại" (Type) field shows whether it's a mobile, landline, or hotline number, and the "Nhà mạng / Tỉnh quản lý" (Carrier / Province) field shows the specific carrier or province

### How numbers are processed:

- **Mobile numbers (10 digits)** – The first 3 digits are used to identify the carrier
- **Landline numbers (11 digits)** – The first 4 digits are used to identify the province
- **International numbers** – Numbers starting with "+84" are converted to the local format (e.g., +8490... → 090...)
- **Foreign numbers** – Numbers starting with "+" but not "+84" are identified as international numbers-3
- **Hotline/Toll-free numbers** – Numbers that don't match the 10 or 11-digit patterns are identified as hotline numbers-3

### Supported Mobile Carriers:

- Viettel
- Vinaphone
- Mobifone
- Vietnamobile
- Gmobile
- iTel
- Wintel

### Supported Landline Provinces:

The tool supports all provinces and cities of Vietnam, including Hanoi, Ho Chi Minh City, Da Nang, and many more. The result displays the province/city names before and after the merger.

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request or open an Issue.
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### 🛠️ For Developers (How to add/edit translations)
To add a new language or modify existing text:
1. Open the `script.js` file.
2. Locate the `DEFAULT_TRANSLATIONS` object.
3. Add a new language key (e.g., `fr` for French) and provide the translations for all keys. 
   *Example:*
   ```javascript
   const DEFAULT_TRANSLATIONS = {
     vi: { /* ... */ },
     en: { /* ... */ },
     ja: { /* ... */ },
     // Add new language here:
     fr: {
       page_title: "...",
       // ... other keys
     }
   };
   ```

## 📄 License

This project is open-source and available under the MIT License.
