# Digital Apothecary

A precise and clinical health sanctuary for medication management and prescription tracking.

## Features
- **OCR Medication Scanning**: Extract text from prescriptions and labels using Google Gemini AI.
- **Expiry Tracking**: Smart alerts for expiring medications.
- **Family Hub**: Manage health records for your entire household.
- **Nearby Clinics**: Integrated map view for finding pharmacies.
- **Clinical Design**: Sophisticated UI following the "Clinical Elegance" design system.

## Setup Instructions

### 1. Install Dependencies
Run the following command to install all necessary packages:
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the root directory and add your Gemini API Key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
*Note: In Google AI Studio, this key is automatically managed via the Secrets panel.*

### 3. Running the App
Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

### 4. Build for Production
To create a production-ready build:
```bash
npm run build
```

## Technologies Used
- **React 19**
- **Vite**
- **Tailwind CSS 4**
- **Framer Motion** (via `motion/react`)
- **Lucide React** (Icons)
- **Google Gemini 3 Flash API** (for advanced OCR)
- **React Router Dom** (Navigation)

## OCR Engine Documentation

The "LexiScan Capture Engine" uses Google's Gemini 3 Flash vision model to perform Intelligent Physical Analysis (IPA) of medication labels.

### How it works:
1. **Capture**: The user uploads an image via the `Scan` page.
2. **Preprocessing**: The image is converted to a Base64 string.
3. **Inference**: The data is sent to the Gemini API with a specialized prompt optimized for pharmaceutical text extraction.
4. **Validation**: The engine checks for high-confidence medical terms. If the image is blurry or irrelevant, it triggers a custom error flow.
5. **Mapping**: Extracted text is parsed and mapped to the `MedicineDetails` form for user verification.

### Why Gemini 3 Flash over Tesseract?
- **Context Awareness**: Gemini understands that "EXP 10/25" is a date, whereas Tesseract might only see characters.
- **Noise Reduction**: It ignores background textures, shadows, and reflections that typically break traditional OCR.
- **Multilingual Support**: Automatically detects and translates common medical abbreviations.
