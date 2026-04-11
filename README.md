# MyPortfolio – AI-Powered ATS-Friendly CV Builder

![MyPortfolio](https://img.shields.io/badge/Status-success) ![License](https://img.shields.io/badge/License-MIT-blue) ![Made with Vanilla JS](https://img.shields.io/badge/Made%20with-Vanilla%20JS-f7df1e)

**MyPortfolio** is a tool to create, manage and export professional resumes. It has an UI and a powerful AI assistant. This makes your resume look good and work well with Applicant Tracking Systems (ATS).

## Key Features

* **AI- Assistant**: The AI assistant helps with writing. It can rewrite bullet points create summaries and fill out CV fields automatically.

* **Premium Templates**: There are styles to choose from, like **Classic** **Modern** and **Executive**. You can switch between them easily without losing any data.

* **Privacy-First (100% Local)**: Your personal information is safe. It is stored in your browsers `localStorage`. Encrypted.

* **Full Internationalization**: **MyPortfolio** supports **English** **French**. *Arabic**. It also switches to Right-To- RTL) layout automatically.

* **ATS-Optimized Resumes**: The resumes are clean and easy for robots to read. This helps recruiters read your CV easily too.

* **High-Fidelity PDF Export**: **MyPortfolio** uses `html2pdf.js` to turn your web-based CV into an A4 PDF document.

* **Multi-CV Management**: You can create, save, edit and delete multiple versions of your resume from one dashboard.

## Project Structure

```text

my-portfolio/

├── index.html # Landing page

├── create.html # Form. Ai Assistant

├── portfolios.html # Dashboard for saved resumes

├── cv.html # Live CV viewer & template engine

├── i18n.js # Translation engine

├── create.js / cv.js # Core logic and API communication

├── cloudflare-worker.js # Cloudflare proxy for AI

└── README.md # Project documentation

```

## How to Use (No Setup Required)

You can use **MyPortfolio** without any setup.

1. **Clone the repository**. Download it as ZIP.

2. Open `index.html`, in any browser.

3. Click **"Create Portfolio"** and use the AI tools or fill out your data manually.

4. Preview your resume select a template. Hit **"Download PDF"**!

> **Note on AI**: The AI features need a Cloudflare Worker. You must configure the worker URL in `create.js`.

## Built With

* **HTML5 & CSS3**

* **Vanilla JavaScript**

* **Cloudflare Workers**

* **html2pdf.js**

---

*Crafted carefully for developers and candidates aiming for excellence.*